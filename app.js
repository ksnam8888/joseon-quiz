/* =========================================================
   app.js — 화면 전환과 동작 (퀴즈·채점·계급·타이머)
   개인정보 원칙: 번호·이름은 아래 state 변수(메모리)에만 둡니다.
   localStorage, 쿠키, 서버 어디에도 저장하지 않으며 새로고침하면 사라집니다.
   ========================================================= */
const state = {
  lang: "ko",
  number: null,
  name: "",
  currentLesson: null,
  screen: "screen-start"
};

const $ = (id) => document.getElementById(id);

/* =========================================================
   언어
   ========================================================= */
// 화면 글자: t("키", { n: 3 }) → 현재 언어의 문장, 없으면 한국어
function t(key, params = {}) {
  const text = (UI_TEXT[state.lang] && UI_TEXT[state.lang][key]) ?? UI_TEXT.ko[key] ?? key;
  return text.replace(/\{(\w+)\}/g, (m, name) => (name in params ? params[name] : m));
}
// 내용 글자(data.js): 문자열이면 그대로, { ko, zh, ... } 이면 현재 언어
function tr(value) {
  if (value == null || typeof value === "string") return value ?? "";
  return value[state.lang] || value.ko || "";
}
// 목록(보기·인정 답안): 배열이면 그대로, { ko: [...], en: [...] } 이면 언어별
function listFor(value, lang = state.lang) {
  if (!value) return [];
  if (Array.isArray(value)) return value;
  return value[lang] || [];
}
// 한국어 조사 '로/으로'
function koRo(word) {
  const code = word.charCodeAt(word.length - 1) - 0xac00;
  if (code < 0 || code > 11171) return "로";
  const jong = code % 28;
  return jong === 0 || jong === 8 ? "로" : "으로";
}

function setLanguage(code) {
  state.lang = code;
  document.documentElement.lang = code;
  document.title = t("appTitle");
  applyTexts();
  renderLangButtons();
  renderLessons();
  renderPeople();
  renderMuteButton();
  if (state.name) renderGreeting();
  if (state.currentLesson) renderQuizTitle();
  if (typeof iv !== "undefined") refreshInterview();
}

// HTML 안의 data-i18n 표시가 붙은 곳에 글자 채우기
function applyTexts() {
  document.querySelectorAll("[data-i18n]").forEach((el) => { el.textContent = t(el.dataset.i18n); });
  document.querySelectorAll("[data-i18n-html]").forEach((el) => { el.innerHTML = t(el.dataset.i18nHtml); }); // lang.js 의 고정 문장만
  document.querySelectorAll("[data-i18n-ph]").forEach((el) => { el.placeholder = t(el.dataset.i18nPh); });
  document.querySelectorAll("[data-i18n-alt]").forEach((el) => { el.alt = t(el.dataset.i18nAlt); });
  document.querySelectorAll("[data-i18n-aria]").forEach((el) => { el.setAttribute("aria-label", t(el.dataset.i18nAria)); });
}

function renderLangButtons() {
  const list = $("lang-list");
  list.innerHTML = "";
  LANGS.forEach(({ code, label }) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "lang-btn";
    btn.lang = code;
    btn.textContent = label;
    btn.setAttribute("aria-pressed", String(code === state.lang));
    btn.addEventListener("click", () => setLanguage(code));
    list.append(btn);
  });
}

/* =========================================================
   화면 전환
   ========================================================= */
function showScreen(id) {
  if (state.screen === "screen-quiz" && id !== "screen-quiz") { stopTimer(); clearTimeout(quiz.autoNext); hideCheer(); }
  if (state.screen === "screen-interview" && id !== "screen-interview") stopInterview();
  state.screen = id;
  document.querySelectorAll("[data-screen]").forEach((el) => { el.hidden = el.id !== id; });
  $("btn-home").classList.toggle("is-hidden", id === "screen-start");
  window.scrollTo(0, 0);
}

let toastTimer = null;
function toast(message) {
  const el = $("toast");
  el.textContent = message;
  el.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { el.hidden = true; }, 2200);
}

// 요소 만들기 도우미: el("p", "class", "글자")
function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text != null) node.textContent = text;
  return node;
}

/* =========================================================
   1. 시작 화면
   ========================================================= */
function handleStart(event) {
  event.preventDefault();
  const numberInput = $("input-number");
  const nameInput = $("input-name");
  const number = numberInput.value.trim();
  const name = nameInput.value.trim();

  numberInput.classList.toggle("is-empty", !number);
  nameInput.classList.toggle("is-empty", !name);
  if (!number || !name) {
    $("start-error").hidden = false;
    (!number ? numberInput : nameInput).focus();
    return;
  }
  $("start-error").hidden = true;

  state.number = Number(number);
  state.name = name;
  Sound.unlock(); // 스마트폰에서 소리가 나도록 준비

  renderGreeting();
  showScreen("screen-main");
}

/* =========================================================
   2. 메인 화면
   ========================================================= */
function whoText() {
  return t("who", { n: state.number, name: state.name });
}

function renderGreeting() {
  const box = $("greeting");
  box.textContent = "";
  const who = el("span", "who", whoText()); // textContent: 입력값을 글자로만 표시
  const [before, after = ""] = t("greeting").split("{who}");
  box.append(before, who, after);
}

/* =========================================================
   3. 차시 선택 화면
   ========================================================= */
const pointsOf = (q) => q.points ?? RULES[q.type].points;
const timeOf = (q) => q.time ?? RULES[q.type].time;
const maxScore = (lesson) => lesson.questions.reduce((sum, q) => sum + pointsOf(q), 0);

function renderLessons() {
  const list = $("lesson-list");
  list.innerHTML = "";
  UNITS.forEach((unit) => {
    const group = el("section", "unit-group");
    const title = el("h3", "unit-title", tr(unit.title));
    const grid = el("div", "lesson-grid");

    LESSONS.filter((l) => l.unit === unit.id).forEach((lesson) => {
      const count = lesson.questions.length;
      const card = el("button", "lesson-card");
      card.type = "button";
      const meta = el("span", "lesson-meta");
      meta.append(
        el("span", "count", count ? t("questionCount", { n: count, pts: maxScore(lesson) }) : t("questionPending")),
        " · ",
        el("span", "pages", t("pages", { p: lesson.pages }))
      );
      card.append(el("span", "lesson-no", t("lessonNo", { n: lesson.id })), el("span", "lesson-name", tr(lesson.title)), meta);
      card.addEventListener("click", () => startLesson(lesson));
      grid.append(card);
    });

    group.append(title, grid);
    list.append(group);
  });
}

