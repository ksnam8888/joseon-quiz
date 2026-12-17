/* =========================================================
   sound.js — 효과음 (Web Audio API로 직접 만듦, 음원 파일 없음 → 저작권 걱정 없음)

   Sound.play(이름) 으로 부릅니다.
     "correct"   정답        짧고 맑은 "띠링"
     "wrong"     오답·시간 초과  낮고 부드러운 "뚜둥"
     "tick"      타이머 5초 전   작은 "똑딱"
     "rankup"    계급 상승      올라가는 음계 + 반짝이는 소리 (약 2초)
     "king"      왕 등극        더 길고 화려한 축하음 (약 4초)
     "gateOpen"  대문 열림      삐걱 + 빛이 퍼지는 소리
     "gateClose" 대문 닫힘      "쿵"
   소리 크기를 바꾸고 싶으면 아래 VOLUME 숫자만 고치세요 (0 ~ 1).
   ========================================================= */
const Sound = (() => {
  const VOLUME = 0.6;

  let ctx = null;
  let master = null;
  let noiseBuf = null;
  let muted = false;

  // 스마트폰은 사용자가 화면을 누른 순간에만 소리를 켤 수 있으므로
  // [시작하기] 버튼을 누를 때 이 함수를 부릅니다.
  function unlock() {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    if (!ctx) {
      ctx = new AC();
      const comp = ctx.createDynamicsCompressor();   // 여러 소리가 겹쳐도 찢어지지 않게
      comp.threshold.value = -14;
      comp.ratio.value = 6;
      master = ctx.createGain();
      master.gain.value = muted ? 0 : VOLUME;
      master.connect(comp).connect(ctx.destination);
    }
    if (ctx.state === "suspended") ctx.resume();
  }

  function setMuted(value) {
    muted = value;
    if (master) master.gain.setTargetAtTime(muted ? 0 : VOLUME, ctx.currentTime, 0.02);
  }
  function isMuted() { return muted; }

  /* ---------- 소리를 만드는 작은 도구들 ---------- */
  const NOTE = (n) => 440 * Math.pow(2, (n - 69) / 12);   // MIDI 번호 → 주파수

  // 음 하나: 시작(at)·길이(dur)·파형·크기·붙는 시간·끝 주파수(glide)
  function tone(freq, at, dur, { type = "sine", gain = 0.3, attack = 0.005, glide = null, filter = null, dest = master } = {}) {
    const t0 = ctx.currentTime + at;
    const osc = ctx.createOscillator();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    if (glide) osc.frequency.exponentialRampToValueAtTime(glide, t0 + dur);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(gain, t0 + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    let node = osc;
    if (filter) {
      const f = ctx.createBiquadFilter();
      f.type = filter.type || "lowpass";
      f.frequency.value = filter.freq;
      if (filter.q) f.Q.value = filter.q;
      node = node.connect(f);
    }
    node.connect(g).connect(dest);
    osc.start(t0);
    osc.stop(t0 + dur + 0.05);
    return osc;
  }

  // 맑은 종소리: 기본음 + 배음
  function bell(freq, at, dur = 0.5, gain = 0.25) {
    tone(freq, at, dur, { type: "sine", gain });
    tone(freq * 2, at, dur * 0.6, { type: "sine", gain: gain * 0.35 });
    tone(freq * 3.01, at, dur * 0.35, { type: "sine", gain: gain * 0.12 });
  }

  // 반짝이: 아주 높은 짧은 소리 여러 개
  function sparkles(from, to, count, gain = 0.08) {
    for (let i = 0; i < count; i++) {
      const at = from + Math.random() * (to - from);
      const f = 2200 + Math.random() * 2600;
      tone(f, at, 0.18 + Math.random() * 0.2, { type: "sine", gain: gain * (0.6 + Math.random() * 0.6) });
    }
  }

  function noise(at, dur, { gain = 0.3, freq = 800, type = "lowpass", q = 0.7 } = {}) {
    if (!noiseBuf) {
      noiseBuf = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
      const d = noiseBuf.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    }
    const t0 = ctx.currentTime + at;
    const src = ctx.createBufferSource();
    src.buffer = noiseBuf;
    src.loop = true;
    const f = ctx.createBiquadFilter();
    f.type = type; f.frequency.value = freq; f.Q.value = q;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(gain, t0 + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    src.connect(f).connect(g).connect(master);
    src.start(t0);
    src.stop(t0 + dur + 0.05);
    return f;
  }

  /* ---------- 효과음 ---------- */
  const SOUNDS = {
    // 띠링: 높은 두 음이 맑게
    correct() {
      bell(NOTE(88), 0, 0.45, 0.28);      // E6
      bell(NOTE(95), 0.09, 0.6, 0.28);    // B6
    },

    // 뚜둥: 낮은 두 음이 부드럽게 내려감
    wrong() {
      const soft = { type: "triangle", gain: 0.4, attack: 0.02, filter: { freq: 700 } };
      tone(NOTE(55), 0, 0.25, soft);      // G3
      tone(NOTE(50), 0.2, 0.55, soft);    // D3
    },

    // 똑딱
    tick() {
      tone(1700, 0, 0.04, { type: "square", gain: 0.06, filter: { freq: 3000 } });
      tone(1100, 0.06, 0.04, { type: "square", gain: 0.04, filter: { freq: 3000 } });
    },

    // 승급: 올라가는 음계(5음 음계) + 반짝이 + 밝은 화음 (약 2초)
    rankup() {
      const scale = [72, 74, 76, 79, 81, 84, 86, 88, 91, 93];   // C5 D5 E5 G5 A5 C6 …
      scale.forEach((n, i) => {
        tone(NOTE(n), i * 0.085, 0.35, { type: "triangle", gain: 0.2 });
        tone(NOTE(n + 12), i * 0.085, 0.2, { type: "sine", gain: 0.06 });
      });
      // 휘리릭 올라가는 바람 소리
      const sweep = noise(0, 0.9, { gain: 0.12, freq: 600, type: "bandpass", q: 3 });
      sweep.frequency.exponentialRampToValueAtTime(5000, ctx.currentTime + 0.85);
      // 도착 화음: C6 E6 G6
      [84, 88, 91].forEach((n) => bell(NOTE(n), 0.9, 1.2, 0.14));
      sparkles(0.5, 2.0, 18);
    },

    // 왕 등극: 북 + 나팔 팡파르 + 큰 화음 + 오래 반짝임 (약 4초)
    king() {
      const brass = (n, at, dur, gain = 0.16) => {
        tone(NOTE(n), at, dur, { type: "sawtooth", gain, attack: 0.03, filter: { freq: 2400 } });
        tone(NOTE(n) * 1.003, at, dur, { type: "sawtooth", gain: gain * 0.6, attack: 0.03, filter: { freq: 1800 } });
      };
      const drum = (at, g = 0.7) => tone(110, at, 0.45, { type: "sine", gain: g, glide: 40 });
      drum(0); drum(0.3, 0.5); drum(0.45, 0.5);
      // 빠-빠-빠 빰~
      brass(67, 0.0, 0.18); brass(67, 0.22, 0.18); brass(67, 0.44, 0.18);
      brass(72, 0.66, 0.6, 0.2);
      brass(71, 1.3, 0.2); brass(72, 1.52, 0.2); brass(76, 1.74, 0.2);
      brass(79, 1.96, 1.6, 0.2);
      drum(1.96, 0.8);
      // 큰 화음
      [60, 64, 67, 72, 76, 79].forEach((n) => tone(NOTE(n), 1.96, 2.2, { type: "triangle", gain: 0.09, attack: 0.08 }));
      // 반짝이는 하강 아르페지오
      [96, 91, 88, 84, 79, 76, 72].forEach((n, i) => bell(NOTE(n), 2.3 + i * 0.12, 0.6, 0.1));
      sparkles(0.6, 4.0, 40, 0.07);
    },

    // 대문 열림: 낮은 삐걱 소리 + 빛이 퍼지는 반짝 화음
    gateOpen() {
      const creak = tone(70, 0, 2.0, { type: "sawtooth", gain: 0.09, attack: 0.3, filter: { type: "bandpass", freq: 420, q: 6 } });
      const lfo = ctx.createOscillator();
      const depth = ctx.createGain();
      lfo.frequency.value = 9; depth.gain.value = 18;
      lfo.connect(depth).connect(creak.frequency);
      lfo.start(ctx.currentTime); lfo.stop(ctx.currentTime + 2.1);
      // 빛: 위로 퍼지는 화음
      [72, 76, 79, 84, 88].forEach((n, i) => bell(NOTE(n), 1.0 + i * 0.12, 1.4, 0.1));
      const air = noise(1.0, 1.6, { gain: 0.06, freq: 2000, type: "bandpass", q: 1 });
      air.frequency.exponentialRampToValueAtTime(7000, ctx.currentTime + 2.4);
      sparkles(1.3, 2.8, 14, 0.06);
    },

    // 대문 닫힘: 쿵
    gateClose() {
      tone(95, 0, 0.7, { type: "sine", gain: 0.9, glide: 35 });
      noise(0, 0.35, { gain: 0.35, freq: 300 });
    },
  };

  function play(name) {
    if (muted || !ctx || !SOUNDS[name]) return;
    if (ctx.state === "suspended") ctx.resume();
    try { SOUNDS[name](); } catch (e) { /* 소리 오류는 퀴즈를 멈추지 않음 */ }
  }

  return { unlock, setMuted, isMuted, play };
})();