function renderQuizTitle() {
  const lesson = state.currentLesson;
  $("quiz-lesson-title").textContent = `${t("lessonNo", { n: lesson.id })} · ${tr(lesson.title)}`;
}

function startLesson(lesson) {
  if (gateBusy) return;
  if (!lesson.questions.length) { toast(t("noQuestions")); return; }
  state.currentLesson = lesson;
  beginQuiz(lesson, false);
}

/* =========================================================
   계급: 그 차시 만점을 바탕으로 자동 계산
   노비 → 양반(만점의 1/3 초과) → 관리(2/3 이상) → 왕(만점)
   ========================================================= */
const RANKS = ["nobi", "yangban", "gwanri", "king"];

function rankMins(max) {
  return [0, Math.floor(max / 3) + 1, Math.ceil((max * 2) / 3), max];
}
function rankIndex(score, max) {
  let r = 0;
  rankMins(max).forEach((min, i) => { if (score >= min) r = i; });
  return r;
}
function rankImage(i, mood) {
  const id = RANKS[i];
  if (id === "king") return "images/rank_king_happy.webp"; // 왕은 실망 그림이 없음
  return `images/rank_${id}_${mood}.webp`;
}
const rankName = (i) => t("rank_" + RANKS[i]);

/* =========================================================
   4. 퀴즈
   ========================================================= */
const quiz = {
  lesson: null,
  order: [],       // 이번에 풀 문항 번호 목록
  pos: 0,          // order 안의 현재 위치
  score: 0,
  max: 0,
  records: {},     // 문항 번호 → { correct, given, timedOut }
  retry: false,
  answered: false,
  selected: null,  // 객관식에서 고른 보기(원래 번호)
  timer: null,
  deadline: 0,
  total: 0,
  lastWarnSec: null
};

function beginQuiz(lesson, retryWrong) {
  const all = lesson.questions.map((_, i) => i);
  if (!retryWrong) { quiz.score = 0; quiz.records = {}; }   // 다시 풀기: 노비부터
  quiz.lesson = lesson;
  quiz.max = maxScore(lesson);
  quiz.order = retryWrong ? all.filter((i) => !quiz.records[i]?.correct) : all;
  quiz.retry = retryWrong;
  quiz.pos = 0;
  quiz.shownRank = null;
  clearTimeout(quiz.autoNext);
  renderQuizTitle();
  openGate(lesson,
    () => { showScreen("screen-quiz"); renderQuestion(); },
    () => startTimer());
}

function currentQuestion() {
  const idx = quiz.order[quiz.pos];
  return { idx, q: quiz.lesson.questions[idx] };
}

// 보기 목록(현재 언어)과 정답 보기 번호(0부터)
function optionsOf(q) {
  const list = listFor(q.options);
  return list.length ? list : listFor(q.options, "ko");
}
function answerIndex(q) {
  if (typeof q.answer === "number") return q.answer - 1;
  return listFor(q.options, "ko").indexOf(q.answer);
}
function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function renderStats() {
  $("quiz-progress").textContent = `${quiz.pos + 1} / ${quiz.order.length}`;
  $("quiz-score").textContent = quiz.score;
  $("quiz-max").textContent = quiz.max;
  $("quiz-retry").hidden = !quiz.retry;
}

function renderRank(mood, animate) {
  const i = rankIndex(quiz.score, quiz.max);
  const img = $("rank-img");
  img.src = rankImage(i, mood);
  img.alt = rankName(i);
  $("rank-name").textContent = rankName(i);
  if (animate) {
    img.classList.remove("is-bounce", "is-shake");
    void img.offsetWidth;
    img.classList.add(mood === "sad" ? "is-shake" : "is-bounce");
  }
  // 전체 점수 막대(0 ~ 만점)와 계급이 시작되는 자리의 계급 그림
  const mins = rankMins(quiz.max);
  const pct = (score) => (quiz.max ? (score / quiz.max) * 100 : 0);
  $("rank-bar-fill").style.width = `${pct(quiz.score)}%`;

  const isNew = animate && quiz.shownRank != null && i > quiz.shownRank;
  const marks = $("rank-marks"), ticks = $("rank-ticks");
  marks.innerHTML = "";
  ticks.innerHTML = "";
  RANKS.forEach((_, r) => {
    const reached = quiz.score >= mins[r];
    const mark = el("div", "rank-mark");
    mark.style.left = `${pct(mins[r])}%`;
    mark.title = `${rankName(r)} · ${t("pointsN", { n: mins[r] })}`;
    mark.classList.toggle("is-reached", reached);
    mark.classList.toggle("is-current", r === i);
    if (r === i && isNew) mark.classList.add("is-new");
    const frame = el("span", "rank-mark-img");
    const pic = el("img");
    pic.src = rankImage(r, "happy");
    pic.alt = rankName(r);
    frame.append(pic);
    mark.append(frame);
    marks.append(mark);

    const tick = el("span", "rank-tick", String(mins[r]));
    tick.style.left = `${pct(mins[r])}%`;
    tick.classList.toggle("is-reached", reached);
    ticks.append(tick);
  });
  quiz.shownRank = i;

  $("rank-next").textContent = i >= RANKS.length - 1
    ? t("topRank")
    : t("toNext", { rank: rankName(i + 1), n: mins[i + 1] - quiz.score });
}

function renderQuestion() {
  const { q } = currentQuestion();
  quiz.answered = false;
  quiz.selected = null;
  renderStats();
  renderRank("happy", false);

  $("q-meta").textContent = `${t("type_" + q.type)} · ${t("pointsN", { n: pointsOf(q) })}`;
  $("q-text").textContent = tr(q.question);

  // 보기(객관식) — 매번 순서를 섞음
  const box = $("q-options");
  box.innerHTML = "";
  if (q.type === "choice") {
    const opts = optionsOf(q);
    shuffle(opts.map((_, i) => i)).forEach((orig, n) => {
      const btn = el("button", "opt");
      btn.type = "button";
      btn.dataset.orig = orig;
      btn.setAttribute("aria-pressed", "false");
      btn.append(el("span", "opt-no", String(n + 1)), el("span", "opt-text", opts[orig]));
      btn.addEventListener("click", () => selectOption(orig));
      box.append(btn);
    });
  }

  // 입력칸(단답형·주관식은 한 줄, 서술형은 여러 줄)
  const input = $("q-input"), essay = $("q-essay");
  input.hidden = !(q.type === "short" || q.type === "subjective");
  essay.hidden = q.type !== "essay";
  [input, essay].forEach((f) => {
    f.value = ""; f.disabled = false; f.classList.remove("is-correct", "is-wrong");
  });
  input.placeholder = t("answerPh");
  essay.placeholder = t("essayPh");

  $("q-error").hidden = true;
  $("btn-submit").hidden = false;
  $("feedback").hidden = true;
  resetTimerView(timeOf(q));
  window.scrollTo(0, 0);
  if (!input.hidden && !gateBusy) input.focus({ preventScroll: true });
}

function selectOption(orig) {
  if (quiz.answered) return;
  quiz.selected = orig;
  $("q-error").hidden = true;
  document.querySelectorAll("#q-options .opt").forEach((b) => {
    b.setAttribute("aria-pressed", String(Number(b.dataset.orig) === orig));
  });
}

/* ---------- 타이머 ---------- */
function resetTimerView(sec) {
  $("timer").classList.remove("is-warn");
  $("timer-fill").style.width = "100%";
  $("timer-text").textContent = t("timeSec", { s: sec });
}

function startTimer() {
  stopTimer();
  if (state.screen !== "screen-quiz" || quiz.answered) return;
  const { q } = currentQuestion();
  quiz.total = timeOf(q);
  quiz.deadline = Date.now() + quiz.total * 1000;
  quiz.lastWarnSec = null;
  const field = !$("q-input").hidden ? $("q-input") : !$("q-essay").hidden ? $("q-essay") : null;
  if (field) field.focus({ preventScroll: true });
  tick();
  quiz.timer = setInterval(tick, 100);
}

function tick() {
  const remain = Math.max(0, quiz.deadline - Date.now()) / 1000;
  const sec = Math.ceil(remain);
  $("timer-fill").style.width = `${(remain / quiz.total) * 100}%`;
  $("timer-text").textContent = t("timeSec", { s: sec });
  const warn = remain <= 5;
  $("timer").classList.toggle("is-warn", warn);
  if (warn && sec > 0 && sec !== quiz.lastWarnSec) { quiz.lastWarnSec = sec; Sound.play("tick"); }
  if (remain <= 0) { stopTimer(); submitAnswer(true); }
}

function stopTimer() {
  clearInterval(quiz.timer);
  quiz.timer = null;
}

/* ---------- 채점 ---------- */
// 띄어쓰기·문장부호·대소문자·베트남어 성조 표시를 지우고 비교
function normalize(text) {
  return String(text)
    .normalize("NFKC").toLowerCase()
    .normalize("NFD").replace(/[̀-ͯ]/g, "").normalize("NFC")
    .replace(/đ/g, "d")
    .replace(/[\s『』「」《》〈〉.,·・、。，：:;!?！？'"“”‘’()（）\[\]\-‐–—_~]/g, "");
}

function acceptedAnswers(q) {
  return [...listFor(q.answers), ...listFor(q.answers, "ko")];
}

function gradeText(q, given) {
  const g = normalize(given);
  if (!g) return false;
  if (q.type === "essay") {
    const groups = listFor(q.keywords).length ? listFor(q.keywords) : listFor(q.keywords, "ko");
    const koGroups = listFor(q.keywords, "ko");
    const hits = groups.filter((words, gi) =>
      [...words, ...(koGroups[gi] || [])].some((w) => g.includes(normalize(w)))).length;
    return hits >= (q.minKeywords ?? 1);
  }
  return acceptedAnswers(q).some((a) => normalize(a) === g);
}

function correctAnswerText(q) {
  if (q.type === "choice") return optionsOf(q)[answerIndex(q)];
  if (q.type === "essay") {
    if (q.sample) return tr(q.sample);
    const groups = listFor(q.keywords).length ? listFor(q.keywords) : listFor(q.keywords, "ko");
    return groups.map((g) => g[0]).join(", ");
  }
  return acceptedAnswers(q)[0] || "";
}

function submitAnswer(timedOut = false) {
  if (quiz.answered) return;
  const { idx, q } = currentQuestion();
  const field = q.type === "essay" ? $("q-essay") : $("q-input");

  // 빈 답은 제출하지 않고 안내 (시간 초과는 그대로 처리)
  if (!timedOut) {
    if (q.type === "choice" && quiz.selected === null) { showQError(t("chooseFirst")); return; }
    if (q.type !== "choice" && !field.value.trim()) { showQError(t("typeFirst")); field.focus(); return; }
  }
  stopTimer();
  quiz.answered = true;

  let correct = false, given = "";
  if (q.type === "choice") {
    given = quiz.selected === null ? "" : optionsOf(q)[quiz.selected];
    correct = !timedOut && quiz.selected === answerIndex(q);
  } else {
    given = field.value.trim();
    correct = !timedOut && gradeText(q, given);
  }

  const before = rankIndex(quiz.score, quiz.max);
  if (correct) quiz.score += pointsOf(q);
  const after = rankIndex(quiz.score, quiz.max);
  quiz.records[idx] = { correct, given, timedOut };

  // 정답이면 위풍당당한 계급 그림 팝업 → 저절로 다음 문제
  // 계급이 오르면 승급 연출(왕은 더 길고 화려하게)
  const rankedUp = correct && after > before;
  const kind = !rankedUp ? "cheer" : RANKS[after] === "king" ? "king" : "rankup";
  const showMs = correct ? CHEER_MS[kind] : 0;
  showFeedback(q, { correct, given, timedOut, autoDelay: showMs });
  renderStats();
  renderRank(correct ? "happy" : "sad", true);
  if (!correct) Sound.play("wrong");
  if (correct) {
    popScore(pointsOf(q));
    showCheer(after, before, pointsOf(q), kind);
    clearTimeout(quiz.autoNext);
    clearTimeout(quiz.cheerFade);
    quiz.cheerFade = setTimeout(() => $("cheer").classList.add("is-leaving"), showMs - 350);
    quiz.autoNext = setTimeout(nextQuestion, showMs);
  }
}

// 정답 팝업을 보여 주는 시간(밀리초) — 이 시간이 지나면 다음 문제로 넘어감
//   cheer: 보통 정답   rankup: 계급 상승   king: 왕 등극
const CHEER_MS = { cheer: 2000, rankup: 4000, king: 6000 };
// 승급 연출에서 캐릭터가 빛나며 도는 시간(밀리초) — 이 뒤에 새 계급 문구가 나타남
const SPIN_MS = 2000;

function showCheer(rankI, fromRank, points, kind) {
  const box = $("cheer");
  const img = $("cheer-img");
  const rank = rankName(rankI);
  clearTimeout(showCheer.swap);
  $("cheer-text").textContent = `⭕ ${t("correct")} +${points}`;
  $("cheer-rankup").textContent = kind === "cheer" ? "" : t("rankUp", { rank, ro: koRo(rank) });
  $("cheer-rankup").hidden = kind === "cheer";
  $("cheer-confetti").innerHTML = "";

  const promo = kind !== "cheer" && !reduceMotion();
  if (promo) {
    // 돌기 시작할 때는 이전 계급 → 한창 돌 때 새 계급 그림으로 바뀜
    img.src = rankImage(fromRank, "happy");
    $("cheer-rank").textContent = rankName(fromRank);
    showCheer.swap = setTimeout(() => {
      img.src = rankImage(rankI, "happy");
      $("cheer-rank").textContent = rank;
    }, SPIN_MS * 0.55);
    if (kind === "king") makeConfetti($("cheer-confetti"), 70);
  } else {
    img.src = rankImage(rankI, "happy");
    $("cheer-rank").textContent = rank;
  }
  img.alt = rank;

  box.className = "cheer" + (promo ? ` is-promo is-${kind}` : "");
  box.style.setProperty("--spin", `${SPIN_MS}ms`);
  box.hidden = true;
  void box.offsetWidth;       // 애니메이션 다시 시작
  box.hidden = false;
  showCheer.at = Date.now();

  Sound.play("correct");
  if (kind !== "cheer") Sound.play(kind);
}

// 왕 등극: 금빛 꽃가루
function makeConfetti(host, count) {
  const colors = ["#F0CF66", "#FFE9A8", "#C9A447", "#FFFFFF", "#E5B33A"];
  for (let i = 0; i < count; i++) {
    const s = document.createElement("span");
    s.style.left = `${Math.random() * 100}%`;
    s.style.background = colors[i % colors.length];
    s.style.animationDelay = `${(SPIN_MS * 0.8 + Math.random() * 2200) / 1000}s`;
    s.style.animationDuration = `${2.2 + Math.random() * 1.8}s`;
    s.style.setProperty("--drift", `${Math.round(Math.random() * 160 - 80)}px`);
    s.style.setProperty("--turn", `${Math.round(Math.random() * 900 + 360)}deg`);
    if (i % 3 === 0) s.classList.add("is-round");
    host.append(s);
  }
}

function hideCheer() {
  clearTimeout(quiz.cheerFade);
  clearTimeout(showCheer.swap);
  $("cheer").hidden = true;
  $("cheer").className = "cheer";
  $("cheer-confetti").innerHTML = "";
}

function showQError(message) {
  const box = $("q-error");
  box.textContent = message;
  box.hidden = false;
}

function showFeedback(q, { correct, given, timedOut, autoDelay }) {
  $("q-error").hidden = true;
  $("btn-submit").hidden = true;

  // 보기와 입력칸 표시
  document.querySelectorAll("#q-options .opt").forEach((b) => {
    const orig = Number(b.dataset.orig);
    b.disabled = true;
    if (orig === answerIndex(q)) b.classList.add("is-correct");
    else if (orig === quiz.selected) b.classList.add("is-wrong");
  });
  [$("q-input"), $("q-essay")].forEach((f) => {
    f.disabled = true;
    if (!f.hidden) f.classList.add(correct ? "is-correct" : "is-wrong");
  });

  const fb = $("feedback");
  fb.className = "feedback " + (correct ? "is-correct" : timedOut ? "is-timeout" : "is-wrong");
  $("fb-title").textContent = correct ? `⭕ ${t("correct")}` : timedOut ? `⏰ ${t("timeout")}` : `❌ ${t("wrong")}`;

  const detail = $("fb-detail");
  detail.innerHTML = "";
  const last = quiz.pos >= quiz.order.length - 1;
  const btnNext = $("btn-next");
  if (correct) {
    // 정답: 버튼 없이 저절로 넘어감 — 넘어가기까지 남은 시간을 막대로 보여 줌
    const bar = el("div", "fb-auto");
    const fill = el("span");
    fill.style.animationDuration = `${autoDelay}ms`;
    bar.append(fill);
    detail.append(bar);
    btnNext.hidden = true;
  } else {
    // 오답·시간 초과: 정답과 해설을 읽고 버튼으로 넘어감
    detail.append(...answerRows(q, given), explainRow(q));
    btnNext.textContent = last ? t("seeResult") : t("next");
    btnNext.hidden = false;
  }
  fb.hidden = false;
  if (!btnNext.hidden) btnNext.focus({ preventScroll: true });
  fb.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function answerRows(q, given) {
  const mine = el("p", "fb-row");
  mine.append(el("b", null, t("myAnswer")), given || t("noAnswer"));
  const right = el("p", "fb-row");
  right.append(el("b", null, t("correctAnswer")), correctAnswerText(q));
  return [mine, right];
}

function explainRow(q) {
  const p = el("p", "fb-explain");
  p.append(el("b", null, `💡 ${t("explanation")}`), tr(q.explanation));
  return p;
}

function popScore(points) {
  const pop = $("score-pop");
  pop.hidden = true;
  void pop.offsetWidth;
  pop.textContent = `+${points}`;
  pop.hidden = false;
}

// 계급이 오를 때 잠깐 뜨는 알림 (3단계에서 화려한 승급 연출과 효과음으로 바뀜)
function showRankUp(i) {
  const box = $("rank-up");
  const rank = rankName(i);
  box.textContent = t("rankUp", { rank, ro: koRo(rank) });
  box.hidden = true;
  void box.offsetWidth;
  box.hidden = false;
  Sound.play(RANKS[i] === "king" ? "king" : "rankup");
  clearTimeout(showRankUp.timer);
  showRankUp.timer = setTimeout(() => { box.hidden = true; }, 2300);
}

function nextQuestion() {
  clearTimeout(quiz.autoNext);
  hideCheer();
  if (!quiz.answered || state.screen !== "screen-quiz" || gateBusy) return;
  if (quiz.pos >= quiz.order.length - 1) { finishQuiz(); return; }
  quiz.pos += 1;
  renderQuestion();
  startTimer();
}

// 차시를 마칠 때: 대문이 닫힌 뒤 결과 화면
function finishQuiz() {
  if (gateBusy) return;
  closeGate(quiz.lesson, () => { renderResult(); showScreen("screen-result"); });
}

/* =========================================================
   5. 결과 화면
   ========================================================= */
function renderResult() {
  const lesson = quiz.lesson;
  const total = lesson.questions.length;
  const correctCount = lesson.questions.filter((_, i) => quiz.records[i]?.correct).length;
  const i = rankIndex(quiz.score, quiz.max);

  $("result-who").textContent = whoText();
  $("result-lesson").textContent = `${t("lessonNo", { n: lesson.id })} · ${tr(lesson.title)}`;
  $("result-img").src = rankImage(i, "happy");
  $("result-img").alt = rankName(i);
  $("result-rank").textContent = rankName(i);

  const [before, after = ""] = t("pointsOf").split("{score}");
  const scoreBox = $("result-score");
  scoreBox.textContent = "";
  scoreBox.append(before, el("b", null, String(quiz.score)), after.replace("{max}", quiz.max));
  $("result-correct").textContent = t("resultCorrect", { total, c: correctCount });
  $("result-msg").textContent = t("msg_" + RANKS[i]);

  // 틀린 문항 목록
  const list = $("wrong-list");
  list.innerHTML = "";
  const wrong = lesson.questions.map((q, n) => ({ q, n })).filter(({ n }) => !quiz.records[n]?.correct);
  if (!wrong.length) list.append(el("p", "all-correct", t("allCorrect")));
  wrong.forEach(({ q, n }) => {
    const rec = quiz.records[n] || {};
    const item = el("article", "wrong-item");
    item.append(el("p", "wrong-q", `${n + 1}. ${tr(q.question)}`));
    item.append(...answerRows(q, rec.timedOut && !rec.given ? `⏰ ${t("timeout")}` : rec.given));
    item.append(explainRow(q));
    list.append(item);
  });
  $("btn-retry-wrong").hidden = wrong.length === 0;
}

/* =========================================================
   대문 연출
   ========================================================= */
let gateBusy = false;
const reduceMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function setPlaque(lesson, subtitle) {
  $("gate-no").textContent = t("lessonNo", { n: lesson.id });
  $("gate-title").textContent = subtitle;
}

// 열림: 대문이 나타남 → 천천히 열리며 빛 → 빛 뒤에서 화면이 바뀜 → 빛이 걷히며 드러남
function openGate(lesson, onReveal, onDone) {
  if (reduceMotion()) { onReveal(); if (onDone) onDone(); return; }
  const gate = $("gate");
  gateBusy = true;
  setPlaque(lesson, tr(lesson.title));
  gate.className = "gate";
  gate.hidden = false;

  setTimeout(() => { gate.classList.add("is-open"); Sound.play("gateOpen"); }, 1000);  // 문 열기(2초)
  setTimeout(onReveal, 2000);                             // 빛이 화면을 덮은 뒤 화면 바꾸기
  setTimeout(() => gate.classList.add("is-done"), 3200);  // 빛 걷기(1초)
  setTimeout(() => {
    gate.hidden = true;
    gate.className = "gate";
    gateBusy = false;
    if (onDone) onDone();                                 // 연출이 끝나면 타이머 시작
  }, 4300);
}

// 닫힘: 열린 대문이 나타남 → 천천히 닫힘(쿵) → 현판에 "수고했어요!" → 다음 화면이 드러남
function closeGate(lesson, onClosed) {
  if (reduceMotion()) { onClosed(); return; }
  const gate = $("gate");
  gateBusy = true;
  setPlaque(lesson, t("wellDone"));
  gate.className = "gate is-open no-light no-anim";
  gate.hidden = false;
  void gate.offsetWidth;            // 열린 상태를 먼저 그리게 함
  gate.classList.remove("no-anim");

  setTimeout(() => gate.classList.remove("is-open"), 450);  // 문 닫기(2초)
  setTimeout(() => { gate.classList.add("is-thud"); Sound.play("gateClose"); }, 2400);    // 쿵
  setTimeout(onClosed, 3200);                               // 닫힌 문 뒤에서 화면 바꾸기
  setTimeout(() => gate.classList.add("is-done"), 3400);    // 문이 걷힘(1초)
  setTimeout(() => {
    gate.hidden = true;
    gate.className = "gate";
    gateBusy = false;
  }, 4500);
}

/* =========================================================
   6. 인물 선택 화면
   ========================================================= */
function renderPeople() {
  const list = $("people-list");
  list.innerHTML = "";
  PEOPLE.forEach((person) => {
    const card = el("button", "person-card");
    card.type = "button";
    const frame = el("span", "char-frame");
    const img = el("img");
    img.src = person.image;
    img.alt = tr(person.name);
    frame.append(img);
    card.append(frame, el("span", "nameplate", tr(person.name)), el("span", "person-intro", tr(person.intro)));
    card.addEventListener("click", () => {
      if (!person.qna || !person.qna.length) { toast(t("interviewSoon", { name: tr(person.name) })); return; }
      beginInterview(person);
    });
    list.append(card);
  });
}

/* =========================================================
   7. 인터뷰 (질문 3개 → 확인 퀴즈 → 결과)
   확인 퀴즈 점수는 계급 점수와 따로 셉니다.
   ========================================================= */
const TYPE_MS = 38;          // 말풍선 글자가 하나씩 나타나는 빠르기(밀리초, 작을수록 빠름)
const IV_QUIZ_TIME = 30;     // 확인 퀴즈 제한 시간(초)

const iv = {
  person: null,
  asked: new Set(),
  typing: null,     // { node, chars, i, timer, done }
  q: 0,             // 확인 퀴즈 몇 번째
  correct: 0,
  answered: false,
  order: [],        // 보기 섞은 순서
  timer: null, deadline: 0, lastWarnSec: null
};

function beginInterview(person) {
  stopInterview();
  iv.person = person;
  iv.asked = new Set();
  $("iv-img").src = person.image;
  $("iv-img").alt = tr(person.name);
  $("iv-name").textContent = tr(person.name);
  $("iv-intro").textContent = tr(person.intro);
  $("iv-chat").innerHTML = "";
  $("iv-talk").hidden = false;
  $("iv-quiz").hidden = true;
  $("iv-done").hidden = true;
  $("btn-iv-quiz").hidden = true;
  $("iv-hint").textContent = t("ivAsk");
  renderIvQuestions();
  showScreen("screen-interview");
  addBubble("person", tr(person.greeting) || tr(person.intro));
}

// 질문에 맞는 그림 (그림 + 설명) — 질문 다음, 답이 타이핑되기 전에 보여 줌
function addCoverImage(cover) {
  const card = el("figure", "bubble from-person bubble-media iv-cover");
  const img = el("img");
  img.src = cover.image;
  img.alt = tr(cover.caption);
  img.addEventListener("error", () => {
    const fail = el("div", "iv-cover-fail", "이미지를 불러오지 못했습니다");
    img.replaceWith(fail);
  });
  card.append(img);
  if (cover.caption) card.append(el("figcaption", "iv-cover-cap", tr(cover.caption)));
  $("iv-chat").append(card);
  scrollChat();
}

// 키워드 표시: 글자마다 굵게 할지(true/false)를 정함. 긴 낱말부터 찾음
function keywordFlags(text, words) {
  const chars = Array.from(text);
  const flags = chars.map(() => false);
  if (!words || !words.length) return flags;
  const sorted = [...words].filter(Boolean).sort((a, b) => b.length - a.length);
  const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const re = new RegExp(sorted.map(esc).join("|"), "g");
  // 문자 위치(코드 유닛)를 글자 위치로 바꾸기 위한 표
  const unitToChar = [];
  chars.forEach((c, i) => { for (let k = 0; k < c.length; k++) unitToChar.push(i); });
  let m;
  while ((m = re.exec(text))) {
    const s = unitToChar[m.index], e = unitToChar[m.index + m[0].length - 1];
    for (let i = s; i <= e; i++) flags[i] = true;
  }
  return flags;
}

// 앞에서 n글자까지를 굵은 글씨 구간과 함께 그림
function renderRich(body, chars, flags, n) {
  body.textContent = "";
  let buf = "", bold = null;
  const flush = () => {
    if (!buf) return;
    body.append(bold ? el("b", "kw", buf) : document.createTextNode(buf));
    buf = "";
  };
  for (let i = 0; i < n; i++) {
    if (flags[i] !== bold) { flush(); bold = flags[i]; }
    buf += chars[i];
  }
  flush();
}

// 언어를 바꿨을 때 지금 화면 글자를 다시 그림
function refreshInterview() {
  if (!iv.person || state.screen !== "screen-interview") return;
  $("iv-name").textContent = tr(iv.person.name);
  $("iv-intro").textContent = tr(iv.person.intro);
  if (!$("iv-talk").hidden) {
    renderIvQuestions();
    $("iv-hint").textContent = iv.asked.size >= iv.person.qna.length ? t("ivAllAsked") : t("ivAsk");
  }
}

function renderIvQuestions() {
  const box = $("iv-questions");
  box.innerHTML = "";
  iv.person.qna.forEach((item, i) => {
    const btn = el("button", "iv-q", tr(item.q));
    btn.type = "button";
    btn.classList.toggle("is-done", iv.asked.has(i));
    btn.disabled = !!iv.typing;
    btn.addEventListener("click", () => askQuestion(i));
    box.append(btn);
  });
}

function askQuestion(i) {
  if (iv.typing) return;
  const item = iv.person.qna[i];
  addBubble("me", tr(item.q), false);
  if (item.media) addCoverImage(item.media);
  addBubble("person", tr(item.a), true, () => {
    if (item.compare) {
      const card = el("div", "bubble from-person bubble-media");
      card.append(makeCompare(item.compare));
      $("iv-chat").append(card);
      scrollChat();
    }
    iv.asked.add(i);
    const all = iv.asked.size >= iv.person.qna.length;
    $("iv-hint").textContent = all ? t("ivAllAsked") : t("ivAsk");
    if (all && iv.person.quiz && iv.person.quiz.length) $("btn-iv-quiz").hidden = false;
    renderIvQuestions();
  });
}

// 말풍선 추가 (인물의 말은 글자가 하나씩 나타남, 누르면 바로 다 보임)
function addBubble(who, text, typed = who === "person", onDone) {
  const chat = $("iv-chat");
  const bubble = el("div", `bubble from-${who}`);
  const body = el("p", "bubble-text");
  bubble.append(body);
  chat.append(bubble);

  const chars = Array.from(text);
  const words = who === "person" && iv.person && iv.person.keywords ? listFor(iv.person.keywords) : [];
  const flags = keywordFlags(text, words);

  if (!typed || reduceMotion()) {
    renderRich(body, chars, flags, chars.length);
    scrollChat();
    if (onDone) onDone();
    return;
  }
  bubble.classList.add("is-typing");
  bubble.title = t("ivTapSkip");
  const job = { body, bubble, chars, flags, i: 0, onDone };
  iv.typing = job;
  renderIvQuestions();
  job.timer = setInterval(() => {
    job.i += 1;
    renderRich(body, chars, flags, job.i);
    if (job.i % 6 === 0) scrollChat();
    if (job.i >= chars.length) finishTyping();
  }, TYPE_MS);
  bubble.addEventListener("click", finishTyping);
  scrollChat();
}

function finishTyping() {
  const job = iv.typing;
  if (!job) return;
  clearInterval(job.timer);
  renderRich(job.body, job.chars, job.flags, job.chars.length);
  job.bubble.classList.remove("is-typing");
  job.bubble.removeAttribute("title");
  iv.typing = null;
  scrollChat();
  if (job.onDone) job.onDone();
  else renderIvQuestions();
}

/* ---------- Before / After 비교 프레임 ----------
   뒤(바탕): after 그림, 앞: before 그림을 clip-path로 왼쪽 일부만 보여 줌
   손잡이: 마우스·터치 드래그, 키보드 ←/→ 5%씩 */
function makeCompare(cmp) {
  let pos = 50;
  const frame = el("div", "cmp");
  frame.style.touchAction = "none";

  const addImg = (src, cls, alt) => {
    const wrap = el("div", "cmp-layer " + cls);
    const img = el("img");
    img.src = src; img.alt = alt; img.draggable = false;
    img.addEventListener("error", () => {
      wrap.classList.add("is-broken");
      wrap.innerHTML = "";
      wrap.append(el("span", "cmp-fail", "이미지를 불러오지 못했습니다"));
    });
    wrap.append(img);
    frame.append(wrap);
    return wrap;
  };
  addImg(cmp.after, "cmp-after", tr(cmp.afterLabel));
  const before = addImg(cmp.before, "cmp-before", tr(cmp.beforeLabel));

  const line = el("div", "cmp-line");
  const handle = el("button", "cmp-handle");
  handle.type = "button";
  handle.setAttribute("role", "slider");
  handle.setAttribute("aria-label", tr(cmp.handleLabel));
  handle.setAttribute("aria-valuemin", "0");
  handle.setAttribute("aria-valuemax", "100");
  handle.innerHTML = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M9 6 3 12l6 6M15 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const badgeL = el("span", "cmp-badge cmp-badge-before", tr(cmp.beforeLabel));
  const badgeR = el("span", "cmp-badge cmp-badge-after", tr(cmp.afterLabel));
  frame.append(line, handle, badgeL, badgeR);

  const set = (p) => {
    pos = Math.max(0, Math.min(100, p));
    before.style.clipPath = `inset(0 ${100 - pos}% 0 0)`;
    line.style.left = handle.style.left = pos + "%";
    handle.setAttribute("aria-valuenow", String(Math.round(pos)));
    badgeL.hidden = pos < 15;
    badgeR.hidden = pos > 85;
  };
  const fromEvent = (e) => {
    const r = frame.getBoundingClientRect();
    set(((e.clientX - r.left) / r.width) * 100);
  };
  let dragging = false;
  frame.addEventListener("pointerdown", (e) => {
    dragging = true;
    try { frame.setPointerCapture(e.pointerId); } catch (err) { /* 무시 */ }
    fromEvent(e);
    handle.focus({ preventScroll: true });
    e.preventDefault();
  });
  frame.addEventListener("pointermove", (e) => { if (dragging) fromEvent(e); });
  const stop = () => { dragging = false; };
  frame.addEventListener("pointerup", stop);
  frame.addEventListener("pointercancel", stop);
  handle.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") { set(pos - 5); e.preventDefault(); }
    else if (e.key === "ArrowRight") { set(pos + 5); e.preventDefault(); }
  });
  set(50);
  return frame;
}

function scrollChat() {
  const chat = $("iv-chat");
  chat.scrollTop = chat.scrollHeight;
}

/* ---------- 확인 퀴즈 ---------- */
function startIvQuiz() {
  finishTyping();
  iv.q = 0;
  iv.correct = 0;
  $("iv-talk").hidden = true;
  $("iv-done").hidden = true;
  $("iv-quiz").hidden = false;
  renderIvQuestion();
}

function renderIvQuestion() {
  const q = iv.person.quiz[iv.q];
  const total = iv.person.quiz.length;
  iv.answered = false;
  $("ivq-progress").textContent = `${iv.q + 1} / ${total}`;
  $("ivq-meta").textContent = q.type === "ox" ? t("type_ox") : t("type_choice");
  $("ivq-text").textContent = tr(q.question);
  $("ivq-feedback").hidden = true;

  const box = $("ivq-options");
  box.innerHTML = "";
  box.classList.toggle("is-ox", q.type === "ox");
  if (q.type === "ox") {
    [[true, "⭕", t("ivO")], [false, "❌", t("ivX")]].forEach(([value, mark, label]) => {
      const btn = el("button", "opt opt-ox");
      btn.type = "button";
      btn.dataset.value = String(value);
      btn.append(el("span", "ox-mark", mark), el("span", "opt-text", label));
      btn.addEventListener("click", () => answerIv(value));
      box.append(btn);
    });
  } else {
    const opts = listFor(q.options);
    iv.order = shuffle(opts.map((_, i) => i));
    iv.order.forEach((orig, n) => {
      const btn = el("button", "opt");
      btn.type = "button";
      btn.dataset.orig = String(orig);
      btn.append(el("span", "opt-no", String(n + 1)), el("span", "opt-text", opts[orig]));
      btn.addEventListener("click", () => answerIv(orig));
      box.append(btn);
    });
  }
  startIvTimer();
}

function ivCorrectValue(q) {
  return q.type === "ox" ? q.answer === true : Number(q.answer) - 1;
}

function answerIv(value, timedOut = false) {
  if (iv.answered) return;
  iv.answered = true;
  stopIvTimer();
  const q = iv.person.quiz[iv.q];
  const right = ivCorrectValue(q);
  const correct = !timedOut && value === right;
  if (correct) iv.correct += 1;

  document.querySelectorAll("#ivq-options .opt").forEach((b) => {
    const v = q.type === "ox" ? b.dataset.value === "true" : Number(b.dataset.orig);
    b.disabled = true;
    if (v === right) b.classList.add("is-correct");
    else if (!timedOut && v === value) b.classList.add("is-wrong");
  });

  const fb = $("ivq-feedback");
  fb.className = "feedback " + (correct ? "is-correct" : timedOut ? "is-timeout" : "is-wrong");
  $("ivq-fb-title").textContent = correct ? `⭕ ${t("correct")}` : timedOut ? `⏰ ${t("timeout")}` : `❌ ${t("wrong")}`;
  const detail = $("ivq-fb-detail");
  detail.innerHTML = "";
  if (!correct) {
    const answerText = q.type === "ox" ? (q.answer ? `⭕ ${t("ivO")}` : `❌ ${t("ivX")}`) : listFor(q.options)[right];
    const row = el("p", "fb-row");
    row.append(el("b", null, t("correctAnswer")), answerText);
    detail.append(row);
  }
  const ex = el("p", "fb-explain");
  ex.append(el("b", null, `💡 ${t("explanation")}`), tr(q.explanation));
  detail.append(ex);
  const last = iv.q >= iv.person.quiz.length - 1;
  $("btn-ivq-next").textContent = last ? t("seeResult") : t("next");
  fb.hidden = false;
  $("btn-ivq-next").focus({ preventScroll: true });
  fb.scrollIntoView({ behavior: "smooth", block: "nearest" });
  Sound.play(correct ? "correct" : "wrong");
}

function nextIvQuestion() {
  if (!iv.answered) return;
  if (iv.q < iv.person.quiz.length - 1) { iv.q += 1; renderIvQuestion(); return; }
  // 결과
  const total = iv.person.quiz.length;
  $("iv-quiz").hidden = true;
  $("iv-done").hidden = false;
  $("iv-done-score").textContent = t("ivScore", { total, c: iv.correct });
  $("iv-done-msg").textContent = iv.correct === total ? t("ivPerfect") : t("ivTryAgain");
  if (iv.correct === total) Sound.play("rankup");
  window.scrollTo(0, 0);
}

function startIvTimer() {
  stopIvTimer();
  iv.deadline = Date.now() + IV_QUIZ_TIME * 1000;
  iv.lastWarnSec = null;
  const tickIv = () => {
    const remain = Math.max(0, iv.deadline - Date.now()) / 1000;
    const sec = Math.ceil(remain);
    $("ivq-timer-fill").style.width = `${(remain / IV_QUIZ_TIME) * 100}%`;
    $("ivq-timer-text").textContent = t("timeSec", { s: sec });
    const warn = remain <= 5;
    $("ivq-timer").classList.toggle("is-warn", warn);
    if (warn && sec > 0 && sec !== iv.lastWarnSec) { iv.lastWarnSec = sec; Sound.play("tick"); }
    if (remain <= 0) { stopIvTimer(); answerIv(null, true); }
  };
  tickIv();
  iv.timer = setInterval(tickIv, 100);
}

function stopIvTimer() {
  clearInterval(iv.timer);
  iv.timer = null;
}

// 인터뷰 화면을 떠날 때: 타이머와 글자 효과 멈춤
function stopInterview() {
  stopIvTimer();
  if (iv.typing) { clearInterval(iv.typing.timer); iv.typing = null; }
}

/* =========================================================
   상단 버튼
   ========================================================= */
function goHome() {
  if (gateBusy) return;
  showScreen(state.name ? "screen-main" : "screen-start");
}

function renderMuteButton() {
  const muted = Sound.isMuted();
  const btn = $("btn-mute");
  btn.classList.toggle("is-off", muted);
  btn.setAttribute("aria-pressed", String(muted));
  btn.setAttribute("aria-label", muted ? t("unmute") : t("mute"));
  btn.textContent = muted ? "🔇" : "🔊";
  btn.append(el("span", null, muted ? t("soundOff") : t("sound")));
}

function toggleMute() {
  Sound.setMuted(!Sound.isMuted());
  renderMuteButton();
}

/* =========================================================
   시작
   ========================================================= */
function init() {
  $("start-form").addEventListener("submit", handleStart);
  $("btn-home").addEventListener("click", goHome);
  $("btn-mute").addEventListener("click", toggleMute);
  $("btn-go-lessons").addEventListener("click", () => showScreen("screen-lessons"));
  $("btn-go-people").addEventListener("click", () => showScreen("screen-people"));
  ["input-number", "input-name"].forEach((id) => {
    $(id).addEventListener("input", (e) => e.target.classList.remove("is-empty"));
  });

  // 퀴즈
  $("btn-submit").addEventListener("click", () => submitAnswer(false));
  $("btn-next").addEventListener("click", nextQuestion);
  // 축하 그림을 누르면 바로 다음 문제 (승급 연출은 새 계급이 나타난 뒤에만)
  $("cheer").addEventListener("click", () => {
    if ($("cheer").classList.contains("is-promo") && Date.now() - showCheer.at < SPIN_MS + 600) return;
    nextQuestion();
  });
  $("q-input").addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !e.isComposing) { e.preventDefault(); submitAnswer(false); }
  });
  $("q-input").addEventListener("input", () => { $("q-error").hidden = true; });

  // 결과
  $("btn-retry").addEventListener("click", () => beginQuiz(quiz.lesson, false));
  $("btn-retry-wrong").addEventListener("click", () => beginQuiz(quiz.lesson, true));
  $("btn-other-lesson").addEventListener("click", () => showScreen("screen-lessons"));

  // 인터뷰
  $("btn-iv-quiz").addEventListener("click", startIvQuiz);
  $("btn-ivq-next").addEventListener("click", nextIvQuestion);
  $("btn-iv-other").addEventListener("click", () => showScreen("screen-people"));
  $("btn-iv-main").addEventListener("click", () => showScreen("screen-main"));

  setLanguage("ko");
  showScreen("screen-start");
}

init();
