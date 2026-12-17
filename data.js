/* =========================================================
   data.js — 문항과 인터뷰 내용을 모아 둔 파일 (선생님이 고치는 파일)
   - 메모장으로 열어 따옴표(" ") 안의 글자만 고치면 됩니다.
   - 쉼표(,)와 괄호({ } [ ])는 지우지 마세요.
   - 글자는 언어별로 { ko: 한국어, zh: 중국어, ja: 일본어, en: 영어, vi: 베트남어 } 로 씁니다.
     어떤 언어를 비워 두면 그 언어에서는 한국어(ko)가 대신 나옵니다.
     예) title: "유교를 바탕으로 건국한 조선"  ← 이렇게 한국어만 써도 됩니다.
   ========================================================= */

// 유형별 기본 배점과 제한 시간(초)
const RULES = {
  choice:     { points: 10, time: 30 },   // 객관식(4지 선다)
  short:      { points: 10, time: 30 },   // 단답형(한 단어)
  subjective: { points: 50, time: 60 },   // 주관식(짧은 구절)
  essay:      { points: 50, time: 180 }   // 서술형(원칙적으로 출제하지 않음)
};

// 소주제(차시 선택 화면에서 묶어 보여 줌)
const UNITS = [
  { id: 1, title: {
      ko: "유교 문화의 영향으로 달라진 조선 사회",
      zh: "受儒教文化影响而变化的朝鲜社会",
      ja: "儒教文化の影響で変わった朝鮮社会",
      en: "How Confucian Culture Changed Joseon Society",
      vi: "Xã hội Joseon thay đổi dưới ảnh hưởng của văn hóa Nho giáo" } },
  { id: 2, title: {
      ko: "조선 후기 사회 변화와 달라진 생활 모습",
      zh: "朝鲜后期的社会变化与生活变化",
      ja: "朝鮮後期の社会の変化とくらしの変化",
      en: "Social Change and New Ways of Life in Late Joseon",
      vi: "Biến đổi xã hội và đời sống cuối thời Joseon" } }
];

/* ---------------------------------------------------------
   문항 쓰는 법
   · 객관식  type: "choice"   options: 보기 4개, answer: 정답 보기 번호(1~4)
   · 단답형  type: "short"    answers: 인정 답안 목록 (띄어쓰기·문장부호는 무시하고 비교)
   · 주관식  type: "subjective" answers: 인정 답안 목록
   · 서술형  type: "essay"    keywords: [[핵심어, 비슷한 말...], [...]], minKeywords: 몇 개 이상
   · 다른 언어로 답해도 되도록 answers 를 언어별로 씁니다. 한국어로 쓴 답은 어느 언어에서나 정답입니다.
   · 배점·시간을 바꾸려면 문항에 points: 20, time: 45 처럼 적습니다. (없으면 RULES 값)
   ※ 문항은 교과서 「꼭! 기억해요」 범위로 만든 초안입니다. 선생님이 교과서와 맞춰 검토해 주세요.
   --------------------------------------------------------- */
// 1차시 · 유교를 바탕으로 건국한 조선
const LESSON1_QUESTIONS = [
  {
    type: "choice",
    question: { ko: "조선을 세운 사람은 누구일까요?", zh: "建立朝鲜的人是谁？", ja: "朝鮮を建てた人はだれでしょう？",
                en: "Who founded Joseon?", vi: "Ai là người lập ra Joseon?" },
    options: { ko: ["왕건", "이성계", "세종", "이순신"], zh: ["王建", "李成桂", "世宗", "李舜臣"], ja: ["王建", "李成桂", "世宗", "李舜臣"],
               en: ["Wang Geon", "Yi Seong-gye", "Sejong", "Yi Sun-sin"], vi: ["Wang Geon", "Yi Seong-gye", "Sejong", "Yi Sun-sin"] },
    answer: 2,
    explanation: { ko: "이성계는 신진 사대부와 힘을 합쳐 고려를 무너뜨리고 조선을 세웠어요.",
                   zh: "李成桂与新进士大夫联手推翻高丽，建立了朝鲜。",
                   ja: "李成桂は新進士大夫と力を合わせて高麗をたおし、朝鮮を建てました。",
                   en: "Yi Seong-gye joined forces with the new scholar-officials, overthrew Goryeo, and founded Joseon.",
                   vi: "Yi Seong-gye cùng các sĩ đại phu mới lật đổ Goryeo và lập ra Joseon." }
  },
  {
    type: "choice",
    question: { ko: "조선이 새 도읍으로 정한 곳은 어디일까요?", zh: "朝鲜定为新都城的地方是哪里？", ja: "朝鮮が新しい都に決めた場所はどこでしょう？",
                en: "Where did Joseon set up its new capital?", vi: "Joseon chọn nơi nào làm kinh đô mới?" },
    options: { ko: ["개경", "한양", "경주", "평양"], zh: ["开京", "汉阳", "庆州", "平壤"], ja: ["開京", "漢陽", "慶州", "平壌"],
               en: ["Gaegyeong", "Hanyang", "Gyeongju", "Pyeongyang"], vi: ["Gaegyeong", "Hanyang", "Gyeongju", "Pyeongyang"] },
    answer: 2,
    explanation: { ko: "한양은 나라의 한가운데에 있고 한강이 흘러 교통이 편리했어요. 지금의 서울이에요.",
                   zh: "汉阳位于国家中部，有汉江流过，交通便利。就是今天的首尔。",
                   ja: "漢陽は国の真ん中にあり、漢江が流れていて交通が便利でした。今のソウルです。",
                   en: "Hanyang was in the middle of the country, and the Han River made travel easy. It is today's Seoul.",
                   vi: "Hanyang nằm ở giữa đất nước, có sông Hán chảy qua nên đi lại thuận tiện. Đó là Seoul ngày nay." }
  },
  {
    type: "choice",
    question: { ko: "한양에 세운 나라 최고의 교육 기관은 어디일까요?", zh: "在汉阳设立的国家最高教育机构是哪里？",
                ja: "漢陽に建てられた国でいちばん高い教育機関はどこでしょう？",
                en: "What was the highest national school, built in Hanyang?", vi: "Trường học cao nhất của nhà nước, xây ở Hanyang, là gì?" },
    options: { ko: ["서당", "향교", "성균관", "서원"], zh: ["书堂", "乡校", "成均馆", "书院"], ja: ["書堂", "郷校", "成均館", "書院"],
               en: ["Seodang", "Hyanggyo", "Seonggyungwan", "Seowon"], vi: ["Seodang", "Hyanggyo", "Seonggyungwan", "Seowon"] },
    answer: 3,
    explanation: { ko: "성균관은 한양에 세운 나라 최고의 교육 기관으로, 나라를 이끌 인재를 길렀어요.",
                   zh: "成均馆是设在汉阳的国家最高教育机构，培养治理国家的人才。",
                   ja: "成均館は漢陽に建てられた国でいちばん高い教育機関で、国を導く人材を育てました。",
                   en: "Seonggyungwan was the top national school in Hanyang. It trained people to lead the country.",
                   vi: "Seonggyungwan là trường cao nhất ở Hanyang, đào tạo nhân tài để lãnh đạo đất nước." }
  },
  {
    type: "choice",
    question: { ko: "나라에서 지방에 세운 교육 기관은 무엇일까요?", zh: "国家在地方设立的教育机构是什么？",
                ja: "国が地方に建てた教育機関はなんでしょう？",
                en: "What school did the state build in the provinces?", vi: "Nhà nước xây trường học nào ở các địa phương?" },
    options: { ko: ["성균관", "향교", "서당", "집현전"], zh: ["成均馆", "乡校", "书堂", "集贤殿"], ja: ["成均館", "郷校", "書堂", "集賢殿"],
               en: ["Seonggyungwan", "Hyanggyo", "Seodang", "Jiphyeonjeon"], vi: ["Seonggyungwan", "Hyanggyo", "Seodang", "Jiphyeonjeon"] },
    answer: 2,
    explanation: { ko: "향교는 나라에서 지방에 세운 교육 기관이에요. 서당은 마을의 아이들이 글을 배우던 곳이에요.",
                   zh: "乡校是国家在地方设立的教育机构。书堂是村里孩子们学习读书写字的地方。",
                   ja: "郷校は国が地方に建てた教育機関です。書堂は村の子どもたちが読み書きを学んだところです。",
                   en: "Hyanggyo were state schools in the provinces. Seodang were village schools where children learned to read and write.",
                   vi: "Hyanggyo là trường do nhà nước lập ở địa phương. Seodang là nơi trẻ em trong làng học chữ." }
  },
  {
    type: "choice",
    question: { ko: "숭례문(남대문)의 이름에 담긴 유교 덕목은 무엇일까요?", zh: "崇礼门（南大门）的名字里包含的儒教德目是什么？",
                ja: "崇礼門（南大門）の名前にこめられた儒教の徳目はなんでしょう？",
                en: "Which Confucian virtue is in the name of Sungnyemun (the South Gate)?",
                vi: "Tên cổng Sungnyemun (Nam Đại Môn) chứa đức tính Nho giáo nào?" },
    options: { ko: ["인(仁)", "의(義)", "예(禮)", "지(智)"], zh: ["仁", "义", "礼", "智"], ja: ["仁", "義", "礼", "智"],
               en: ["In (kindness)", "Ui (righteousness)", "Ye (good manners)", "Ji (wisdom)"],
               vi: ["Nhân (仁)", "Nghĩa (義)", "Lễ (禮)", "Trí (智)"] },
    answer: 3,
    explanation: { ko: "숭례문의 '례'는 예의를 뜻하는 '예(禮)'예요. 흥인지문에는 '인', 돈의문에는 '의'가 담겨 있어요.",
                   zh: "崇礼门的“礼”就是表示礼貌的“礼”。兴仁之门含有“仁”，敦义门含有“义”。",
                   ja: "崇礼門の「礼」は礼儀を表す「礼」です。興仁之門には「仁」、敦義門には「義」がこめられています。",
                   en: "The \"rye\" in Sungnyemun is ye (禮), meaning good manners. Heunginjimun holds in (仁), and Donuimun holds ui (義).",
                   vi: "Chữ \"rye\" trong Sungnyemun là \"Lễ\" (禮), nghĩa là lễ nghĩa. Heunginjimun mang chữ \"Nhân\", Donuimun mang chữ \"Nghĩa\"." }
  },
  {
    type: "short",
    question: { ko: "조선이 나라의 기본 정신으로 삼은 사상은 무엇일까요?", zh: "朝鲜把什么思想作为国家的根本精神？",
                ja: "朝鮮が国の基本の精神とした思想はなんでしょう？",
                en: "What teaching did Joseon make the basic spirit of the country?",
                vi: "Joseon lấy tư tưởng nào làm tinh thần cơ bản của đất nước?" },
    answers: { ko: ["유교", "유학"], zh: ["儒教", "儒家", "儒学", "儒家思想"], ja: ["儒教", "儒学", "じゅきょう"],
               en: ["Confucianism", "Confucian"], vi: ["Nho giáo", "Nho học", "Khổng giáo"] },
    explanation: { ko: "조선은 유교를 나라의 기본 정신으로 삼고, 유교의 가르침에 따라 나라를 다스렸어요.",
                   zh: "朝鲜把儒教作为国家的根本精神，按照儒教的教导治理国家。",
                   ja: "朝鮮は儒教を国の基本の精神とし、儒教の教えにしたがって国を治めました。",
                   en: "Joseon made Confucianism its basic spirit and ruled the country by its teachings.",
                   vi: "Joseon lấy Nho giáo làm tinh thần cơ bản và cai trị đất nước theo lời dạy của Nho giáo." }
  },
  {
    type: "short",
    question: { ko: "조선이 한양에 가장 먼저 지은 으뜸 궁궐은 어디일까요?", zh: "朝鲜在汉阳最先建造的主宫殿是哪里？",
                ja: "朝鮮が漢陽に最初に建てた一番の宮殿はどこでしょう？",
                en: "What was the main palace that Joseon built first in Hanyang?",
                vi: "Cung điện chính mà Joseon xây đầu tiên ở Hanyang là gì?" },
    answers: { ko: ["경복궁"], zh: ["景福宫"], ja: ["景福宮", "キョンボックン"],
               en: ["Gyeongbokgung", "Gyeongbok Palace", "Gyeongbokgung Palace"], vi: ["Gyeongbokgung", "Cảnh Phúc Cung", "cung Gyeongbok"] },
    explanation: { ko: "경복궁은 조선이 한양에 처음 지은 으뜸 궁궐이에요.",
                   zh: "景福宫是朝鲜在汉阳最先建造的主宫殿。",
                   ja: "景福宮は朝鮮が漢陽に最初に建てた一番の宮殿です。",
                   en: "Gyeongbokgung was the first and main palace Joseon built in Hanyang.",
                   vi: "Gyeongbokgung là cung điện chính đầu tiên Joseon xây ở Hanyang." }
  },
  {
    type: "subjective",
    question: { ko: "이성계와 함께 조선을 세운, 새로운 학문(성리학)을 익힌 사람들을 무엇이라고 할까요?",
                zh: "和李成桂一起建立朝鲜、学习了新学问（性理学）的人被称为什么？",
                ja: "李成桂といっしょに朝鮮を建てた、新しい学問（性理学）を学んだ人々をなんと呼ぶでしょう？",
                en: "What were the people called who studied the new learning (Neo-Confucianism) and founded Joseon with Yi Seong-gye?",
                vi: "Những người học môn học mới (Tân Nho học) và cùng Yi Seong-gye lập ra Joseon được gọi là gì?" },
    answers: { ko: ["신진 사대부"], zh: ["新进士大夫"], ja: ["新進士大夫", "しんしんしたいふ"],
               en: ["new scholar-officials", "new scholar-official", "sinjin sadaebu"],
               vi: ["sĩ đại phu mới", "tân tiến sĩ đại phu", "sinjin sadaebu"] },
    explanation: { ko: "신진 사대부는 성리학을 공부한 새로운 세력으로, 이성계와 함께 고려를 무너뜨리고 조선을 세웠어요.",
                   zh: "新进士大夫是学习性理学的新兴势力，他们与李成桂一起推翻高丽，建立了朝鲜。",
                   ja: "新進士大夫は性理学を学んだ新しい勢力で、李成桂とともに高麗をたおして朝鮮を建てました。",
                   en: "The new scholar-officials studied Neo-Confucianism. Together with Yi Seong-gye, they overthrew Goryeo and founded Joseon.",
                   vi: "Sĩ đại phu mới là lực lượng mới học Tân Nho học. Họ cùng Yi Seong-gye lật đổ Goryeo và lập ra Joseon." }
  }
];

// 2차시 · 유교 질서에 따른 조선 사회
const LESSON2_QUESTIONS = [
  {
    type: "choice",
    question: { ko: "조선에서 나라를 다스리는 기본이 된 법전은 무엇일까요?", zh: "在朝鲜，作为治理国家根本的法典是什么？",
                ja: "朝鮮で国を治めるもとになった法典はなんでしょう？",
                en: "Which book of laws was the basic law code for ruling Joseon?",
                vi: "Bộ luật cơ bản để cai trị đất nước Joseon là gì?" },
    options: { ko: ["『농사직설』", "『용비어천가』", "『경국대전』", "『훈민정음』"],
               zh: ["《农事直说》", "《龙飞御天歌》", "《经国大典》", "《训民正音》"],
               ja: ["『農事直説』", "『龍飛御天歌』", "『経国大典』", "『訓民正音』"],
               en: ["Nongsa Jikseol", "Yongbi Eocheonga", "Gyeongguk Daejeon", "Hunminjeongeum"],
               vi: ["Nongsa Jikseol", "Yongbi Eocheonga", "Gyeongguk Daejeon (Kinh quốc đại điển)", "Hunminjeongeum"] },
    answer: 3,
    explanation: { ko: "『경국대전』은 나라를 다스리는 데 기준이 되는 법을 모아 만든 조선의 기본 법전이에요.",
                   zh: "《经国大典》汇集了治理国家的各种法律，是朝鲜的基本法典。",
                   ja: "『経国大典』は国を治めるもとになる法をまとめた、朝鮮の基本の法典です。",
                   en: "The Gyeongguk Daejeon gathered the laws for ruling the country. It was Joseon's basic law code.",
                   vi: "Gyeongguk Daejeon tập hợp các luật làm chuẩn để cai trị đất nước, là bộ luật cơ bản của Joseon." }
  },
  {
    type: "choice",
    question: { ko: "어른이 되는 의식, 혼례, 장례, 제사를 함께 이르는 말은 무엇일까요?",
                zh: "成人礼、婚礼、丧礼和祭祀合起来叫什么？",
                ja: "大人になる儀式、結婚式、お葬式、祭祀をまとめてなんと言うでしょう？",
                en: "What is the word for the coming-of-age ceremony, wedding, funeral, and ancestral rites together?",
                vi: "Lễ trưởng thành, lễ cưới, lễ tang và lễ cúng tổ tiên gọi chung là gì?" },
    options: { ko: ["관혼상제", "향약", "과거", "족보"], zh: ["冠婚丧祭", "乡约", "科举", "族谱"], ja: ["冠婚葬祭", "郷約", "科挙", "族譜"],
               en: ["Gwanhonsangje", "Hyangyak (village code)", "Gwageo (state exam)", "Jokbo (family tree book)"],
               vi: ["Quan hôn tang tế", "Hương ước", "Khoa cử", "Gia phả"] },
    answer: 1,
    explanation: { ko: "관혼상제는 관례·혼례·상례·제례를 말해요. 조선 사람들은 이런 의례를 유교식으로 치렀어요.",
                   zh: "冠婚丧祭指冠礼、婚礼、丧礼和祭礼。朝鲜人按照儒教的方式举行这些礼仪。",
                   ja: "冠婚葬祭は冠礼・婚礼・喪礼・祭礼のことです。朝鮮の人々はこうした儀式を儒教のやり方で行いました。",
                   en: "Gwanhonsangje means the coming-of-age ceremony, wedding, funeral, and ancestral rites. People in Joseon held them in the Confucian way.",
                   vi: "Quan hôn tang tế là lễ trưởng thành, lễ cưới, lễ tang và lễ cúng. Người Joseon tổ chức các nghi lễ này theo cách Nho giáo." }
  },
  {
    type: "choice",
    question: { ko: "조선 시대 네 신분 가운데 가장 높은 신분은 무엇일까요?", zh: "朝鲜时代的四种身份中，最高的身份是什么？",
                ja: "朝鮮時代の四つの身分のうち、いちばん高い身分はなんでしょう？",
                en: "Of the four social classes in Joseon, which was the highest?",
                vi: "Trong bốn tầng lớp thời Joseon, tầng lớp cao nhất là gì?" },
    options: { ko: ["중인", "상민", "천민", "양반"], zh: ["中人", "常民", "贱民", "两班"], ja: ["中人", "常民", "賤民", "両班"],
               en: ["Jungin (middle class)", "Sangmin (commoners)", "Cheonmin (lowborn)", "Yangban (nobles)"],
               vi: ["Jungin (trung nhân)", "Sangmin (thường dân)", "Cheonmin (tiện dân)", "Yangban (lưỡng ban)"] },
    answer: 4,
    explanation: { ko: "양반은 가장 높은 신분으로, 글공부를 하고 과거를 보아 관리가 되어 나라를 다스렸어요.",
                   zh: "两班是最高的身份，他们读书、参加科举当上官员，治理国家。",
                   ja: "両班はいちばん高い身分で、学問をし、科挙を受けて役人になり、国を治めました。",
                   en: "Yangban were the highest class. They studied, passed the state exam, became officials, and ran the country.",
                   vi: "Yangban là tầng lớp cao nhất. Họ học hành, thi khoa cử để làm quan và cai trị đất nước." }
  },
  {
    type: "choice",
    question: { ko: "의원이나 통역관처럼 전문 기술을 가진 사람들의 신분은 무엇일까요?",
                zh: "像医员、翻译官那样掌握专门技术的人属于什么身份？",
                ja: "医者や通訳のように専門の技術をもつ人々の身分はなんでしょう？",
                en: "Which class did skilled experts like doctors and interpreters belong to?",
                vi: "Những người có chuyên môn như thầy thuốc hay thông dịch viên thuộc tầng lớp nào?" },
    options: { ko: ["양반", "중인", "상민", "천민"], zh: ["两班", "中人", "常民", "贱民"], ja: ["両班", "中人", "常民", "賤民"],
               en: ["Yangban (nobles)", "Jungin (middle class)", "Sangmin (commoners)", "Cheonmin (lowborn)"],
               vi: ["Yangban (lưỡng ban)", "Jungin (trung nhân)", "Sangmin (thường dân)", "Cheonmin (tiện dân)"] },
    answer: 2,
    explanation: { ko: "중인은 의원, 통역관처럼 전문 기술을 가진 사람들로, 양반과 상민 사이의 신분이었어요.",
                   zh: "中人是像医员、翻译官那样掌握专门技术的人，身份介于两班和常民之间。",
                   ja: "中人は医者や通訳のように専門の技術をもつ人々で、両班と常民のあいだの身分でした。",
                   en: "Jungin were skilled experts like doctors and interpreters. Their class was between the yangban and the sangmin.",
                   vi: "Jungin là những người có chuyên môn như thầy thuốc, thông dịch viên, ở giữa Yangban và Sangmin." }
  },
  {
    type: "choice",
    question: { ko: "조선 후기에 제사와 재산 상속은 주로 누구 중심으로 바뀌었을까요?",
                zh: "到了朝鲜后期，祭祀和财产继承主要变成以谁为中心？",
                ja: "朝鮮後期になると、祭祀と財産の相続はおもにだれが中心になったでしょう？",
                en: "In late Joseon, who became the center of ancestral rites and inheritance?",
                vi: "Cuối thời Joseon, việc cúng tổ tiên và thừa kế tài sản chủ yếu xoay quanh ai?" },
    options: { ko: ["딸", "사위", "맏아들", "외손자"], zh: ["女儿", "女婿", "长子", "外孙"], ja: ["娘", "娘の夫", "長男", "娘の息子"],
               en: ["Daughters", "Sons-in-law", "The eldest son", "Daughters' sons"],
               vi: ["Con gái", "Con rể", "Con trai trưởng", "Cháu ngoại trai"] },
    answer: 3,
    explanation: { ko: "조선 전기에는 딸도 재산을 나누어 받고 제사에 참여했지만, 후기에는 아들, 특히 맏아들 중심으로 바뀌었어요.",
                   zh: "朝鲜前期女儿也能分到财产、参加祭祀，但到了后期，变成以儿子，特别是长子为中心。",
                   ja: "朝鮮前期には娘も財産を分けてもらい、祭祀にも参加しましたが、後期には息子、とくに長男が中心になりました。",
                   en: "In early Joseon, daughters also shared property and took part in rites. In late Joseon, sons, especially the eldest son, became the center.",
                   vi: "Đầu thời Joseon, con gái cũng được chia tài sản và tham gia cúng tổ tiên, nhưng về sau mọi việc xoay quanh con trai, nhất là con trai trưởng." }
  },
  {
    type: "short",
    question: { ko: "천민 가운데 주인에게 매여 일하고, 사고팔리기도 한 사람들은 누구일까요?",
                zh: "贱民中，被主人束缚着干活、有时还会被买卖的人是谁？",
                ja: "賤民のうち、主人にしばられて働き、売り買いされることもあった人々はだれでしょう？",
                en: "Among the lowborn, who were the people bound to masters, made to work, and even bought and sold?",
                vi: "Trong tầng lớp tiện dân, những người bị ràng buộc với chủ, phải làm việc và còn bị mua bán là ai?" },
    answers: { ko: ["노비", "종"], zh: ["奴婢"], ja: ["奴婢", "ぬひ", "ノビ"],
               en: ["Nobi", "slave", "slaves"], vi: ["Nobi", "nô tì", "nô tỳ", "nô lệ"] },
    explanation: { ko: "노비는 천민에 속했어요. 주인에게 매여 일을 했고, 재산처럼 사고팔리거나 물려지기도 했어요.",
                   zh: "奴婢属于贱民。他们被主人束缚着干活，还会像财产一样被买卖或继承。",
                   ja: "奴婢は賤民に属していました。主人にしばられて働き、財産のように売り買いされたり受けつがれたりもしました。",
                   en: "Nobi belonged to the lowborn class. They were bound to their masters and could be bought, sold, or passed down like property.",
                   vi: "Nô tì thuộc tầng lớp tiện dân. Họ bị ràng buộc với chủ, có thể bị mua bán hoặc để lại cho con cháu như tài sản." }
  },
  {
    type: "short",
    question: { ko: "유교에서 자식이 부모를 정성껏 섬기는 것을 무엇이라고 할까요?",
                zh: "在儒教中，子女用心侍奉父母叫什么？",
                ja: "儒教で、子どもが親を心をこめて大切にすることをなんと言うでしょう？",
                en: "In Confucianism, what do we call children caring for and respecting their parents with all their heart?",
                vi: "Trong Nho giáo, con cái hết lòng phụng dưỡng cha mẹ gọi là gì?" },
    answers: { ko: ["효", "효도"], zh: ["孝", "孝道", "孝顺"], ja: ["孝", "孝行", "親孝行", "こう", "こうこう", "おやこうこう"],
               en: ["filial piety", "hyo", "filial duty"], vi: ["hiếu", "hiếu thảo", "hiếu đạo", "hyo"] },
    explanation: { ko: "효는 부모를 정성껏 섬기는 것으로, 조선 사람들이 가장 중요하게 여긴 유교 덕목 가운데 하나예요.",
                   zh: "孝就是用心侍奉父母，是朝鲜人最重视的儒教德目之一。",
                   ja: "孝は親を心をこめて大切にすることで、朝鮮の人々がもっとも大切にした儒教の徳目の一つです。",
                   en: "Hyo (filial piety) means caring for your parents with all your heart. It was one of the Confucian virtues people in Joseon valued most.",
                   vi: "Hiếu là hết lòng phụng dưỡng cha mẹ, một trong những đức tính Nho giáo người Joseon coi trọng nhất." }
  },
  {
    type: "subjective",
    question: { ko: "세종 때 백성에게 유교 윤리를 쉽게 알리려고 그림을 곁들여 만든 책은 무엇일까요?",
                zh: "世宗时期，为了让百姓容易了解儒教伦理而配上图画编成的书是什么？",
                ja: "世宗のとき、民に儒教の教えをわかりやすく伝えるために絵をそえてつくった本はなんでしょう？",
                en: "In King Sejong's time, what book with pictures was made to teach Confucian values to ordinary people easily?",
                vi: "Thời vua Sejong, cuốn sách có kèm tranh vẽ để giúp người dân dễ hiểu đạo lý Nho giáo là gì?" },
    answers: { ko: ["삼강행실도"], zh: ["三纲行实图"], ja: ["三綱行実図", "さんこうこうじつず", "サムガンヘンシルド"],
               en: ["Samgang Haengsildo", "Samgang Haengsil-do"],
               vi: ["Samgang Haengsildo", "Tam cương hành thực đồ"] },
    explanation: { ko: "『삼강행실도』는 충신, 효자, 열녀의 이야기를 그림과 글로 엮어 백성에게 유교 윤리를 알린 책이에요.",
                   zh: "《三纲行实图》用图画和文字讲述忠臣、孝子、烈女的故事，向百姓传播儒教伦理。",
                   ja: "『三綱行実図』は忠臣・孝子・烈女の話を絵と文でまとめ、民に儒教の教えを伝えた本です。",
                   en: "The Samgang Haengsildo told stories of loyal subjects, devoted children, and faithful wives in pictures and words to teach Confucian values.",
                   vi: "Samgang Haengsildo kể chuyện về bề tôi trung thành, người con hiếu thảo và người vợ tiết hạnh bằng tranh và chữ để dạy đạo lý Nho giáo." }
  }
];

// 3차시 · 조선의 발전(세종 때 과학 기술과 훈민정음)
const LESSON3_QUESTIONS = [
  {
    type: "choice",
    question: { ko: "해 그림자를 보고 시각을 알 수 있게 만든 해시계는 무엇일까요?", zh: "看太阳的影子就能知道时间的日晷是什么？",
                ja: "太陽のかげを見て時刻がわかるようにつくった日時計はなんでしょう？",
                en: "What sundial let people tell the time by looking at the sun's shadow?",
                vi: "Đồng hồ mặt trời giúp biết giờ bằng cách nhìn bóng nắng là gì?" },
    options: { ko: ["자격루", "앙부일구", "측우기", "혼천의"], zh: ["自击漏", "仰釜日晷", "测雨器", "浑天仪"], ja: ["自撃漏", "仰釜日晷", "測雨器", "渾天儀"],
               en: ["Jagyeongnu", "Angbuilgu", "Cheugugi", "Honcheonui"], vi: ["Jagyeongnu", "Angbuilgu", "Cheugugi", "Honcheonui"] },
    answer: 2,
    explanation: { ko: "앙부일구는 솥 모양의 해시계로, 해 그림자가 가리키는 곳을 보고 시각을 알 수 있었어요.",
                   zh: "仰釜日晷是锅子形状的日晷，看太阳影子指向的地方就能知道时间。",
                   ja: "仰釜日晷はかまの形をした日時計で、太陽のかげがさすところを見て時刻を知ることができました。",
                   en: "Angbuilgu was a bowl-shaped sundial. People could tell the time by seeing where the sun's shadow pointed.",
                   vi: "Angbuilgu là đồng hồ mặt trời hình cái nồi. Người ta nhìn chỗ bóng nắng chỉ vào để biết giờ." }
  },
  {
    type: "choice",
    question: { ko: "정해진 시각이 되면 저절로 소리를 내어 시각을 알려 준 물시계는 무엇일까요?",
                zh: "到了规定的时间就会自动发出声音报时的水钟是什么？",
                ja: "決まった時刻になると、ひとりでに音を出して時刻を知らせた水時計はなんでしょう？",
                en: "What water clock made a sound by itself to tell the time?",
                vi: "Đồng hồ nước tự phát ra âm thanh để báo giờ khi đến giờ là gì?" },
    options: { ko: ["혼천의", "측우기", "앙부일구", "자격루"], zh: ["浑天仪", "测雨器", "仰釜日晷", "自击漏"], ja: ["渾天儀", "測雨器", "仰釜日晷", "自撃漏"],
               en: ["Honcheonui", "Cheugugi", "Angbuilgu", "Jagyeongnu"], vi: ["Honcheonui", "Cheugugi", "Angbuilgu", "Jagyeongnu"] },
    answer: 4,
    explanation: { ko: "자격루는 물의 흐름을 이용한 물시계로, 시각이 되면 저절로 종과 북 등을 울려 시각을 알려 주었어요.",
                   zh: "自击漏是利用水流的水钟，到了时间就会自动敲钟击鼓来报时。",
                   ja: "自撃漏は水の流れを使った水時計で、時刻になるとひとりでに鐘や太鼓などを鳴らして時刻を知らせました。",
                   en: "Jagyeongnu was a water clock. When the time came, it rang bells and drums by itself to tell the time.",
                   vi: "Jagyeongnu là đồng hồ nước. Khi đến giờ, nó tự đánh chuông, đánh trống để báo giờ." }
  },
  {
    type: "choice",
    question: { ko: "비가 내린 양을 재기 위해 만든 기구는 무엇일까요?", zh: "为了测量下雨的量而制作的器具是什么？",
                ja: "ふった雨の量をはかるためにつくった道具はなんでしょう？",
                en: "What tool was made to measure how much rain fell?",
                vi: "Dụng cụ được làm ra để đo lượng mưa là gì?" },
    options: { ko: ["측우기", "자격루", "혼천의", "앙부일구"], zh: ["测雨器", "自击漏", "浑天仪", "仰釜日晷"], ja: ["測雨器", "自撃漏", "渾天儀", "仰釜日晷"],
               en: ["Cheugugi", "Jagyeongnu", "Honcheonui", "Angbuilgu"], vi: ["Cheugugi", "Jagyeongnu", "Honcheonui", "Angbuilgu"] },
    answer: 1,
    explanation: { ko: "측우기로 여러 지역에 내린 비의 양을 재어 농사에 도움이 되게 했어요.",
                   zh: "用测雨器测量各地下雨的量，帮助人们种地。",
                   ja: "測雨器でいろいろな地域にふった雨の量をはかり、農業に役立てました。",
                   en: "With the cheugugi, people measured the rain in many places to help with farming.",
                   vi: "Người ta dùng Cheugugi đo lượng mưa ở nhiều vùng để giúp việc làm nông." }
  },
  {
    type: "choice",
    question: { ko: "세종 때 우리 땅에 맞는 농사법을 정리해 펴낸 책은 무엇일까요?", zh: "世宗时期整理出适合我国土地的种田方法的书是什么？",
                ja: "世宗の時代に、自分たちの土地に合った農業のやり方をまとめた本はなんでしょう？",
                en: "What book from King Sejong's time collected farming methods that suited Korea's land?",
                vi: "Cuốn sách thời vua Sejong ghi lại cách làm nông phù hợp với đất đai của mình là gì?" },
    options: { ko: ["『경국대전』", "『삼강행실도』", "『농사직설』", "『동의보감』"], zh: ["《经国大典》", "《三纲行实图》", "《农事直说》", "《东医宝鉴》"],
               ja: ["『経国大典』", "『三綱行実図』", "『農事直説』", "『東医宝鑑』"],
               en: ["Gyeongguk daejeon", "Samgang haengsildo", "Nongsa jikseol", "Dongui bogam"],
               vi: ["Gyeongguk daejeon", "Samgang haengsildo", "Nongsa jikseol", "Dongui bogam"] },
    answer: 3,
    explanation: { ko: "『농사직설』은 여러 지역 농민들의 경험을 모아 우리 땅에 맞는 농사법을 정리한 책이에요.",
                   zh: "《农事直说》收集了各地农民的经验，整理出适合我国土地的种田方法。",
                   ja: "『農事直説』は各地の農民の経験を集めて、自分たちの土地に合った農業のやり方をまとめた本です。",
                   en: "Nongsa jikseol gathered farmers' experience from many regions and explained farming methods that suited Korea's land.",
                   vi: "Nongsa jikseol tập hợp kinh nghiệm của nông dân nhiều vùng, ghi lại cách làm nông hợp với đất đai của mình." }
  },
  {
    type: "choice",
    question: { ko: "세종 때 여러 과학 기구를 만든 가장 큰 까닭은 무엇일까요?", zh: "世宗时期制作各种科学器具的最主要原因是什么？",
                ja: "世宗の時代にいろいろな科学の道具をつくったいちばんの理由はなんでしょう？",
                en: "What was the main reason for making many scientific tools in King Sejong's time?",
                vi: "Lý do chính để làm ra nhiều dụng cụ khoa học thời vua Sejong là gì?" },
    options: { ko: ["다른 나라에 팔기 위해", "백성의 농사와 생활을 돕기 위해", "전쟁에서 이기기 위해", "궁궐을 꾸미기 위해"],
               zh: ["为了卖给别的国家", "为了帮助百姓种地和生活", "为了打赢战争", "为了装饰宫殿"],
               ja: ["ほかの国に売るため", "民の農業とくらしを助けるため", "戦争に勝つため", "宮殿をかざるため"],
               en: ["To sell them to other countries", "To help people with farming and daily life", "To win wars", "To decorate the palace"],
               vi: ["Để bán cho nước khác", "Để giúp người dân làm nông và sinh hoạt", "Để thắng trong chiến tranh", "Để trang trí cung điện"] },
    answer: 2,
    explanation: { ko: "농사를 지으려면 정확한 시각과 날씨, 계절을 알아야 했어요. 그래서 백성을 돕기 위해 여러 과학 기구를 만들었어요.",
                   zh: "种地需要知道准确的时间、天气和季节，所以为了帮助百姓，制作了各种科学器具。",
                   ja: "農業をするには正確な時刻や天気、季節を知る必要がありました。そこで民を助けるためにいろいろな科学の道具をつくりました。",
                   en: "Farmers needed to know the exact time, weather, and seasons. So many scientific tools were made to help the people.",
                   vi: "Muốn làm nông phải biết chính xác giờ, thời tiết và mùa. Vì vậy nhiều dụng cụ khoa học đã được làm ra để giúp người dân." }
  },
  {
    type: "short",
    question: { ko: "세종 때 신분은 낮았지만 재주를 인정받아 여러 과학 기구를 만든 사람은 누구일까요?",
                zh: "世宗时期身份低微，但才能得到认可，制作了许多科学器具的人是谁？",
                ja: "世宗の時代に、身分は低かったけれど才能をみとめられ、いろいろな科学の道具をつくった人はだれでしょう？",
                en: "In King Sejong's time, who was born into a low social class but made many scientific tools because of his talent?",
                vi: "Thời vua Sejong, ai tuy xuất thân thấp kém nhưng được công nhận tài năng và làm ra nhiều dụng cụ khoa học?" },
    answers: { ko: ["장영실"], zh: ["蒋英实"], ja: ["蒋英実", "チャンヨンシル"],
               en: ["Jang Yeong-sil", "Jang Yeongsil", "Jang Young-sil"], vi: ["Jang Yeong-sil", "Jang Yeongsil", "Tưởng Anh Thực"] },
    explanation: { ko: "장영실은 신분이 낮았지만 세종에게 재주를 인정받아 자격루 등 여러 과학 기구를 만드는 데 힘썼어요.",
                   zh: "蒋英实虽然身份低微，但才能得到世宗的认可，参与制作了自击漏等许多科学器具。",
                   ja: "蒋英実は身分が低かったけれど、世宗に才能をみとめられ、自撃漏などいろいろな科学の道具づくりに力をつくしました。",
                   en: "Jang Yeong-sil came from a low class, but King Sejong saw his talent. He helped make Jagyeongnu and many other tools.",
                   vi: "Jang Yeong-sil xuất thân thấp kém nhưng được vua Sejong công nhận tài năng. Ông góp sức làm ra Jagyeongnu và nhiều dụng cụ khác." }
  },
  {
    type: "short",
    question: { ko: "세종이 뛰어난 학자들을 모아 학문을 연구하게 한 기관은 어디일까요?", zh: "世宗召集优秀学者研究学问的机构是哪里？",
                ja: "世宗がすぐれた学者を集めて学問を研究させた機関はどこでしょう？",
                en: "What institute did King Sejong set up to gather talented scholars to study?",
                vi: "Cơ quan nơi vua Sejong tập hợp các học giả giỏi để nghiên cứu học vấn là gì?" },
    answers: { ko: ["집현전"], zh: ["集贤殿"], ja: ["集賢殿", "しゅうけんでん", "チッピョンジョン"],
               en: ["Jiphyeonjeon", "Hall of Worthies"], vi: ["Jiphyeonjeon", "Tập Hiền điện"] },
    explanation: { ko: "세종은 집현전에 학자들을 모아 학문을 연구하고 나라를 다스리는 데 필요한 일을 돕게 했어요.",
                   zh: "世宗在集贤殿召集学者研究学问，帮助处理治理国家所需的事情。",
                   ja: "世宗は集賢殿に学者を集めて学問を研究させ、国を治めるのに必要な仕事を手伝わせました。",
                   en: "King Sejong gathered scholars at Jiphyeonjeon to study and to help with the work of running the country.",
                   vi: "Vua Sejong tập hợp học giả ở Jiphyeonjeon để nghiên cứu học vấn và giúp việc cai trị đất nước." }
  },
  {
    type: "subjective",
    question: { ko: "세종이 백성들이 글을 쉽게 읽고 쓸 수 있도록 만든 우리 글자는 무엇일까요?",
                zh: "世宗为了让百姓能轻松读书写字而创制的我们的文字是什么？",
                ja: "世宗が、民がかんたんに文字を読み書きできるようにつくった文字はなんでしょう？",
                en: "What writing system did King Sejong create so that ordinary people could read and write easily?",
                vi: "Chữ viết mà vua Sejong tạo ra để người dân dễ dàng đọc và viết là gì?" },
    answers: { ko: ["훈민정음", "한글"], zh: ["训民正音", "韩文", "韩字"], ja: ["訓民正音", "くんみんせいおん", "フンミンジョンウム", "ハングル"],
               en: ["Hunminjeongeum", "Hangeul", "Hangul", "Korean alphabet"], vi: ["Huấn dân chính âm", "Hunminjeongeum", "Hangeul", "Hangul", "chữ Hangeul"] },
    explanation: { ko: "어려운 한자를 모르는 백성을 위해 세종은 훈민정음을 만들었어요. 훈민정음은 오늘날의 한글이에요.",
                   zh: "为了不懂难学的汉字的百姓，世宗创制了训民正音。训民正音就是今天的韩文。",
                   ja: "むずかしい漢字を知らない民のために、世宗は訓民正音をつくりました。訓民正音は今のハングルです。",
                   en: "King Sejong created Hunminjeongeum for people who could not read difficult Chinese characters. It is today's Hangeul.",
                   vi: "Vua Sejong tạo ra Huấn dân chính âm (Hunminjeongeum) cho người dân không biết chữ Hán khó. Đó chính là chữ Hangeul ngày nay." }
  }
];

// 4차시 · 조선과 주변 나라들의 관계
const LESSON4_QUESTIONS = [
  {
    type: "choice",
    question: { ko: "조선이 여진·일본과 사이좋게 지내면서, 필요할 때는 강하게 대응한 외교를 무엇이라고 할까요?",
                zh: "朝鲜与女真、日本和睦相处，必要时又强硬应对，这种外交叫什么？",
                ja: "朝鮮が女真や日本となかよくしながら、必要なときは強く対応した外交をなんと呼ぶでしょう？",
                en: "Joseon got along with the Jurchens and Japan but acted firmly when needed. What was this kind of diplomacy called?",
                vi: "Joseon sống hòa thuận với người Nữ Chân và Nhật Bản, nhưng khi cần thì đối phó mạnh mẽ. Cách ngoại giao này gọi là gì?" },
    options: { ko: ["사대", "교린", "실학", "향약"], zh: ["事大", "交邻", "实学", "乡约"], ja: ["事大", "交隣", "実学", "郷約"],
               en: ["Sadae", "Gyorin", "Silhak", "Hyangyak"],
               vi: ["Sự đại (Sadae)", "Giao lân (Gyorin)", "Thực học (Silhak)", "Hương ước (Hyangyak)"] },
    answer: 2,
    explanation: { ko: "교린은 이웃 나라와 사이좋게 지내는 외교예요. 조선은 큰 나라인 명과는 사대 외교로 평화를 지키려 했어요.",
                   zh: "交邻是与邻国和睦相处的外交。朝鲜对大国明朝则实行事大外交，以维护和平。",
                   ja: "交隣は、となりの国となかよくする外交です。朝鮮は大きな国の明とは事大の外交で平和を守ろうとしました。",
                   en: "Gyorin means getting along with neighbors. With the big country Ming, Joseon used sadae (respecting the bigger country) to keep the peace.",
                   vi: "Giao lân là cách ngoại giao sống hòa thuận với nước láng giềng. Với nước lớn là nhà Minh, Joseon theo cách Sự đại (tôn trọng nước lớn) để giữ hòa bình." }
  },
  {
    type: "choice",
    question: { ko: "임진왜란 때 조선을 침략한 나라는 어디일까요?", zh: "壬辰倭乱时侵略朝鲜的国家是哪个？",
                ja: "壬辰倭乱のとき朝鮮に攻めこんだ国はどこでしょう？",
                en: "Which country invaded Joseon in the Imjin War?", vi: "Trong chiến tranh Imjin, nước nào đã xâm lược Joseon?" },
    options: { ko: ["명", "몽골", "여진", "일본"], zh: ["明", "蒙古", "女真", "日本"], ja: ["明", "モンゴル", "女真", "日本"],
               en: ["Ming", "the Mongols", "the Jurchens", "Japan"], vi: ["nhà Minh", "Mông Cổ", "Nữ Chân", "Nhật Bản"] },
    answer: 4,
    explanation: { ko: "일본이 조선을 침략하면서 임진왜란이 일어났어요.",
                   zh: "日本侵略朝鲜，爆发了壬辰倭乱。",
                   ja: "日本が朝鮮に攻めこんで、壬辰倭乱が起こりました。",
                   en: "The Imjin War began when Japan invaded Joseon.",
                   vi: "Chiến tranh Imjin bắt đầu khi Nhật Bản xâm lược Joseon." }
  },
  {
    type: "choice",
    question: { ko: "병자호란 때 인조가 피란했던 곳은 어디일까요?", zh: "丙子胡乱时，仁祖避难的地方是哪里？",
                ja: "丙子胡乱のとき、仁祖がひなんした場所はどこでしょう？",
                en: "Where did King Injo take refuge during the Byeongja War?", vi: "Trong chiến tranh Byeongja, vua Injo đã lánh nạn ở đâu?" },
    options: { ko: ["남한산성", "행주산성", "수원 화성", "경복궁"], zh: ["南汉山城", "幸州山城", "水原华城", "景福宫"],
               ja: ["南漢山城", "幸州山城", "水原華城", "景福宮"],
               en: ["Namhansanseong Fortress", "Haengju Fortress", "Suwon Hwaseong Fortress", "Gyeongbokgung Palace"],
               vi: ["thành Namhansanseong", "thành Haengju", "thành Hwaseong (Suwon)", "cung Gyeongbokgung"] },
    answer: 1,
    explanation: { ko: "병자호란 때 인조는 남한산성으로 피란해 맞서 싸웠지만 결국 항복했어요.",
                   zh: "丙子胡乱时，仁祖避难到南汉山城进行抵抗，但最终还是投降了。",
                   ja: "丙子胡乱のとき、仁祖は南漢山城にひなんして戦いましたが、けっきょく降伏しました。",
                   en: "During the Byeongja War, King Injo fled to Namhansanseong and fought back, but in the end he surrendered.",
                   vi: "Trong chiến tranh Byeongja, vua Injo lánh nạn ở thành Namhansanseong và chống cự, nhưng cuối cùng phải đầu hàng." }
  },
  {
    type: "choice",
    question: { ko: "임진왜란 때 수군을 이끌고 바다에서 크게 이긴 장군은 누구일까요?", zh: "壬辰倭乱时率领水军在海上大获全胜的将军是谁？",
                ja: "壬辰倭乱のとき水軍をひきいて海で大きく勝った将軍はだれでしょう？",
                en: "Who was the commander who led the navy to great victories at sea in the Imjin War?",
                vi: "Trong chiến tranh Imjin, vị tướng nào chỉ huy thủy quân và thắng lớn trên biển?" },
    options: { ko: ["권율", "김종서", "이순신", "강감찬"], zh: ["权栗", "金宗瑞", "李舜臣", "姜邯赞"], ja: ["権慄", "金宗瑞", "李舜臣", "姜邯賛"],
               en: ["Gwon Yul", "Kim Jong-seo", "Yi Sun-sin", "Gang Gam-chan"], vi: ["Gwon Yul", "Kim Jong-seo", "Yi Sun-sin", "Gang Gam-chan"] },
    answer: 3,
    explanation: { ko: "이순신은 조선 수군을 이끌고 바다에서 여러 번 일본군을 크게 물리쳤어요.",
                   zh: "李舜臣率领朝鲜水军，多次在海上大败日军。",
                   ja: "李舜臣は朝鮮の水軍をひきいて、海で何度も日本軍を大きく打ち負かしました。",
                   en: "Yi Sun-sin led the Joseon navy and defeated the Japanese forces at sea many times.",
                   vi: "Yi Sun-sin chỉ huy thủy quân Joseon và nhiều lần đánh bại quân Nhật trên biển." }
  },
  {
    type: "choice",
    question: { ko: "학이 날개를 펼친 모양으로 적을 에워싸 크게 이긴, 임진왜란 때의 바다 싸움은?",
                zh: "像鹤展开翅膀一样包围敌人并大获全胜的壬辰倭乱海战是哪一场？",
                ja: "鶴がつばさを広げた形で敵をかこんで大勝利した、壬辰倭乱のときの海の戦いはどれでしょう？",
                en: "Which sea battle of the Imjin War was won by surrounding the enemy in the shape of a crane spreading its wings?",
                vi: "Trận đánh trên biển nào trong chiến tranh Imjin đã thắng lớn nhờ bao vây địch theo hình con hạc dang cánh?" },
    options: { ko: ["행주 대첩", "한산도 대첩", "귀주 대첩", "살수 대첩"], zh: ["幸州大捷", "闲山岛大捷", "龟州大捷", "萨水大捷"],
               ja: ["幸州大捷", "閑山島大捷", "亀州大捷", "薩水大捷"],
               en: ["Battle of Haengju", "Battle of Hansando", "Battle of Gwiju", "Battle of Salsu"],
               vi: ["Trận Haengju", "Trận Hansando", "Trận Gwiju", "Trận Salsu"] },
    answer: 2,
    explanation: { ko: "한산도 대첩에서 이순신이 이끈 조선 수군은 학 날개 모양(학익진)으로 일본 수군을 에워싸 크게 이겼어요.",
                   zh: "在闲山岛大捷中，李舜臣率领的朝鲜水军用鹤翼阵包围日本水军，取得了大胜。",
                   ja: "閑山島大捷で、李舜臣がひきいる朝鮮水軍は鶴のつばさの形（鶴翼の陣）で日本の水軍をかこみ、大勝利しました。",
                   en: "At the Battle of Hansando, Yi Sun-sin's navy surrounded the Japanese fleet in a crane-wing formation and won a great victory.",
                   vi: "Trong trận Hansando, thủy quân Joseon do Yi Sun-sin chỉ huy dàn trận hình cánh hạc, bao vây thủy quân Nhật và thắng lớn." }
  },
  {
    type: "short",
    question: { ko: "병자호란 때 조선에 쳐들어온 나라는 어디일까요?", zh: "丙子胡乱时攻打朝鲜的国家是哪个？",
                ja: "丙子胡乱のとき朝鮮に攻めこんできた国はどこでしょう？",
                en: "Which country invaded Joseon in the Byeongja War?", vi: "Trong chiến tranh Byeongja, nước nào đã đánh vào Joseon?" },
    answers: { ko: ["청", "청나라"], zh: ["清", "清朝", "清国"], ja: ["清", "清国", "しん"],
               en: ["Qing", "Qing dynasty", "Qing China", "Cheong"], vi: ["Thanh", "nhà Thanh", "Qing", "Cheong"] },
    explanation: { ko: "청이 쳐들어오자 인조는 남한산성에서 맞섰지만 결국 청에 항복했어요.",
                   zh: "清军打来后，仁祖在南汉山城抵抗，但最终向清投降了。",
                   ja: "清が攻めこんでくると、仁祖は南漢山城で戦いましたが、けっきょく清に降伏しました。",
                   en: "When the Qing invaded, King Injo fought back at Namhansanseong, but in the end he surrendered to the Qing.",
                   vi: "Khi nhà Thanh đánh vào, vua Injo chống cự ở thành Namhansanseong nhưng cuối cùng phải đầu hàng nhà Thanh." }
  },
  {
    type: "short",
    question: { ko: "임진왜란 때 조선 수군이 쓴, 덮개를 씌우고 쇠못을 꽂은 배는 무엇일까요?",
                zh: "壬辰倭乱时朝鲜水军使用的、盖上顶盖并插着铁钉的船叫什么？",
                ja: "壬辰倭乱のとき朝鮮水軍が使った、おおいをかぶせて鉄のくぎを打ちつけた船はなんでしょう？",
                en: "What was the ship used by the Joseon navy in the Imjin War, with a roof cover and iron spikes on top?",
                vi: "Con thuyền mà thủy quân Joseon dùng trong chiến tranh Imjin, có mái che và cắm đinh sắt ở trên, tên là gì?" },
    answers: { ko: ["거북선", "귀선"], zh: ["龟船", "龟甲船"], ja: ["亀甲船", "亀船", "きっこうせん", "コブクソン"],
               en: ["turtle ship", "turtle boat", "turtle ships", "geobukseon"], vi: ["thuyền rùa", "tàu rùa", "quy thuyền", "geobukseon"] },
    explanation: { ko: "거북선은 배 위에 덮개를 씌우고 쇠못을 꽂아 적이 올라타지 못하게 만든 배로, 조선 수군이 승리하는 데 큰 힘이 되었어요.",
                   zh: "龟船在船上盖了顶盖并插上铁钉，让敌人无法爬上来，为朝鲜水军的胜利出了大力。",
                   ja: "亀甲船は船の上におおいをかぶせて鉄のくぎを打ち、敵が乗りこめないようにした船で、朝鮮水軍の勝利に大きく役立ちました。",
                   en: "The turtle ship had a cover with iron spikes so enemies could not climb aboard. It helped the Joseon navy win.",
                   vi: "Thuyền rùa có mái che cắm đinh sắt để địch không leo lên được. Nó giúp thủy quân Joseon giành chiến thắng." }
  },
  {
    type: "subjective",
    question: { ko: "임진왜란 때 나라를 지키려고 백성들이 스스로 일어나 만든 군대를 무엇이라고 할까요?",
                zh: "壬辰倭乱时，百姓为了保卫国家而自己组织起来的军队叫什么？",
                ja: "壬辰倭乱のとき、国を守るために民が自分から立ち上がってつくった軍隊をなんと呼ぶでしょう？",
                en: "In the Imjin War, what was the army called that ordinary people formed on their own to defend the country?",
                vi: "Trong chiến tranh Imjin, đội quân do người dân tự đứng lên lập ra để bảo vệ đất nước gọi là gì?" },
    answers: { ko: ["의병", "의병군"], zh: ["义兵", "义军"], ja: ["義兵", "ぎへい", "ウィビョン"],
               en: ["righteous army", "righteous armies", "uibyeong", "volunteer army"],
               vi: ["nghĩa binh", "quân nghĩa binh", "nghĩa quân", "uibyeong"] },
    explanation: { ko: "의병은 나라가 위기에 빠졌을 때 백성들이 스스로 일어나 만든 군대로, 곳곳에서 일본군과 맞서 싸웠어요.",
                   zh: "义兵是国家危急时百姓自发组织的军队，他们在各地与日军作战。",
                   ja: "義兵は国があぶないときに民が自分から立ち上がってつくった軍隊で、あちこちで日本軍と戦いました。",
                   en: "The righteous armies were formed by ordinary people when the country was in danger. They fought the Japanese forces in many places.",
                   vi: "Nghĩa binh là đội quân do người dân tự lập ra khi đất nước gặp nguy, họ chiến đấu với quân Nhật ở khắp nơi." }
  }
];

// 5차시 · 조선 후기의 경제적 변화
const LESSON5_QUESTIONS = [
  {
    type: "choice",
    question: { ko: "두 차례 큰 전쟁이 끝난 뒤 백성들이 힘쓴 일로 알맞은 것은 무엇일까요?",
                zh: "两次大战争结束后，百姓们努力做的事是什么？",
                ja: "二度の大きな戦争が終わったあと、民が力を入れたことはなんでしょう？",
                en: "After the two big wars ended, what did the people work hard to do?",
                vi: "Sau khi hai cuộc chiến tranh lớn kết thúc, người dân đã cố gắng làm việc gì?" },
    options: { ko: ["거북선을 만들었다", "망가진 농토를 다시 일구었다", "훈민정음을 만들었다", "성균관을 세웠다"],
               zh: ["造了龟船", "重新开垦了荒废的农田", "创制了训民正音", "设立了成均馆"],
               ja: ["亀甲船をつくった", "あれた農地をもう一度たがやした", "訓民正音をつくった", "成均館を建てた"],
               en: ["They built turtle ships", "They farmed the ruined fields again", "They created Hunminjeongeum", "They built Seonggyungwan"],
               vi: ["Đóng thuyền rùa", "Khai khẩn lại ruộng đất bị tàn phá", "Tạo ra Huấn dân chính âm", "Xây Seonggyungwan"] },
    answer: 2,
    explanation: { ko: "두 차례 전쟁으로 농토가 크게 망가지자, 백성들은 농토를 다시 일구며 생활을 되살리려고 힘썼어요.",
                   zh: "两次战争使农田受到严重破坏，百姓们重新开垦农田，努力恢复生活。",
                   ja: "二度の戦争で農地が大きくあれたので、民は農地をもう一度たがやして、くらしを立て直そうと努力しました。",
                   en: "The two wars badly ruined the farmland, so the people farmed the fields again and worked to rebuild their lives.",
                   vi: "Hai cuộc chiến tranh làm ruộng đất bị tàn phá nặng nề, nên người dân khai khẩn lại ruộng đất và cố gắng khôi phục cuộc sống." }
  },
  {
    type: "choice",
    question: { ko: "조선 후기에 농사 방법이 바뀌면서 나타난 변화로 알맞은 것은 무엇일까요?",
                zh: "朝鲜后期农业方法改变后，出现的变化是什么？",
                ja: "朝鮮後期に農業のやり方が変わって、あらわれた変化はなんでしょう？",
                en: "When farming methods changed in late Joseon, what change happened?",
                vi: "Khi cách làm nông thay đổi vào cuối thời Joseon, đã có thay đổi nào?" },
    options: { ko: ["쌀 생산량이 크게 줄었다", "일손이 더 많이 필요해졌다", "한 논에서 벼와 보리를 이어서 기를 수 있었다", "논농사를 그만두고 밭농사만 지었다"],
               zh: ["大米产量大大减少了", "需要更多的人手了", "同一块田里可以接着种水稻和大麦", "不再种水田，只种旱田了"],
               ja: ["米のとれる量が大きくへった", "もっと多くの人手が必要になった", "同じ田んぼで稲と麦を続けて育てられるようになった", "田んぼの農業をやめて畑の農業だけをした"],
               en: ["Rice harvests became much smaller", "More workers were needed", "Farmers could grow rice and then barley in the same field", "People stopped growing rice and only farmed dry fields"],
               vi: ["Sản lượng lúa gạo giảm mạnh", "Cần nhiều nhân công hơn", "Có thể trồng lúa rồi trồng lúa mạch nối tiếp trên cùng một thửa ruộng", "Bỏ trồng lúa nước, chỉ làm ruộng khô"] },
    answer: 3,
    explanation: { ko: "새로운 농사 방법이 퍼지면서 일손이 줄고 쌀 생산량이 늘었어요. 또 벼를 거둔 뒤 보리를 심는 그루갈이(이모작)를 할 수 있었어요.",
                   zh: "新的农业方法推广后，需要的人手减少了，大米产量增加了。还可以在收完水稻后种大麦，一年种两季（二毛作）。",
                   ja: "新しい農業のやり方が広まって、人手がへり、米のとれる量がふえました。また、稲をかり取ったあとに麦を植える二毛作ができるようになりました。",
                   en: "As the new farming method spread, fewer workers were needed and more rice was grown. Farmers could also plant barley after the rice harvest (double cropping).",
                   vi: "Khi cách làm nông mới lan rộng, cần ít nhân công hơn và sản lượng lúa gạo tăng lên. Người ta còn có thể trồng lúa mạch sau khi gặt lúa (làm hai vụ)." }
  },
  {
    type: "choice",
    question: { ko: "조선 후기에 상업과 함께 발달한, 물건을 손으로 만드는 일은 무엇일까요?",
                zh: "朝鲜后期与商业一起发展起来的、用手制作物品的行业是什么？",
                ja: "朝鮮後期に商業といっしょに発達した、手で物をつくる仕事はなんでしょう？",
                en: "In late Joseon, what kind of work, making goods by hand, grew along with trade?",
                vi: "Vào cuối thời Joseon, nghề làm ra đồ vật bằng tay phát triển cùng với thương nghiệp là gì?" },
    options: { ko: ["어업", "목축업", "광업", "수공업"], zh: ["渔业", "畜牧业", "矿业", "手工业"], ja: ["漁業", "牧畜業", "鉱業", "手工業"],
               en: ["Fishing", "Raising livestock", "Mining", "Handicrafts"],
               vi: ["Ngư nghiệp", "Chăn nuôi", "Khai khoáng", "Thủ công nghiệp"] },
    answer: 4,
    explanation: { ko: "조선 후기에는 상업과 함께 물건을 손으로 만들어 파는 수공업도 발달했어요.",
                   zh: "朝鲜后期，除了商业，用手制作并出售物品的手工业也发展起来了。",
                   ja: "朝鮮後期には、商業とともに、手で物をつくって売る手工業も発達しました。",
                   en: "In late Joseon, handicrafts, making goods by hand to sell, grew along with trade.",
                   vi: "Vào cuối thời Joseon, cùng với thương nghiệp, thủ công nghiệp làm đồ vật bằng tay để bán cũng phát triển." }
  },
  {
    type: "choice",
    question: { ko: "여러 지역의 시장을 돌아다니며 물건을 팔던 상인을 무엇이라고 할까요?",
                zh: "走遍各地市场卖东西的商人叫什么？",
                ja: "いろいろな地域の市場を回って物を売った商人をなんと呼ぶでしょう？",
                en: "What were the merchants called who traveled from market to market selling goods?",
                vi: "Những thương nhân đi khắp các chợ ở nhiều vùng để bán hàng được gọi là gì?" },
    options: { ko: ["보부상", "시전 상인", "역관", "향리"], zh: ["褓负商", "市廛商人", "译官", "乡吏"], ja: ["褓負商", "市廛商人", "訳官", "郷吏"],
               en: ["Bobusang (peddlers)", "Sijeon merchants", "Yeokgwan (interpreters)", "Hyangni (local clerks)"],
               vi: ["Bobusang (người bán hàng rong)", "Thương nhân Sijeon", "Yeokgwan (thông dịch viên)", "Hyangni (lại viên địa phương)"] },
    answer: 1,
    explanation: { ko: "보부상은 봇짐이나 등짐을 지고 여러 지역의 시장을 돌아다니며 물건을 팔았어요.",
                   zh: "褓负商背着包袱或背架，走遍各地市场卖东西。",
                   ja: "褓負商はふろしき包みや背負い荷をかついで、いろいろな地域の市場を回って物を売りました。",
                   en: "Bobusang carried bundles or loads on their backs and traveled to markets in many places to sell goods.",
                   vi: "Bobusang mang tay nải hoặc gánh hàng trên lưng, đi khắp các chợ ở nhiều vùng để bán hàng." }
  },
  {
    type: "choice",
    question: { ko: "인삼, 담배, 고추처럼 시장에 내다 팔려고 기른 작물을 무엇이라고 할까요?",
                zh: "像人参、烟草、辣椒这样，为了拿到市场上卖而种的作物叫什么？",
                ja: "朝鮮人参、たばこ、とうがらしのように、市場で売るために育てた作物をなんと呼ぶでしょう？",
                en: "What are crops like ginseng, tobacco, and chili peppers, grown to sell at markets, called?",
                vi: "Những cây trồng như nhân sâm, thuốc lá, ớt được trồng để mang ra chợ bán gọi là gì?" },
    options: { ko: ["공물", "구황 작물", "상품 작물", "녹봉"], zh: ["贡物", "救荒作物", "商品作物", "俸禄"], ja: ["貢物", "救荒作物", "商品作物", "禄俸"],
               en: ["Tribute goods", "Famine-relief crops", "Cash crops", "Officials' salary"],
               vi: ["Cống vật", "Cây cứu đói", "Cây trồng hàng hóa", "Bổng lộc của quan"] },
    answer: 3,
    explanation: { ko: "조선 후기에는 인삼, 담배, 고추 같은 상품 작물을 길러 시장에 팔아 돈을 버는 농민이 늘었어요.",
                   zh: "朝鲜后期，种植人参、烟草、辣椒等商品作物，拿到市场上卖钱的农民增多了。",
                   ja: "朝鮮後期には、朝鮮人参、たばこ、とうがらしなどの商品作物を育てて市場で売り、お金をかせぐ農民がふえました。",
                   en: "In late Joseon, more farmers grew cash crops like ginseng, tobacco, and chili peppers and sold them at markets to earn money.",
                   vi: "Vào cuối thời Joseon, ngày càng nhiều nông dân trồng cây hàng hóa như nhân sâm, thuốc lá, ớt rồi mang ra chợ bán để kiếm tiền." }
  },
  {
    type: "short",
    question: { ko: "조선 후기에 지방 곳곳에서 정해진 날마다 열린 시장을 무엇이라고 할까요?",
                zh: "朝鲜后期在地方各处按固定日子开的市场叫什么？",
                ja: "朝鮮後期に地方のあちこちで決まった日ごとに開かれた市場をなんと呼ぶでしょう？",
                en: "What were the markets called that opened on set days in towns all over the provinces in late Joseon?",
                vi: "Những phiên chợ họp vào các ngày cố định ở khắp các địa phương cuối thời Joseon gọi là gì?" },
    answers: { ko: ["장시", "장터", "오일장", "5일장"], zh: ["场市", "集市", "五日集", "定期集市"],
               ja: ["場市", "定期市", "じょうし", "ていきいち", "チャンシ"],
               en: ["jangsi", "periodic market", "periodic markets", "five-day market", "market day"],
               vi: ["jangsi", "chợ phiên", "chợ định kỳ", "trường thị"] },
    explanation: { ko: "장시는 정해진 날에 열리는 시장으로, 조선 후기에 그 수가 크게 늘었어요.",
                   zh: "场市是在固定日子开的市场，朝鲜后期数量大大增加了。",
                   ja: "場市は決まった日に開かれる市場で、朝鮮後期にその数が大きくふえました。",
                   en: "Jangsi were markets held on set days. Their number grew a lot in late Joseon.",
                   vi: "Jangsi là chợ họp vào những ngày cố định. Vào cuối thời Joseon, số chợ này tăng lên rất nhiều." }
  },
  {
    type: "short",
    question: { ko: "조선 후기에 널리 쓰인 화폐(돈)의 이름은 무엇일까요?",
                zh: "朝鲜后期广泛使用的货币（钱）叫什么名字？",
                ja: "朝鮮後期に広く使われたお金（貨幣）の名前はなんでしょう？",
                en: "What was the name of the coin (money) widely used in late Joseon?",
                vi: "Đồng tiền được dùng rộng rãi cuối thời Joseon tên là gì?" },
    answers: { ko: ["상평통보"], zh: ["常平通宝"], ja: ["常平通宝", "じょうへいつうほう", "サンピョントンボ"],
               en: ["Sangpyeong Tongbo", "Sangpyeongtongbo"], vi: ["Sangpyeong Tongbo", "Thường Bình Thông Bảo"] },
    explanation: { ko: "상평통보는 조선 후기에 널리 쓰인 화폐로, 물건을 사고팔기가 더 편리해졌어요.",
                   zh: "常平通宝是朝鲜后期广泛使用的货币，让买卖东西变得更方便了。",
                   ja: "常平通宝は朝鮮後期に広く使われたお金で、物の売り買いがもっと便利になりました。",
                   en: "Sangpyeong Tongbo was the coin widely used in late Joseon. It made buying and selling easier.",
                   vi: "Sangpyeong Tongbo là đồng tiền được dùng rộng rãi cuối thời Joseon, giúp việc mua bán thuận tiện hơn." }
  },
  {
    type: "subjective",
    question: { ko: "모판에서 모를 키운 뒤 논에 옮겨 심는 농사 방법을 무엇이라고 할까요?",
                zh: "先在秧田里培育秧苗，再移到水田里种植的耕作方法叫什么？",
                ja: "苗代で苗を育ててから田んぼに植えかえる農業のやり方をなんと呼ぶでしょう？",
                en: "What is the farming method of growing rice seedlings in a seedbed and then moving them to the rice field called?",
                vi: "Cách làm nông ươm mạ trên ruộng mạ rồi đem cấy sang ruộng lúa gọi là gì?" },
    answers: { ko: ["모내기법", "모내기", "이앙법"], zh: ["插秧法", "移秧法", "插秧"],
               ja: ["田植え", "田植え法", "移秧法", "たうえ", "いおうほう"],
               en: ["rice transplanting", "transplanting", "transplanting method", "rice transplanting method", "monaegibeop", "monaegi", "iangbeop"],
               vi: ["cấy lúa", "cấy mạ", "phương pháp cấy", "phương pháp cấy lúa", "monaegibeop", "iangbeop"] },
    explanation: { ko: "모내기법이 널리 퍼지면서 일손이 줄고 쌀 생산량이 늘었어요. 벼와 보리를 그루갈이할 수도 있게 되었어요.",
                   zh: "插秧法推广开来后，需要的人手减少了，大米产量增加了，还可以轮流种植水稻和大麦。",
                   ja: "田植えのやり方が広まって、人手がへり、米のとれる量がふえました。稲と麦の二毛作もできるようになりました。",
                   en: "As rice transplanting spread, fewer workers were needed and more rice was grown. Farmers could also grow rice and barley in the same field each year.",
                   vi: "Khi phương pháp cấy lúa lan rộng, cần ít nhân công hơn và sản lượng lúa gạo tăng lên. Người ta còn có thể trồng nối tiếp lúa và lúa mạch." }
  }
];

// 6차시 · 조선 후기 달라진 사회 모습
const LESSON6_QUESTIONS = [
  {
    type: "choice",
    question: { ko: "박지원과 박제가가 나라를 부강하게 하려고 발달시키자고 주장한 것은 무엇일까요?",
                zh: "朴趾源和朴齐家为了让国家富强，主张发展的是什么？",
                ja: "朴趾源と朴斉家が国を豊かで強くするために発展させようと主張したものはなんでしょう？",
                en: "To make the country rich and strong, what did Bak Ji-won and Bak Je-ga say should be developed?",
                vi: "Để đất nước giàu mạnh, Bak Ji-won và Bak Je-ga chủ trương phát triển điều gì?" },
    options: { ko: ["상공업", "성리학", "불교", "과거 제도"], zh: ["工商业", "性理学", "佛教", "科举制度"], ja: ["商工業", "性理学", "仏教", "科挙制度"],
               en: ["Trade and industry", "Neo-Confucianism", "Buddhism", "The civil service exam"],
               vi: ["Thương nghiệp và thủ công nghiệp", "Tân Nho học", "Phật giáo", "Chế độ khoa cử"] },
    answer: 1,
    explanation: { ko: "박지원과 박제가는 상공업을 발달시키고 수레와 배를 이용해 나라를 부강하게 하자고 주장했어요.",
                   zh: "朴趾源和朴齐家主张发展工商业，利用车和船让国家富强起来。",
                   ja: "朴趾源と朴斉家は商工業を発展させ、車や船を使って国を豊かで強くしようと主張しました。",
                   en: "Bak Ji-won and Bak Je-ga said Joseon should develop trade and industry and use carts and ships to become rich and strong.",
                   vi: "Bak Ji-won và Bak Je-ga chủ trương phát triển thương nghiệp, thủ công nghiệp, dùng xe và thuyền để đất nước giàu mạnh." }
  },
  {
    type: "choice",
    question: { ko: "조선 후기에 동학을 처음 만든 사람은 누구일까요?", zh: "朝鲜后期最先创立东学的人是谁？",
                ja: "朝鮮後期に東学をはじめた人はだれでしょう？",
                en: "Who started Donghak in the late Joseon period?", vi: "Ai là người lập ra Đông học (Donghak) vào cuối thời Joseon?" },
    options: { ko: ["정약용", "최제우", "박지원", "박제가"], zh: ["丁若镛", "崔济愚", "朴趾源", "朴齐家"], ja: ["丁若鏞", "崔済愚", "朴趾源", "朴斉家"],
               en: ["Jeong Yak-yong", "Choe Je-u", "Bak Ji-won", "Bak Je-ga"], vi: ["Jeong Yak-yong", "Choe Je-u", "Bak Ji-won", "Bak Je-ga"] },
    answer: 2,
    explanation: { ko: "최제우는 동학을 만들어 사람은 모두 평등하다고 가르쳤어요.",
                   zh: "崔济愚创立了东学，教导人们人人都是平等的。",
                   ja: "崔済愚は東学をはじめ、人はみな平等だと教えました。",
                   en: "Choe Je-u started Donghak and taught that all people are equal.",
                   vi: "Choe Je-u lập ra Đông học và dạy rằng mọi người đều bình đẳng." }
  },
  {
    type: "choice",
    question: { ko: "조선 후기 신분별 사람 수의 변화로 알맞은 것은 무엇일까요?",
                zh: "关于朝鲜后期各身份人数的变化，正确的是哪一项？",
                ja: "朝鮮後期の身分ごとの人数の変化として正しいものはどれでしょう？",
                en: "Which shows how the number of people in each social class changed in late Joseon?",
                vi: "Câu nào đúng về sự thay đổi số người của các tầng lớp cuối thời Joseon?" },
    options: { ko: ["양반은 줄고 노비는 늘었어요.", "상민은 늘고 양반은 줄었어요.", "모든 신분의 수가 그대로였어요.", "양반은 늘고 상민과 노비는 줄었어요."],
               zh: ["两班减少，奴婢增加。", "常民增加，两班减少。", "所有身份的人数都没有变化。", "两班增加，常民和奴婢减少。"],
               ja: ["両班はへり、奴婢はふえました。", "常民はふえ、両班はへりました。", "すべての身分の人数が変わりませんでした。", "両班はふえ、常民と奴婢はへりました。"],
               en: ["Yangban went down and slaves went up.", "Commoners went up and yangban went down.", "The numbers of all classes stayed the same.", "Yangban went up, and commoners and slaves went down."],
               vi: ["Yangban giảm, nô tì tăng.", "Thường dân tăng, yangban giảm.", "Số người của mọi tầng lớp vẫn như cũ.", "Yangban tăng, thường dân và nô tì giảm."] },
    answer: 4,
    explanation: { ko: "조선 후기에는 돈으로 신분을 사거나 족보를 사서 양반이 되는 사람이 늘어, 양반 수는 늘고 상민과 노비 수는 줄었어요.",
                   zh: "朝鲜后期，用钱买身份或买族谱成为两班的人增多，所以两班人数增加，常民和奴婢人数减少。",
                   ja: "朝鮮後期には、お金で身分を買ったり族譜を買ったりして両班になる人がふえ、両班はふえて常民と奴婢はへりました。",
                   en: "In late Joseon, more people became yangban by buying a status or a family record, so yangban went up while commoners and slaves went down.",
                   vi: "Cuối thời Joseon, nhiều người dùng tiền mua thân phận hoặc mua gia phả để thành yangban, nên yangban tăng còn thường dân và nô tì giảm." }
  },
  {
    type: "choice",
    question: { ko: "수원 화성을 쌓는 데 큰 도움을 준 학자는 누구일까요?", zh: "对修建水原华城帮助很大的学者是谁？",
                ja: "水原華城を築くのに大きく役立った学者はだれでしょう？",
                en: "Which scholar greatly helped build Suwon Hwaseong Fortress?", vi: "Học giả nào đã giúp rất nhiều trong việc xây thành Suwon Hwaseong?" },
    options: { ko: ["박지원", "박제가", "정약용", "최제우"], zh: ["朴趾源", "朴齐家", "丁若镛", "崔济愚"], ja: ["朴趾源", "朴斉家", "丁若鏞", "崔済愚"],
               en: ["Bak Ji-won", "Bak Je-ga", "Jeong Yak-yong", "Choe Je-u"], vi: ["Bak Ji-won", "Bak Je-ga", "Jeong Yak-yong", "Choe Je-u"] },
    answer: 3,
    explanation: { ko: "정약용은 무거운 돌을 쉽게 들어 올리는 기구를 만들어 수원 화성을 쌓는 데 도움을 주었어요.",
                   zh: "丁若镛制作了能轻松举起重石的工具，帮助修建了水原华城。",
                   ja: "丁若鏞は重い石をかんたんに持ち上げる道具をつくり、水原華城を築くのに役立てました。",
                   en: "Jeong Yak-yong made a tool that lifted heavy stones easily, which helped build Suwon Hwaseong Fortress.",
                   vi: "Jeong Yak-yong làm ra dụng cụ nâng đá nặng dễ dàng, giúp xây thành Suwon Hwaseong." }
  },
  {
    type: "choice",
    question: { ko: "동학에서 가르친 생각을 나타낸 말은 무엇일까요?", zh: "表示东学教导的思想的话是哪一句？",
                ja: "東学が教えた考えを表したことばはどれでしょう？",
                en: "Which saying shows what Donghak taught?", vi: "Câu nào thể hiện tư tưởng mà Đông học dạy?" },
    options: { ko: ["사람이 곧 하늘이다", "임금이 곧 하늘이다", "양반이 곧 하늘이다", "신분은 하늘이 정한다"],
               zh: ["人就是天", "君王就是天", "两班就是天", "身份是上天决定的"],
               ja: ["人がすなわち天である", "王がすなわち天である", "両班がすなわち天である", "身分は天が決める"],
               en: ["People are heaven", "The king is heaven", "Yangban are heaven", "Heaven decides your social class"],
               vi: ["Con người chính là trời", "Nhà vua chính là trời", "Yangban chính là trời", "Thân phận do trời định"] },
    answer: 1,
    explanation: { ko: "동학은 '사람이 곧 하늘'이라고 하며, 사람은 누구나 평등하다고 가르쳤어요.",
                   zh: "东学说“人就是天”，教导人人都是平等的。",
                   ja: "東学は「人がすなわち天」だとして、人はだれでも平等だと教えました。",
                   en: "Donghak said \"people are heaven\" and taught that everyone is equal.",
                   vi: "Đông học nói \"con người chính là trời\" và dạy rằng ai cũng bình đẳng." }
  },
  {
    type: "short",
    question: { ko: "조선 후기에 전해져 모든 사람은 평등하다고 가르친 서양의 종교는 무엇일까요?",
                zh: "朝鲜后期传入、教导人人平等的西方宗教是什么？",
                ja: "朝鮮後期に伝わり、すべての人は平等だと教えた西洋の宗教はなんでしょう？",
                en: "What Western religion came to late Joseon and taught that all people are equal?",
                vi: "Tôn giáo phương Tây nào truyền vào cuối thời Joseon và dạy rằng mọi người đều bình đẳng?" },
    answers: { ko: ["천주교", "가톨릭", "서학"], zh: ["天主教"], ja: ["天主教", "てんしゅきょう", "カトリック"],
               en: ["Catholicism", "Catholic", "Catholic Church", "Cheonjugyo"], vi: ["Công giáo", "Thiên Chúa giáo", "Cheonjugyo"] },
    explanation: { ko: "천주교는 모든 사람은 평등하다는 생각을 전해 주어 많은 백성이 믿게 되었어요.",
                   zh: "天主教传播了人人平等的思想，很多百姓开始信仰它。",
                   ja: "天主教はすべての人は平等だという考えを伝え、多くの民が信じるようになりました。",
                   en: "Catholicism spread the idea that all people are equal, and many common people came to believe in it.",
                   vi: "Công giáo truyền bá tư tưởng mọi người đều bình đẳng, nên nhiều người dân đã tin theo." }
  },
  {
    type: "short",
    question: { ko: "수원 화성을 쌓을 때 무거운 돌을 들어 올리려고 쓴 기구는 무엇일까요?",
                zh: "修建水原华城时，用来举起重石的工具是什么？",
                ja: "水原華城を築くとき、重い石を持ち上げるために使った道具はなんでしょう？",
                en: "What machine was used to lift heavy stones when building Suwon Hwaseong Fortress?",
                vi: "Khi xây thành Suwon Hwaseong, người ta dùng dụng cụ gì để nâng đá nặng?" },
    answers: { ko: ["거중기"], zh: ["举重机", "起重机"], ja: ["挙重機", "きょじゅうき", "コジュンギ"],
               en: ["Geojunggi", "crane", "lifting machine"], vi: ["Geojunggi", "Cử trọng cơ", "cần cẩu", "máy nâng"] },
    explanation: { ko: "정약용이 만든 거중기 덕분에 무거운 돌을 쉽게 들어 올려 수원 화성을 빨리 쌓을 수 있었어요.",
                   zh: "多亏了丁若镛制作的举重机，人们能轻松举起重石，很快修好了水原华城。",
                   ja: "丁若鏞がつくった挙重機のおかげで、重い石をかんたんに持ち上げ、水原華城を早く築くことができました。",
                   en: "Thanks to the Geojunggi made by Jeong Yak-yong, heavy stones were lifted easily and Suwon Hwaseong was built quickly.",
                   vi: "Nhờ Geojunggi do Jeong Yak-yong làm ra, đá nặng được nâng dễ dàng và thành Suwon Hwaseong được xây nhanh." }
  },
  {
    type: "subjective",
    question: { ko: "조선 후기에 등장한, 백성의 생활에 실제로 도움이 되는 학문을 무엇이라고 할까요?",
                zh: "朝鲜后期出现的、对百姓生活有实际帮助的学问叫什么？",
                ja: "朝鮮後期にあらわれた、民のくらしに実際に役立つ学問をなんと呼ぶでしょう？",
                en: "What was the learning that appeared in late Joseon to really help people's daily lives?",
                vi: "Môn học xuất hiện cuối thời Joseon, thực sự giúp ích cho cuộc sống của người dân, gọi là gì?" },
    answers: { ko: ["실학"], zh: ["实学"], ja: ["実学", "じつがく"],
               en: ["Silhak", "practical learning", "practical studies"], vi: ["Thực học", "Silhak"] },
    explanation: { ko: "실학은 백성의 생활에 실제로 도움이 되는 학문으로, 정약용, 박지원, 박제가 같은 학자들이 연구했어요.",
                   zh: "实学是对百姓生活有实际帮助的学问，丁若镛、朴趾源、朴齐家等学者研究了它。",
                   ja: "実学は民のくらしに実際に役立つ学問で、丁若鏞、朴趾源、朴斉家などの学者が研究しました。",
                   en: "Silhak was learning that really helped people's lives. Scholars like Jeong Yak-yong, Bak Ji-won, and Bak Je-ga studied it.",
                   vi: "Thực học là môn học thực sự giúp ích cho cuộc sống người dân. Các học giả như Jeong Yak-yong, Bak Ji-won, Bak Je-ga đã nghiên cứu nó." }
  }
];

// 7차시 · 서민 문화에 나타난 사람들의 생활 모습
const LESSON7_QUESTIONS = [
  {
    type: "choice",
    question: { ko: "조선 후기에 서민 문화가 발달한 까닭으로 알맞은 것은?", zh: "朝鲜后期平民文化发展起来的原因是什么？",
                ja: "朝鮮後期に庶民の文化が発達した理由として正しいものはどれでしょう？",
                en: "Why did common people's culture grow in late Joseon?", vi: "Vì sao văn hóa của thường dân phát triển vào cuối thời Joseon?" },
    options: { ko: ["성리학이 처음 들어와서", "농업과 상업이 발달해 살림이 나아져서", "신분 제도가 모두 없어져서", "과거 시험이 없어져서"],
               zh: ["性理学刚刚传入", "农业和商业发展，生活变好了", "身份制度全部消失了", "科举考试被取消了"],
               ja: ["性理学が初めて伝わったから", "農業と商業が発達してくらしがよくなったから", "身分制度がすべてなくなったから", "科挙の試験がなくなったから"],
               en: ["Neo-Confucianism had just arrived", "Farming and trade grew, so life got better", "The social class system disappeared completely", "The state exams were stopped"],
               vi: ["Tân Nho học vừa mới du nhập", "Nông nghiệp và thương nghiệp phát triển nên đời sống khá hơn", "Chế độ thân phận bị xóa bỏ hoàn toàn", "Kỳ thi khoa cử bị bãi bỏ"] },
    answer: 2,
    explanation: { ko: "조선 후기에는 농업과 상업이 발달해 살림이 나아지면서 서민들도 문화를 즐길 수 있게 되었어요.",
                   zh: "朝鲜后期农业和商业发展，生活变好了，平民也能享受文化了。",
                   ja: "朝鮮後期には農業と商業が発達してくらしがよくなり、庶民も文化を楽しめるようになりました。",
                   en: "In late Joseon, farming and trade grew and life got better, so common people could also enjoy culture.",
                   vi: "Cuối thời Joseon, nông nghiệp và thương nghiệp phát triển, đời sống khá hơn nên thường dân cũng có thể thưởng thức văn hóa." }
  },
  {
    type: "choice",
    question: { ko: "까치와 호랑이처럼 서민의 바람을 담아 그린 그림은 무엇일까요?", zh: "像《喜鹊与老虎》这样，画出平民愿望的画是什么？",
                ja: "「カササギと虎」のように、庶民の願いをこめてかいた絵はなんでしょう？",
                en: "What kind of painting, like \"Magpie and Tiger,\" showed the wishes of common people?",
                vi: "Loại tranh nào, như tranh \"Chim ác là và hổ\", thể hiện mong ước của thường dân?" },
    options: { ko: ["산수화", "초상화", "진경산수화", "민화"], zh: ["山水画", "肖像画", "真景山水画", "民画"], ja: ["山水画", "肖像画", "真景山水画", "民画"],
               en: ["Landscape painting", "Portrait", "True-view landscape painting", "Folk painting (minhwa)"],
               vi: ["Tranh sơn thủy", "Tranh chân dung", "Tranh sơn thủy chân cảnh", "Tranh dân gian (minhwa)"] },
    answer: 4,
    explanation: { ko: "민화는 서민들이 집을 꾸미려고 그린 그림으로, 오래 살고 복을 받고 싶은 바람을 담았어요.",
                   zh: "民画是平民为了装饰家里而画的画，表达了希望长寿、得到福气的愿望。",
                   ja: "民画は庶民が家をかざるためにかいた絵で、長生きして幸せになりたいという願いがこめられています。",
                   en: "Folk paintings were made by common people to decorate their homes. They showed wishes for a long and lucky life.",
                   vi: "Tranh dân gian là tranh thường dân vẽ để trang trí nhà, thể hiện mong ước sống lâu và được hưởng phúc." }
  },
  {
    type: "choice",
    question: { ko: "『씨름』, 『서당』을 그려 서민의 생활을 생생하게 나타낸 화가는?",
                zh: "画了《摔跤》《书堂》，生动地表现平民生活的画家是谁？",
                ja: "『シルム（すもう）』『書堂』をかいて、庶民のくらしを生き生きと表した画家はだれでしょう？",
                en: "Which painter made \"Ssireum (Wrestling)\" and \"Seodang (Village School)\" and showed common people's lives vividly?",
                vi: "Họa sĩ nào đã vẽ \"Ssireum (Đấu vật)\" và \"Seodang (Trường làng)\", thể hiện sinh động đời sống thường dân?" },
    options: { ko: ["김홍도", "신윤복", "정선", "안견"], zh: ["金弘道", "申润福", "郑敾", "安坚"], ja: ["金弘道", "申潤福", "鄭敾", "安堅"],
               en: ["Kim Hong-do", "Sin Yun-bok", "Jeong Seon", "An Gyeon"], vi: ["Kim Hong-do", "Sin Yun-bok", "Jeong Seon", "An Gyeon"] },
    answer: 1,
    explanation: { ko: "김홍도는 『씨름』, 『서당』 등을 그려 서민들의 생활 모습을 재미있고 생생하게 나타냈어요.",
                   zh: "金弘道画了《摔跤》《书堂》等画，有趣又生动地表现了平民的生活。",
                   ja: "金弘道は『シルム（すもう）』『書堂』などをかいて、庶民のくらしをおもしろく生き生きと表しました。",
                   en: "Kim Hong-do painted \"Ssireum\" and \"Seodang\" and showed common people's daily lives in a fun and lively way.",
                   vi: "Kim Hong-do vẽ \"Ssireum\", \"Seodang\"... thể hiện đời sống thường dân một cách thú vị và sinh động." }
  },
  {
    type: "choice",
    question: { ko: "조선 후기 서민들이 즐겨 읽은 소설은 무엇일까요?", zh: "朝鲜后期平民喜欢读的小说是哪一本？",
                ja: "朝鮮後期に庶民が好んで読んだ小説はどれでしょう？",
                en: "Which novel did common people love to read in late Joseon?", vi: "Cuốn tiểu thuyết nào được thường dân cuối thời Joseon yêu thích?" },
    options: { ko: ["『경국대전』", "『농사직설』", "『춘향전』", "『동의보감』"],
               zh: ["《经国大典》", "《农事直说》", "《春香传》", "《东医宝鉴》"],
               ja: ["『経国大典』", "『農事直説』", "『春香伝』", "『東医宝鑑』"],
               en: ["Gyeongguk daejeon (law book)", "Nongsa jikseol (farming book)", "Chunhyangjeon (The Tale of Chunhyang)", "Donguibogam (medical book)"],
               vi: ["Gyeongguk daejeon (sách luật)", "Nongsa jikseol (sách nông nghiệp)", "Chunhyangjeon (Truyện Xuân Hương)", "Donguibogam (sách y học)"] },
    answer: 3,
    explanation: { ko: "『춘향전』은 한글로 쓴 소설로, 『홍길동전』과 함께 서민들에게 널리 읽혔어요.",
                   zh: "《春香传》是用韩文写的小说，和《洪吉童传》一起在平民中广为流传。",
                   ja: "『春香伝』はハングルで書かれた小説で、『洪吉童伝』とともに庶民に広く読まれました。",
                   en: "Chunhyangjeon was written in Hangeul. Like Hong Gildong jeon, it was widely read by common people.",
                   vi: "Chunhyangjeon là tiểu thuyết viết bằng chữ Hangeul, cùng với Truyện Hong Gil-dong được thường dân đọc rộng rãi." }
  },
  {
    type: "choice",
    question: { ko: "『홍길동전』에서 비판한 사회 모습으로 알맞은 것은?", zh: "《洪吉童传》批评的社会现象是什么？",
                ja: "『洪吉童伝』が批判した社会のようすとして正しいものはどれでしょう？",
                en: "What problem in society did Hong Gildong jeon criticize?", vi: "Truyện Hong Gil-dong phê phán điều gì trong xã hội?" },
    options: { ko: ["서자를 차별하는 신분 제도", "다른 나라의 침입", "새 도읍을 정한 일", "한글을 만든 일"],
               zh: ["歧视庶子的身份制度", "外国的入侵", "确定新都城的事", "创制韩文的事"],
               ja: ["庶子を差別する身分制度", "ほかの国の侵入", "新しい都を決めたこと", "ハングルをつくったこと"],
               en: ["A class system that treated sons of concubines unfairly", "Attacks from other countries", "Choosing a new capital", "The making of Hangeul"],
               vi: ["Chế độ thân phận phân biệt con thứ (con vợ lẽ)", "Sự xâm lược của nước khác", "Việc chọn kinh đô mới", "Việc tạo ra chữ Hangeul"] },
    answer: 1,
    explanation: { ko: "『홍길동전』은 서자로 태어나 차별받던 홍길동의 이야기로, 신분 차별을 비판했어요.",
                   zh: "《洪吉童传》讲的是生为庶子而受到歧视的洪吉童的故事，批评了身份歧视。",
                   ja: "『洪吉童伝』は庶子として生まれて差別された洪吉童の話で、身分による差別を批判しました。",
                   en: "Hong Gildong jeon tells of Hong Gil-dong, who was treated unfairly because his mother was a concubine. It criticized class discrimination.",
                   vi: "Truyện Hong Gil-dong kể về Hong Gil-dong, con vợ lẽ bị phân biệt đối xử, qua đó phê phán sự phân biệt thân phận." }
  },
  {
    type: "short",
    question: { ko: "소리꾼이 북 장단에 맞춰 이야기를 노래로 들려주는 것은?", zh: "歌手跟着鼓的节拍，用歌唱来讲故事的艺术叫什么？",
                ja: "うたい手が太鼓のリズムに合わせて、物語を歌で聞かせる芸能はなんでしょう？",
                en: "What is it called when a singer tells a story in song to the beat of a drum?",
                vi: "Nghệ thuật người hát kể chuyện bằng tiếng hát theo nhịp trống gọi là gì?" },
    answers: { ko: ["판소리"], zh: ["盘索里", "板索里", "潘索里"], ja: ["パンソリ", "ぱんそり"],
               en: ["pansori"], vi: ["pansori", "pan-so-ri"] },
    explanation: { ko: "판소리는 소리꾼이 고수의 북 장단에 맞춰 노래와 말, 몸짓으로 이야기를 들려주는 것이에요.",
                   zh: "盘索里是歌手跟着鼓手的鼓点，用歌唱、说白和动作来讲故事的艺术。",
                   ja: "パンソリは、うたい手が太鼓をたたく人のリズムに合わせて、歌と語りと身ぶりで物語を聞かせる芸能です。",
                   en: "In pansori, a singer tells a story with song, speech, and gestures to the beat of a drummer.",
                   vi: "Pansori là nghệ thuật người hát kể chuyện bằng lời hát, lời nói và điệu bộ theo nhịp trống của người đánh trống." }
  },
  {
    type: "short",
    question: { ko: "탈을 쓰고 춤추며 양반을 풍자하던 놀이는 무엇일까요?", zh: "戴着面具跳舞、讽刺两班的表演是什么？",
                ja: "仮面をつけておどり、両班を風刺した芸能はなんでしょう？",
                en: "What was the performance where people wore masks, danced, and made fun of the yangban?",
                vi: "Trò diễn đeo mặt nạ, nhảy múa và châm biếm tầng lớp yangban gọi là gì?" },
    answers: { ko: ["탈놀이", "탈춤", "가면극"], zh: ["假面剧", "假面舞", "面具舞", "面具戏"],
               ja: ["仮面劇", "仮面舞", "仮面踊り", "タルチュム", "タルノリ", "かめんげき"],
               en: ["mask dance", "mask play", "mask dance drama", "talnori", "talchum"],
               vi: ["múa mặt nạ", "kịch mặt nạ", "talnori", "talchum"] },
    explanation: { ko: "탈놀이는 탈을 쓰고 춤추며 양반의 잘못을 재미있게 꼬집어 서민들의 답답한 마음을 풀어 주었어요.",
                   zh: "假面剧戴着面具跳舞，风趣地指出两班的错误，让平民心里感到痛快。",
                   ja: "仮面劇は仮面をつけておどり、両班の悪いところをおもしろくからかって、庶民の気持ちをすっきりさせました。",
                   en: "In mask dances, people wore masks and poked fun at the yangban's faults, which made common people feel better.",
                   vi: "Múa mặt nạ là đeo mặt nạ nhảy múa, châm biếm cái sai của yangban một cách vui nhộn, giúp thường dân vơi nỗi bực bội." }
  },
  {
    type: "subjective",
    question: { ko: "사람들이 일하고 놀며 살아가는 생활 모습을 그대로 그린 그림을 무엇이라고 할까요?",
                zh: "把人们工作、游玩、生活的样子如实画出来的画叫什么？",
                ja: "人々が働いたり遊んだりしてくらすようすを、そのままかいた絵をなんと呼ぶでしょう？",
                en: "What do we call paintings that show people's everyday lives, such as working and playing, just as they were?",
                vi: "Tranh vẽ lại đúng cảnh sinh hoạt hằng ngày của mọi người như làm việc, vui chơi gọi là gì?" },
    answers: { ko: ["풍속화"], zh: ["风俗画"], ja: ["風俗画", "ふうぞくが", "フウゾクガ"],
               en: ["genre painting", "genre paintings", "pungsokhwa", "painting of daily life", "paintings of daily life"],
               vi: ["tranh phong tục", "phong tục họa", "tranh sinh hoạt", "pungsokhwa"] },
    explanation: { ko: "풍속화는 사람들의 생활 모습을 그린 그림이에요. 김홍도와 신윤복이 대표적인 화가예요.",
                   zh: "风俗画是描绘人们生活样子的画。金弘道和申润福是代表画家。",
                   ja: "風俗画は人々のくらしのようすをかいた絵です。金弘道と申潤福が代表的な画家です。",
                   en: "Genre paintings show people's everyday lives. Kim Hong-do and Sin Yun-bok are the best-known painters.",
                   vi: "Tranh phong tục là tranh vẽ cảnh sinh hoạt của con người. Kim Hong-do và Sin Yun-bok là những họa sĩ tiêu biểu." }
  }
];

// 8차시 · 개항 이후 달라진 사회와 생활 모습
const LESSON8_QUESTIONS = [
  {
    type: "choice",
    question: { ko: "흥선 대원군이 통상 수교를 거부하는 뜻을 알리려고 전국에 세운 것은?",
                zh: "兴宣大院君为了表明拒绝通商建交的决心，在全国各地立起的是什么？",
                ja: "興宣大院君が通商と国交を拒む考えを知らせるため、全国に建てたものはなんでしょう？",
                en: "What did Heungseon Daewongun set up all over the country to show he refused trade and relations with Western countries?",
                vi: "Heungseon Daewongun đã dựng gì khắp cả nước để cho biết ông từ chối buôn bán và quan hệ với phương Tây?" },
    options: { ko: ["독립문", "성균관", "척화비", "숭례문"], zh: ["独立门", "成均馆", "斥和碑", "崇礼门"], ja: ["独立門", "成均館", "斥和碑", "崇礼門"],
               en: ["Dongnimmun", "Seonggyungwan", "Cheokhwabi", "Sungnyemun"], vi: ["Dongnimmun", "Seonggyungwan", "Cheokhwabi", "Sungnyemun"] },
    answer: 3,
    explanation: { ko: "흥선 대원군은 서양과 통상 수교를 하지 않겠다는 뜻을 알리려고 전국 곳곳에 척화비를 세웠어요.",
                   zh: "兴宣大院君为了表明不与西方通商建交的决心，在全国各地立起了斥和碑。",
                   ja: "興宣大院君は西洋と通商・国交を結ばないという考えを知らせるため、全国各地に斥和碑を建てました。",
                   en: "Heungseon Daewongun set up Cheokhwabi stones all over the country to show he would not trade or make relations with the West.",
                   vi: "Heungseon Daewongun đã dựng bia Cheokhwabi khắp nơi để cho biết sẽ không buôn bán và quan hệ với phương Tây." }
  },
  {
    type: "choice",
    question: { ko: "조선이 일본과 맺어 처음으로 문호를 개방하게 된 조약은 무엇일까요?",
                zh: "朝鲜与日本签订、从此第一次开放门户的条约是什么？",
                ja: "朝鮮が日本と結び、はじめて国を開くことになった条約はなんでしょう？",
                en: "Which treaty with Japan first made Joseon open its doors to other countries?",
                vi: "Hiệp ước nào ký với Nhật Bản đã khiến Joseon lần đầu mở cửa đất nước?" },
    options: { ko: ["강화도 조약", "을사늑약", "한일 병합 조약", "조미 수호 통상 조약"],
               zh: ["江华岛条约", "乙巳勒约", "韩日合并条约", "朝美修好通商条约"],
               ja: ["江華島条約", "乙巳条約", "韓国併合条約", "朝米修好通商条約"],
               en: ["Treaty of Ganghwa", "Eulsa Treaty", "Japan-Korea Annexation Treaty", "Korea-US Treaty of Amity and Commerce"],
               vi: ["Hiệp ước Ganghwa", "Hiệp ước Eulsa", "Hiệp ước sáp nhập Hàn - Nhật", "Hiệp ước Triều - Mỹ"] },
    answer: 1,
    explanation: { ko: "조선은 일본과 강화도 조약을 맺고 항구를 열어 다른 나라와 교류하게 되었어요.",
                   zh: "朝鲜与日本签订江华岛条约，开放港口，开始与其他国家交流。",
                   ja: "朝鮮は日本と江華島条約を結んで港を開き、ほかの国と交流するようになりました。",
                   en: "Joseon signed the Treaty of Ganghwa with Japan, opened its ports, and began to deal with other countries.",
                   vi: "Joseon ký Hiệp ước Ganghwa với Nhật Bản, mở cảng và bắt đầu giao lưu với các nước khác." }
  },
  {
    type: "choice",
    question: { ko: "개항 이후 근대식 우편 업무를 맡아보던 기관은 어디일까요?",
                zh: "开港以后，负责近代邮政业务的机构是哪里？",
                ja: "開港のあと、近代的な郵便の仕事を受け持った機関はどこでしょう？",
                en: "After the ports opened, which office handled the modern postal service?",
                vi: "Sau khi mở cảng, cơ quan nào phụ trách công việc bưu chính hiện đại?" },
    options: { ko: ["전환국", "육영 공원", "배재 학당", "우정총국"], zh: ["典圜局", "育英公院", "培材学堂", "邮政总局"],
               ja: ["典圜局", "育英公院", "培材学堂", "郵征総局"],
               en: ["Jeonhwanguk", "Yugyeong Gongwon", "Paichai Hakdang", "Ujeongchongguk"],
               vi: ["Jeonhwanguk", "Yugyeong Gongwon", "Paichai Hakdang", "Ujeongchongguk"] },
    answer: 4,
    explanation: { ko: "우정총국은 근대식 우편 업무를 맡아보던 기관이에요. 우편 제도가 생겨 편지를 주고받기 편리해졌어요.",
                   zh: "邮政总局是负责近代邮政业务的机构。有了邮政制度，寄信收信变得方便了。",
                   ja: "郵征総局は近代的な郵便の仕事を受け持った機関です。郵便の制度ができて、手紙のやりとりが便利になりました。",
                   en: "Ujeongchongguk handled the modern postal service. With the new postal system, sending and getting letters became easier.",
                   vi: "Ujeongchongguk là cơ quan phụ trách bưu chính hiện đại. Nhờ có chế độ bưu chính, việc gửi và nhận thư trở nên thuận tiện." }
  },
  {
    type: "choice",
    question: { ko: "개항 이후 세워진 우리나라 최초의 서양식 병원은 어디일까요?",
                zh: "开港以后建立的韩国第一家西式医院是哪里？",
                ja: "開港のあとに建てられた、韓国で最初の西洋式の病院はどこでしょう？",
                en: "What was the first Western-style hospital in Korea, built after the ports opened?",
                vi: "Bệnh viện kiểu phương Tây đầu tiên của Hàn Quốc, xây sau khi mở cảng, là gì?" },
    options: { ko: ["배재 학당", "광혜원", "육영 공원", "전환국"], zh: ["培材学堂", "广惠院", "育英公院", "典圜局"],
               ja: ["培材学堂", "広恵院", "育英公院", "典圜局"],
               en: ["Paichai Hakdang", "Gwanghyewon", "Yugyeong Gongwon", "Jeonhwanguk"],
               vi: ["Paichai Hakdang", "Gwanghyewon", "Yugyeong Gongwon", "Jeonhwanguk"] },
    answer: 2,
    explanation: { ko: "광혜원은 서양 의술로 환자를 치료한 우리나라 최초의 근대식 병원이에요. 뒤에 제중원으로 이름을 바꿨어요.",
                   zh: "广惠院是用西方医术治疗病人的韩国第一家近代医院，后来改名为济众院。",
                   ja: "広恵院は西洋の医術で患者を治した韓国で最初の近代的な病院です。のちに済衆院と名前を変えました。",
                   en: "Gwanghyewon was Korea's first modern hospital, treating patients with Western medicine. It was later renamed Jejungwon.",
                   vi: "Gwanghyewon là bệnh viện hiện đại đầu tiên của Hàn Quốc, chữa bệnh bằng y học phương Tây. Sau đó đổi tên là Jejungwon." }
  },
  {
    type: "choice",
    question: { ko: "개항 이후 들어온 근대 문물이 아닌 것은 무엇일까요?",
                zh: "下面哪一项不是开港以后传入的近代文物？",
                ja: "開港のあとに入ってきた近代の文物ではないものはどれでしょう？",
                en: "Which one is NOT a modern invention that came in after the ports opened?",
                vi: "Thứ nào KHÔNG phải là văn minh hiện đại du nhập sau khi mở cảng?" },
    options: { ko: ["전신", "측우기", "전등", "기차"], zh: ["电报", "测雨器", "电灯", "火车"], ja: ["電信", "測雨器", "電灯", "汽車"],
               en: ["telegraph", "rain gauge (cheugugi)", "electric light", "train"],
               vi: ["điện báo", "dụng cụ đo mưa (cheugugi)", "đèn điện", "tàu hỏa"] },
    answer: 2,
    explanation: { ko: "측우기는 조선 세종 때 만든, 비가 내린 양을 재는 기구예요. 전신, 전등, 기차는 개항 이후 들어온 근대 문물이에요.",
                   zh: "测雨器是朝鲜世宗时期制作的测量降雨量的器具。电报、电灯、火车是开港以后传入的近代文物。",
                   ja: "測雨器は朝鮮の世宗のころに作られた、雨の量をはかる道具です。電信・電灯・汽車は開港のあとに入ってきた近代の文物です。",
                   en: "The rain gauge was made in King Sejong's time to measure rainfall. The telegraph, electric light, and train came in after the ports opened.",
                   vi: "Dụng cụ đo mưa được làm từ thời vua Sejong để đo lượng mưa. Điện báo, đèn điện và tàu hỏa du nhập sau khi mở cảng." }
  },
  {
    type: "short",
    question: { ko: "개항 이후 들어와 멀리 있는 사람과 목소리로 이야기할 수 있게 한 것은?",
                zh: "开港以后传入、让人能和远方的人用声音交谈的是什么？",
                ja: "開港のあとに入ってきて、遠くの人と声で話せるようにしたものはなんでしょう？",
                en: "What came in after the ports opened and let people talk by voice with someone far away?",
                vi: "Thứ gì du nhập sau khi mở cảng, giúp người ta nói chuyện bằng giọng nói với người ở xa?" },
    answers: { ko: ["전화", "전화기"], zh: ["电话", "电话机"], ja: ["電話", "でんわ", "デンワ", "電話機"],
               en: ["telephone", "phone", "jeonhwa"], vi: ["điện thoại", "máy điện thoại", "jeonhwa"] },
    explanation: { ko: "전화가 들어오면서 멀리 있는 사람과도 목소리로 소식을 주고받을 수 있게 되었어요.",
                   zh: "电话传入后，人们可以用声音和远方的人互通消息了。",
                   ja: "電話が入ってきて、遠くの人とも声で知らせをやりとりできるようになりました。",
                   en: "When the telephone came in, people could share news by voice even with people far away.",
                   vi: "Khi điện thoại du nhập, người ta có thể trao đổi tin tức bằng giọng nói với cả người ở xa." }
  },
  {
    type: "short",
    question: { ko: "개항 이후 서울 거리에서 전기의 힘으로 선로 위를 달린 교통수단은?",
                zh: "开港以后，在首尔街道上靠电力沿着轨道行驶的交通工具是什么？",
                ja: "開港のあと、ソウルの通りで電気の力で線路の上を走った乗り物はなんでしょう？",
                en: "After the ports opened, what vehicle ran on tracks through the streets of Seoul using electricity?",
                vi: "Sau khi mở cảng, phương tiện nào chạy trên đường ray trong phố Seoul bằng sức điện?" },
    answers: { ko: ["전차"], zh: ["电车", "有轨电车"], ja: ["電車", "路面電車", "でんしゃ", "デンシャ"],
               en: ["streetcar", "tram", "trolley", "electric streetcar", "jeoncha"], vi: ["xe điện", "tàu điện", "jeoncha"] },
    explanation: { ko: "전차는 전기의 힘으로 선로 위를 달리던 교통수단으로, 사람들이 먼 거리를 편리하게 오갈 수 있게 되었어요.",
                   zh: "电车是靠电力沿着轨道行驶的交通工具，人们可以方便地往来远处了。",
                   ja: "電車は電気の力で線路の上を走った乗り物で、人々は遠いところへも便利に行き来できるようになりました。",
                   en: "The streetcar ran on tracks using electricity, so people could travel long distances more easily.",
                   vi: "Xe điện chạy trên đường ray bằng sức điện, giúp mọi người đi lại xa một cách thuận tiện." }
  },
  {
    type: "subjective",
    question: { ko: "개항 이후 새로운 소식을 여러 사람에게 빠르게 알리려고 펴낸 근대 매체는 무엇일까요?",
                zh: "开港以后，为了把新消息迅速告诉许多人而发行的近代媒体是什么？",
                ja: "開港のあと、新しい知らせを多くの人に早く伝えるために発行された近代のメディアはなんでしょう？",
                en: "After the ports opened, what modern media was published to quickly tell many people the latest news?",
                vi: "Sau khi mở cảng, phương tiện hiện đại nào được phát hành để nhanh chóng báo tin mới cho nhiều người?" },
    answers: { ko: ["신문", "근대 신문", "신문지"], zh: ["报纸", "近代报纸", "报刊"], ja: ["新聞", "近代新聞", "しんぶん", "シンブン"],
               en: ["newspaper", "newspapers", "modern newspaper", "sinmun"], vi: ["báo", "tờ báo", "báo chí", "báo in", "sinmun"] },
    explanation: { ko: "『한성순보』는 우리나라 최초의 근대 신문이고, 『독립신문』은 최초의 한글 신문이에요. 신문으로 많은 사람이 새로운 소식을 알게 되었어요.",
                   zh: "《汉城旬报》是韩国第一份近代报纸，《独立新闻》是第一份韩文报纸。通过报纸，很多人知道了新消息。",
                   ja: "『漢城旬報』は韓国で最初の近代新聞で、『独立新聞』は最初のハングルの新聞です。新聞によって多くの人が新しい知らせを知りました。",
                   en: "Hanseong Sunbo was Korea's first modern newspaper, and Dongnip Sinmun (The Independent) was the first newspaper in Hangeul. Through newspapers, many people learned the latest news.",
                   vi: "Hanseong Sunbo là tờ báo hiện đại đầu tiên của Hàn Quốc, còn Dongnip Sinmun là tờ báo chữ Hangeul đầu tiên. Nhờ báo, nhiều người biết được tin mới." }
  }
];

// 차시 목록
const LESSONS = [
  { id: 1, unit: 1, pages: "76~81", questions: LESSON1_QUESTIONS, title: {
      ko: "유교를 바탕으로 건국한 조선",
      zh: "以儒教立国的朝鲜",
      ja: "儒教をもとに建国した朝鮮",
      en: "Joseon, a Kingdom Founded on Confucianism",
      vi: "Joseon – vương triều lập quốc dựa trên Nho giáo" } },
  { id: 2, unit: 1, pages: "82~86", questions: LESSON2_QUESTIONS, title: {
      ko: "유교 질서에 따른 조선 사회",
      zh: "遵循儒教秩序的朝鲜社会",
      ja: "儒教の秩序にもとづく朝鮮社会",
      en: "Joseon Society and the Confucian Order",
      vi: "Xã hội Joseon theo trật tự Nho giáo" } },
  { id: 3, unit: 1, pages: "87~89", questions: LESSON3_QUESTIONS, title: {
      ko: "조선의 발전(세종 때 과학 기술과 훈민정음)",
      zh: "朝鲜的发展（世宗时期的科学技术与训民正音）",
      ja: "朝鮮の発展（世宗の時代の科学技術と訓民正音）",
      en: "Joseon's Progress (Science and Hunminjeongeum under King Sejong)",
      vi: "Sự phát triển của Joseon (khoa học kỹ thuật và Huấn dân chính âm thời vua Sejong)" } },
  { id: 4, unit: 1, pages: "90~92", questions: LESSON4_QUESTIONS, title: {
      ko: "조선과 주변 나라들의 관계",
      zh: "朝鲜与周边国家的关系",
      ja: "朝鮮とまわりの国々との関係",
      en: "Joseon and Its Neighbors",
      vi: "Quan hệ giữa Joseon và các nước láng giềng" } },
  { id: 5, unit: 2, pages: "95~97", questions: LESSON5_QUESTIONS, title: {
      ko: "조선 후기의 경제적 변화",
      zh: "朝鲜后期的经济变化",
      ja: "朝鮮後期の経済の変化",
      en: "Economic Changes in Late Joseon",
      vi: "Những thay đổi kinh tế cuối thời Joseon" } },
  { id: 6, unit: 2, pages: "98~99", questions: LESSON6_QUESTIONS, title: {
      ko: "조선 후기 달라진 사회 모습",
      zh: "朝鲜后期社会面貌的变化",
      ja: "朝鮮後期の変わった社会のようす",
      en: "A Changing Society in Late Joseon",
      vi: "Xã hội thay đổi cuối thời Joseon" } },
  { id: 7, unit: 2, pages: "100~103", questions: LESSON7_QUESTIONS, title: {
      ko: "서민 문화에 나타난 사람들의 생활 모습",
      zh: "平民文化中的百姓生活",
      ja: "庶民文化にあらわれた人々のくらし",
      en: "Everyday Life Seen in Common People's Culture",
      vi: "Đời sống người dân qua văn hóa bình dân" } },
  { id: 8, unit: 2, pages: "104~107", questions: LESSON8_QUESTIONS, title: {
      ko: "개항 이후 달라진 사회와 생활 모습",
      zh: "开港以后社会与生活的变化",
      ja: "開港後に変わった社会とくらし",
      en: "Society and Life after the Opening of Ports",
      vi: "Xã hội và đời sống sau khi mở cửa cảng" } }
];

/* ---------------------------------------------------------
   역사 인물 인터뷰 쓰는 법
   · greeting: 인사말   · qna: 질문 버튼(q)과 인물의 답(a) 3개
   · quiz: 확인 퀴즈 — 객관식 type: "choice" (answer: 정답 보기 번호 1~4)
                       OX     type: "ox"     (answer: true 면 O, false 면 X)
   --------------------------------------------------------- */
// 1. 이성계 인터뷰
const PERSON1_INTERVIEW = {
  // 대표 이미지: 인터뷰를 열면 맨 먼저 보여요
  cover: { image: "images/cover_1_gyeongbokgung.svg",
    caption: { ko: "경복궁 — 이성계가 한양에 지은 조선의 궁궐", zh: "景福宫——李成桂在汉阳建造的朝鲜王宫", ja: "景福宮 — 李成桂が漢陽に建てた朝鮮の王宮",
               en: "Gyeongbokgung — the royal palace Yi Seong-gye built in Hanyang", vi: "Cung Gyeongbok — cung điện Yi Seong-gye xây ở Hanyang" } },
  // 굵게 보여 줄 낱말(키워드)
  keywords: { ko: ["신진 사대부", "고려", "1392년", "조선", "한양", "경복궁", "유교", "위화도 회군", "위화도", "요동", "한강", "서울"] },  greeting: {
    ko: "어서 오세요! 나는 조선을 세운 첫 번째 왕 이성계예요. 무엇이 궁금한가요?",
    zh: "欢迎！我是建立朝鲜的第一位国王李成桂。你想知道什么呢？",
    ja: "ようこそ！わたしは朝鮮を建てた最初の王、李成桂です。何が知りたいですか？",
    en: "Welcome! I'm Yi Seong-gye, the first king, who founded Joseon. What would you like to know?",
    vi: "Chào mừng các em! Tôi là Yi Seong-gye, vị vua đầu tiên lập ra Joseon. Các em muốn biết điều gì?"
  },
  qna: [
    {
      media: { image: "images/cover_1_gyeongbokgung.svg", caption: { ko: "경복궁 — 조선의 으뜸 궁궐", zh: "景福宫——朝鲜的正宫", ja: "景福宮 — 朝鮮の正宮", en: "Gyeongbokgung, Joseon's main palace", vi: "Cung Gyeongbok — cung điện chính của Joseon" } },
      q: { ko: "어떤 일을 하셨나요?", zh: "您做了哪些事？", ja: "どんなことをしたのですか？",
           en: "What did you do?", vi: "Ông đã làm những việc gì?" },
      a: {
        ko: "나는 신진 사대부와 힘을 합쳐 고려를 무너뜨리고 1392년에 조선을 세웠어요. 도읍을 한양으로 옮기고 경복궁을 지었어요. 그리고 유교를 나라의 기본 정신으로 삼아 나라를 다스리게 했어요.",
        zh: "我和新进士大夫联手推翻了高丽，在1392年建立了朝鲜。我把都城迁到汉阳，还建造了景福宫。我还把儒教作为国家的根本精神来治理国家。",
        ja: "わたしは新進士大夫と力を合わせて高麗をたおし、1392年に朝鮮を建てました。都を漢陽にうつし、景福宮を建てました。そして儒教を国の基本の精神として国を治めるようにしました。",
        en: "I joined forces with the new scholar-officials, overthrew Goryeo, and founded Joseon in 1392. I moved the capital to Hanyang and built Gyeongbokgung Palace. I also made Confucianism the basic spirit for ruling the country.",
        vi: "Tôi cùng các sĩ đại phu mới lật đổ Goryeo và lập ra Joseon vào năm 1392. Tôi dời kinh đô đến Hanyang và xây cung Gyeongbokgung. Tôi cũng lấy Nho giáo làm tinh thần cơ bản để cai trị đất nước."
      }
    },
    {
      media: { image: "images/qa_1_2_wihwado.svg", caption: { ko: "위화도 회군 — 압록강의 섬 위화도에서 군대를 돌림", zh: "威化岛回军——在鸭绿江上的威化岛调转军队", ja: "威化島回軍 — 鴨緑江の島・威化島から軍を引き返す", en: "The retreat from Wihwado, an island in the Amnok River", vi: "Quay quân ở Wihwado — hòn đảo trên sông Amnok" } },
      q: { ko: "그때 어떤 어려움이 있었나요?", zh: "那时遇到了什么困难？", ja: "そのころ、どんな苦労がありましたか？",
           en: "What problems were there back then?", vi: "Hồi đó có những khó khăn gì?" },
      a: {
        ko: "고려 말에는 나라 안팎이 어지러워 백성들의 생활이 매우 힘들었어요. 나는 요동 땅을 치러 가라는 명령을 받았지만, 위화도에서 군대를 돌려 돌아왔어요. 이 일을 '위화도 회군'이라고 해요. 그 뒤 나는 신진 사대부와 함께 나라를 새롭게 바꾸기 시작했어요.",
        zh: "高丽末期，国家内外一片混乱，百姓的生活非常艰难。我曾接到去攻打辽东的命令，但我在威化岛把军队调头带了回来。这件事叫做「威化岛回军」。之后，我和新进士大夫一起开始让国家焕然一新。",
        ja: "高麗の終わりごろは国の内も外も乱れていて、民のくらしはとても苦しかったです。わたしは遼東をせめに行くように命じられましたが、威化島で軍隊を引き返して帰ってきました。これを「威化島回軍」といいます。そのあと、わたしは新進士大夫といっしょに国を新しく変えはじめました。",
        en: "At the end of Goryeo, there was trouble inside and outside the country, and people's lives were very hard. I was ordered to attack the Liaodong area, but at Wihwa Island I turned my army around and came back. This is called the 'Wihwado Retreat.' After that, I began to change the country together with the new scholar-officials.",
        vi: "Cuối thời Goryeo, trong và ngoài nước đều rối ren, cuộc sống của người dân rất khổ cực. Tôi nhận lệnh đi đánh vùng Liêu Đông, nhưng tôi đã quay quân trở về ở đảo Wihwado. Việc này gọi là 'quay quân ở Wihwado'. Sau đó, tôi cùng các sĩ đại phu mới bắt đầu đổi mới đất nước."
      }
    },
    {
      media: { image: "images/qa_1_3_hanyang.svg", caption: { ko: "한양 — 산으로 둘러싸이고 한강이 흐르는 도읍", zh: "汉阳——群山环绕、汉江流过的都城", ja: "漢陽 — 山に囲まれ漢江が流れる都", en: "Hanyang, a capital ringed by mountains beside the Han River", vi: "Hanyang — kinh đô có núi bao quanh và sông Hán chảy qua" } },
      q: { ko: "백성에게 어떤 도움이 되었나요?", zh: "这对百姓有什么帮助？", ja: "民にどんな役に立ちましたか？",
           en: "How did it help the people?", vi: "Việc đó giúp ích gì cho người dân?" },
      a: {
        ko: "한양은 나라의 한가운데에 있고 한강이 흘러 사람과 물건이 오가기 편리했어요. 또 나는 백성을 나라의 근본으로 여기는 유교의 가르침에 따라 나라를 다스리려고 했어요. 한양은 오늘날의 서울이 되어 지금도 우리나라의 중심이에요.",
        zh: "汉阳位于国家中部，有汉江流过，人和货物来往都很方便。我还想按照把百姓看作国家根本的儒教教导来治理国家。汉阳就是今天的首尔，现在仍然是韩国的中心。",
        ja: "漢陽は国の真ん中にあり、漢江が流れていて、人や物が行き来するのに便利でした。また、わたしは民を国のもとと考える儒教の教えにしたがって国を治めようとしました。漢陽は今のソウルになり、今でも韓国の中心です。",
        en: "Hanyang was in the middle of the country, and the Han River made it easy for people and goods to travel. I also tried to rule by Confucian teachings, which say the people are the foundation of the country. Hanyang became today's Seoul, and it is still the center of Korea.",
        vi: "Hanyang nằm ở giữa đất nước, có sông Hán chảy qua nên người và hàng hóa đi lại thuận tiện. Tôi cũng muốn cai trị theo lời dạy của Nho giáo, coi người dân là gốc của đất nước. Hanyang trở thành Seoul ngày nay và đến bây giờ vẫn là trung tâm của Hàn Quốc."
      }
    }
  ],
  quiz: [
    {
      type: "choice",
      question: { ko: "이성계가 군대를 돌려 돌아온 곳은 어디일까요?", zh: "李成桂在哪里把军队调头带了回来？",
                  ja: "李成桂が軍隊を引き返したのはどこでしょう？",
                  en: "Where did Yi Seong-gye turn his army around and come back?",
                  vi: "Yi Seong-gye đã quay quân trở về ở đâu?" },
      options: { ko: ["강화도", "위화도", "제주도", "울릉도"], zh: ["江华岛", "威化岛", "济州岛", "郁陵岛"],
                 ja: ["江華島", "威化島", "済州島", "鬱陵島"],
                 en: ["Ganghwa Island", "Wihwa Island", "Jeju Island", "Ulleung Island"],
                 vi: ["Đảo Ganghwado", "Đảo Wihwado", "Đảo Jejudo", "Đảo Ulleungdo"] },
      answer: 2,
      explanation: { ko: "이성계는 요동을 치러 가다가 위화도에서 군대를 돌려 돌아왔어요. 이것을 위화도 회군이라고 해요.",
                     zh: "李成桂在去攻打辽东的路上，在威化岛把军队调头带了回来。这叫做威化岛回军。",
                     ja: "李成桂は遼東をせめに行くと中、威化島で軍隊を引き返しました。これを威化島回軍といいます。",
                     en: "On the way to attack Liaodong, Yi Seong-gye turned his army around at Wihwa Island. This is called the Wihwado Retreat.",
                     vi: "Trên đường đi đánh Liêu Đông, Yi Seong-gye đã quay quân trở về ở đảo Wihwado. Việc này gọi là quay quân ở Wihwado." }
    },
    {
      type: "ox",
      question: { ko: "이성계는 불교를 나라의 기본 정신으로 삼았어요.", zh: "李成桂把佛教作为国家的根本精神。",
                  ja: "李成桂は仏教を国の基本の精神としました。",
                  en: "Yi Seong-gye made Buddhism the basic spirit of the country.",
                  vi: "Yi Seong-gye lấy Phật giáo làm tinh thần cơ bản của đất nước." },
      answer: false,
      explanation: { ko: "이성계는 불교가 아니라 유교를 나라의 기본 정신으로 삼았어요.",
                     zh: "李成桂作为国家根本精神的不是佛教，而是儒教。",
                     ja: "李成桂が国の基本の精神としたのは仏教ではなく、儒教です。",
                     en: "Yi Seong-gye made Confucianism, not Buddhism, the basic spirit of the country.",
                     vi: "Yi Seong-gye lấy Nho giáo, chứ không phải Phật giáo, làm tinh thần cơ bản của đất nước." }
    }
  ]
};

// 2. 세종대왕 인터뷰
const PERSON2_INTERVIEW = {
  cover: { image: "images/cover_2_hunminjeongeum.svg",
    caption: { ko: "『훈민정음』 — 세종이 만든 우리 글자를 알리는 책", zh: "《训民正音》——介绍世宗创制的文字的书", ja: "『訓民正音』 — 世宗がつくった文字を知らせる本",
               en: "Hunminjeongeum — the book that introduced the letters King Sejong created", vi: "Huấn dân chính âm — cuốn sách giới thiệu chữ do vua Sejong tạo ra" } },
  keywords: { ko: ["집현전", "훈민정음", "『훈민정음』 해례본", "해례본", "측우기", "앙부일구", "자격루", "『농사직설』", "한자", "장영실", "한글"] },  greeting: {
    ko: "반가워요! 나는 훈민정음을 만든 조선의 왕 세종이에요. 무엇이든 물어보세요.",
    zh: "很高兴见到你！我是创制训民正音的朝鲜国王世宗。有什么想问的尽管问吧。",
    ja: "こんにちは！わたしは訓民正音をつくった朝鮮の王、世宗です。何でも聞いてくださいね。",
    en: "Nice to meet you! I'm King Sejong of Joseon, who created Hunminjeongeum. Ask me anything.",
    vi: "Rất vui được gặp các em! Tôi là vua Sejong của Joseon, người tạo ra Huấn dân chính âm. Các em cứ hỏi nhé."
  },
  qna: [
    {
      media: { image: "images/cover_2_hunminjeongeum.svg", caption: { ko: "『훈민정음』 — 백성을 가르치는 바른 소리", zh: "《训民正音》——教百姓的正确的音", ja: "『訓民正音』 — 民に教える正しい音", en: "Hunminjeongeum: the correct sounds for teaching the people", vi: "Huấn dân chính âm — âm đúng để dạy dân" } },
      q: { ko: "어떤 일을 하셨나요?", zh: "您做了哪些事？", ja: "どんなことをしたのですか？",
           en: "What did you do?", vi: "Ngài đã làm những việc gì?" },
      a: {
        ko: "나는 집현전에 뛰어난 학자들을 모아 학문을 연구하게 했어요. 그리고 백성을 위해 우리 글자인 훈민정음을 만들었어요. 측우기, 앙부일구, 자격루 같은 과학 기구를 만들게 하고, 우리 땅에 맞는 농사법을 담은 『농사직설』도 펴냈어요.",
        zh: "我在集贤殿召集优秀的学者研究学问。我还为百姓创制了我们的文字——训民正音。我让人制作了测雨器、仰釜日晷、自击漏等科学器具，还编写了记载适合我国土地的种田方法的《农事直说》。",
        ja: "わたしは集賢殿にすぐれた学者を集めて学問を研究させました。そして民のために、自分たちの文字である訓民正音をつくりました。測雨器や仰釜日晷、自撃漏などの科学の道具をつくらせ、自分たちの土地に合った農業のやり方をまとめた『農事直説』も出しました。",
        en: "I gathered talented scholars at Jiphyeonjeon to study. I also created our own writing system, Hunminjeongeum, for the people. I had scientific tools made, like Cheugugi, Angbuilgu, and Jagyeongnu, and I published Nongsa jikseol, a book of farming methods that suited our land.",
        vi: "Tôi tập hợp các học giả giỏi ở Jiphyeonjeon để nghiên cứu học vấn. Tôi cũng tạo ra chữ viết của chúng ta là Huấn dân chính âm cho người dân. Tôi cho làm các dụng cụ khoa học như Cheugugi, Angbuilgu, Jagyeongnu, và cho in sách Nongsa jikseol ghi cách làm nông hợp với đất đai của mình."
      }
    },
    {
      media: { image: "images/qa_2_2_hanja.svg", caption: { ko: "한자로만 쓰인 글 — 글을 모르는 백성에게는 너무 어려웠어요", zh: "只用汉字写的文字——对不识字的百姓来说太难了", ja: "漢字だけの文 — 文字を知らない民にはむずかしすぎました", en: "Writing only in Chinese characters was too hard for ordinary people", vi: "Văn bản toàn chữ Hán — quá khó với người dân không biết chữ" } },
      q: { ko: "그때 어떤 어려움이 있었나요?", zh: "那时遇到了什么困难？", ja: "そのころ、どんな苦労がありましたか？",
           en: "What problems were there back then?", vi: "Hồi đó có những khó khăn gì?" },
      a: {
        ko: "그때는 우리말을 적을 우리 글자가 없어서 어려운 한자를 써야 했어요. 그래서 많은 백성이 글을 몰라 하고 싶은 말이 있어도 글로 쓰지 못했어요. 나는 이것을 안타깝게 여겨 누구나 쉽게 배울 수 있는 훈민정음을 만들었어요. 그리고 글자를 만든 까닭과 쓰는 법을 자세히 풀이한 책, 『훈민정음』 해례본도 펴냈어요. 아래 그림의 손잡이를 밀어서 해례본 서문의 한자와 그 한글 음을 비교해 보세요.",
        zh: "那时没有能写下我们语言的自己的文字，只能用难学的汉字。所以很多百姓不识字，有想说的话也写不出来。我为此感到很难过，就创制了谁都能轻松学会的训民正音。我还出版了详细解释造字原因和用法的书——《训民正音》解例本。请拖动下面图片的把手，比较解例本序文的汉字和它的韩文读音。",
        ja: "そのころは自分たちの言葉を書きあらわす文字がなく、むずかしい漢字を使わなければなりませんでした。そのため多くの民は文字を知らず、言いたいことがあっても書くことができませんでした。わたしはそれをかわいそうに思い、だれでもかんたんに学べる訓民正音をつくりました。そして文字をつくったわけと使い方をくわしく説明した本、『訓民正音』解例本も出しました。下の絵のつまみを動かして、解例本の序文の漢字とそのハングルの読みをくらべてみてください。",
        en: "Back then, we had no letters of our own to write our language, so we had to use difficult Chinese characters. Many people could not read or write, so they could not write down what they wanted to say. I felt sorry for them, so I created Hunminjeongeum, which anyone could learn easily. I also published a book that explains why and how the letters were made: the Hunminjeongeum Haeryebon. Drag the handle on the picture below to compare the Chinese characters of its preface with their Korean sounds.",
        vi: "Hồi đó chưa có chữ viết riêng để ghi tiếng nói của mình, nên phải dùng chữ Hán rất khó. Vì vậy nhiều người dân không biết chữ, có điều muốn nói cũng không viết ra được. Tôi thấy thương họ nên đã tạo ra Huấn dân chính âm mà ai cũng có thể học dễ dàng. Tôi còn cho in cuốn sách giải thích kĩ lí do tạo chữ và cách dùng, gọi là Huấn dân chính âm Giải lệ bản. Hãy kéo tay cầm trên hình bên dưới để so sánh chữ Hán trong lời tựa với cách đọc bằng chữ Hàn."
      },
      // ▼ 답이 끝나면 아래에 '해례본 ↔ 한글 음' 비교 그림이 나타나요 (before: 왼쪽, after: 오른쪽)
      compare: {
        before: "images/haerye_before.svg",
        after: "images/haerye_after.svg",
        beforeLabel: { ko: "해례본", zh: "解例本", ja: "解例本", en: "Haeryebon", vi: "Giải lệ bản" },
        afterLabel: { ko: "한글음", zh: "韩文读音", ja: "ハングル読み", en: "Korean sounds", vi: "Âm Hangul" },
        handleLabel: { ko: "해례본과 한글의 음", zh: "解例本与韩文读音", ja: "解例本とハングルの読み", en: "Haeryebon and its Korean sounds", vi: "Giải lệ bản và âm Hangul" }
      }
    },
    {
      media: { image: "images/qa_2_3_science.svg", caption: { ko: "측우기(왼쪽)와 앙부일구(오른쪽)", zh: "测雨器（左）和仰釜日晷（右）", ja: "測雨器（左）と仰釜日晷（右）", en: "The rain gauge (left) and the sundial Angbuilgu (right)", vi: "Máy đo mưa (trái) và đồng hồ mặt trời Angbuilgu (phải)" } },
      q: { ko: "백성에게 어떤 도움이 되었나요?", zh: "这对百姓有什么帮助？", ja: "民にどんな役に立ちましたか？",
           en: "How did it help the people?", vi: "Việc đó giúp ích gì cho người dân?" },
      a: {
        ko: "측우기로 비의 양을 재고, 앙부일구와 자격루로 정확한 시각을 알 수 있어서 농사에 큰 도움이 되었어요. 나는 신분이 낮았던 장영실의 재주를 알아보고 과학 기구를 만드는 일을 맡겼어요. 훈민정음은 오늘날의 한글이 되어 지금도 여러분이 쓰고 있어요.",
        zh: "用测雨器测量雨量，用仰釜日晷和自击漏知道准确的时间，对种地帮助很大。我发现了身份低微的蒋英实的才能，让他负责制作科学器具。训民正音成了今天的韩文，现在大家还在使用。",
        ja: "測雨器で雨の量をはかり、仰釜日晷と自撃漏で正確な時刻がわかるようになって、農業にとても役立ちました。わたしは身分が低かった蒋英実の才能を見ぬいて、科学の道具をつくる仕事をまかせました。訓民正音は今のハングルになり、今でもみなさんが使っています。",
        en: "People could measure rain with Cheugugi and know the exact time with Angbuilgu and Jagyeongnu, which helped farming a lot. I saw the talent of Jang Yeong-sil, who came from a low class, and gave him the job of making scientific tools. Hunminjeongeum became today's Hangeul, and you still use it now.",
        vi: "Nhờ Cheugugi đo lượng mưa, Angbuilgu và Jagyeongnu cho biết giờ chính xác, việc làm nông được giúp đỡ rất nhiều. Tôi nhận ra tài năng của Jang Yeong-sil, người xuất thân thấp kém, và giao cho ông việc làm dụng cụ khoa học. Huấn dân chính âm trở thành chữ Hangeul ngày nay, và các em vẫn đang dùng."
      }
    }
  ],
  quiz: [
    {
      type: "choice",
      question: { ko: "세종이 뛰어난 학자들을 모아 학문을 연구하게 한 곳은 어디일까요?", zh: "世宗召集优秀学者研究学问的地方是哪里？",
                  ja: "世宗がすぐれた学者を集めて学問を研究させたところはどこでしょう？",
                  en: "Where did King Sejong gather talented scholars to study?",
                  vi: "Vua Sejong tập hợp các học giả giỏi để nghiên cứu học vấn ở đâu?" },
      options: { ko: ["성균관", "향교", "집현전", "서당"], zh: ["成均馆", "乡校", "集贤殿", "书堂"],
                 ja: ["成均館", "郷校", "集賢殿", "書堂"],
                 en: ["Seonggyungwan", "Hyanggyo", "Jiphyeonjeon", "Seodang"],
                 vi: ["Seonggyungwan", "Hyanggyo", "Jiphyeonjeon", "Seodang"] },
      answer: 3,
      explanation: { ko: "세종은 집현전에 뛰어난 학자들을 모아 학문을 연구하게 했어요.",
                     zh: "世宗在集贤殿召集优秀的学者研究学问。",
                     ja: "世宗は集賢殿にすぐれた学者を集めて学問を研究させました。",
                     en: "King Sejong gathered talented scholars at Jiphyeonjeon to study.",
                     vi: "Vua Sejong tập hợp các học giả giỏi ở Jiphyeonjeon để nghiên cứu học vấn." }
    },
    {
      type: "ox",
      question: { ko: "세종은 백성이 글을 쉽게 배우도록 훈민정음을 만들었어요.", zh: "世宗为了让百姓轻松学会文字，创制了训民正音。",
                  ja: "世宗は民がかんたんに文字を学べるように訓民正音をつくりました。",
                  en: "King Sejong created Hunminjeongeum so that people could learn to read and write easily.",
                  vi: "Vua Sejong tạo ra Huấn dân chính âm để người dân dễ dàng học chữ." },
      answer: true,
      explanation: { ko: "어려운 한자를 모르는 백성을 위해 세종은 누구나 쉽게 배울 수 있는 훈민정음을 만들었어요.",
                     zh: "为了不懂难学的汉字的百姓，世宗创制了谁都能轻松学会的训民正音。",
                     ja: "むずかしい漢字を知らない民のために、世宗はだれでもかんたんに学べる訓民正音をつくりました。",
                     en: "For people who could not read difficult Chinese characters, King Sejong created Hunminjeongeum, which anyone could learn easily.",
                     vi: "Vì người dân không biết chữ Hán khó, vua Sejong đã tạo ra Huấn dân chính âm mà ai cũng có thể học dễ dàng." }
    }
  ]
};

// 3. 이순신 인터뷰
const PERSON3_INTERVIEW = {
  cover: { image: "images/cover_3_geobukseon.svg",
    caption: { ko: "거북선 — 이순신이 임진왜란 때 이끈 배", zh: "龟船——李舜臣在壬辰倭乱时率领的战船", ja: "亀甲船 — 李舜臣が壬辰倭乱で率いた船",
               en: "Turtle ship — the warship Yi Sun-sin led in the Imjin War", vi: "Thuyền rùa — chiến thuyền Yi Sun-sin chỉ huy trong chiến tranh Imjin" } },
  keywords: { ko: ["임진왜란", "거북선", "조선 수군", "수군", "한산도 대첩", "학이 날개를 펼친 모양", "일본군", "전라도"] },  greeting: { ko: "반가워요! 나는 임진왜란 때 조선 수군을 이끈 장군 이순신이에요. 무엇이 궁금한가요?",
              zh: "你好！我是壬辰倭乱时率领朝鲜水军的将军李舜臣。你想知道什么呢？",
              ja: "こんにちは！わたしは壬辰倭乱のとき朝鮮の水軍をひきいた将軍、李舜臣です。何が知りたいですか？",
              en: "Nice to meet you! I'm Yi Sun-sin, the admiral who led the Joseon navy in the Imjin War. What would you like to know?",
              vi: "Rất vui được gặp em! Tôi là Yi Sun-sin, vị tướng chỉ huy thủy quân Joseon trong chiến tranh Imjin. Em muốn hỏi điều gì?" },
  qna: [
    { media: { image: "images/cover_3_geobukseon.svg", caption: { ko: "거북선 — 등에 뾰족한 쇠못을 꽂은 배", zh: "龟船——背上插着尖铁钉的船", ja: "亀甲船 — 背中にとがった鉄のくぎを付けた船", en: "The turtle ship, with sharp iron spikes on its back", vi: "Thuyền rùa — trên lưng gắn đinh sắt nhọn" } },
      q: { ko: "어떤 일을 하셨나요?", zh: "您做了哪些事？", ja: "どんなことをしましたか？",
           en: "What did you do?", vi: "Ông đã làm những việc gì?" },
      a: { ko: "나는 전쟁이 일어나기 전부터 거북선을 만들고 군사들을 훈련시키며 미리 전쟁을 대비했어요. 임진왜란이 일어나자 조선 수군을 이끌고 바다에서 여러 번 일본군을 물리쳤어요. 특히 한산도 대첩에서는 학이 날개를 펼친 모양으로 적의 배를 에워싸 크게 이겼어요.",
           zh: "战争爆发之前，我就造好了龟船，训练士兵，提前做好了准备。壬辰倭乱爆发后，我率领朝鲜水军在海上多次打败了日军。特别是在闲山岛大捷中，我们用像鹤展开翅膀一样的阵形包围敌船，取得了大胜。",
           ja: "わたしは戦争が起こる前から亀甲船をつくり、兵士を訓練して、前もって戦いにそなえました。壬辰倭乱が起こると、朝鮮の水軍をひきいて海で何度も日本軍を打ち負かしました。とくに閑山島大捷では、鶴がつばさを広げた形で敵の船をかこみ、大勝利しました。",
           en: "Even before the war started, I built turtle ships and trained my soldiers to get ready. When the Imjin War began, I led the Joseon navy and beat the Japanese forces at sea many times. At the Battle of Hansando, we surrounded the enemy ships in the shape of a crane spreading its wings and won a great victory.",
           vi: "Ngay từ trước khi chiến tranh xảy ra, tôi đã đóng thuyền rùa và luyện tập cho binh lính để chuẩn bị sẵn. Khi chiến tranh Imjin nổ ra, tôi chỉ huy thủy quân Joseon và nhiều lần đánh bại quân Nhật trên biển. Nhất là ở trận Hansando, chúng tôi dàn thuyền theo hình con hạc dang cánh để bao vây thuyền địch và đã thắng lớn." } },
    { media: { image: "images/qa_3_2_invasion.svg", caption: { ko: "임진왜란 — 바다를 건너 몰려온 일본의 배들", zh: "壬辰倭乱——渡海而来的日本船只", ja: "壬辰倭乱 — 海をわたって押し寄せた日本の船", en: "The Imjin War: Japanese ships crossing the sea", vi: "Chiến tranh Imjin — tàu Nhật vượt biển kéo đến" } },
      q: { ko: "그때 어떤 어려움이 있었나요?", zh: "那时遇到了什么困难？", ja: "そのころ、どんな苦労がありましたか？",
           en: "What was hard back then?", vi: "Khi đó ông gặp những khó khăn gì?" },
      a: { ko: "일본군이 갑자기 많은 군사를 이끌고 쳐들어와서, 땅에서는 조선군이 계속 밀리고 임금님도 피란을 떠나야 했어요. 우리 수군도 배와 군사가 넉넉하지 않았어요. 그래도 나는 바다의 물길을 잘 살피고 군사들과 힘을 모아 끝까지 바다를 지켰어요.",
           zh: "日军突然带着很多士兵打了过来，朝鲜军队在陆地上节节败退，连国王也不得不去避难。我们水军的船和士兵也不多。但是我仔细观察海上的水路，和士兵们齐心协力，一直守住了大海。",
           ja: "日本軍がとつぜん大勢の兵士で攻めこんできて、陸では朝鮮軍がおされつづけ、王さまもひなんしなければなりませんでした。わたしたち水軍も、船や兵士が十分ではありませんでした。それでもわたしは海の流れをよく調べ、兵士たちと力を合わせて最後まで海を守りました。",
           en: "The Japanese army suddenly invaded with many soldiers. On land, the Joseon army kept losing, and even the king had to flee. Our navy did not have many ships or soldiers either. But I studied the sea routes carefully, worked together with my soldiers, and protected the sea to the end.",
           vi: "Quân Nhật bất ngờ kéo rất nhiều binh lính đánh vào. Trên đất liền, quân Joseon liên tục bị đẩy lùi, ngay cả nhà vua cũng phải đi lánh nạn. Thủy quân của chúng tôi cũng không có nhiều thuyền và binh lính. Nhưng tôi quan sát kỹ đường đi trên biển, cùng binh lính đồng lòng và bảo vệ vùng biển đến cùng." } },
    { media: { image: "images/qa_3_3_hakikjin.svg", caption: { ko: "학익진 — 학이 날개를 펼친 모양으로 적을 에워쌈", zh: "鹤翼阵——像鹤展开翅膀一样包围敌人", ja: "鶴翼の陣 — 鶴が翼を広げた形で敵を囲む", en: "The crane-wing formation surrounding the enemy", vi: "Thế trận cánh hạc — bao vây địch như hạc dang cánh" } },
      q: { ko: "백성에게 어떤 도움이 되었나요?", zh: "这对百姓有什么帮助？", ja: "民にとってどんな助けになりましたか？",
           en: "How did that help the people?", vi: "Việc đó giúp gì cho người dân?" },
      a: { ko: "우리 수군이 바다를 지켜서 일본군이 배로 군사와 식량을 마음대로 옮기지 못했어요. 그 덕분에 곡식이 많이 나는 전라도 지역을 지킬 수 있었어요. 나는 언제나 백성과 나라를 지키는 것을 가장 먼저 생각했어요.",
           zh: "因为我们水军守住了大海，日军没办法随意用船运送士兵和粮食。多亏这样，盛产粮食的全罗道地区才得以保住。我始终把守护百姓和国家放在第一位。",
           ja: "わたしたち水軍が海を守ったので、日本軍は船で兵士や食料を思いどおりに運べませんでした。そのおかげで、お米がたくさんとれる全羅道の地域を守ることができました。わたしはいつも、民と国を守ることをいちばんに考えていました。",
           en: "Because our navy guarded the sea, the Japanese could not freely move soldiers and food by ship. Thanks to that, we could protect the Jeolla region, where lots of grain was grown. I always put protecting the people and the country first.",
           vi: "Vì thủy quân chúng tôi giữ được vùng biển, quân Nhật không thể tùy ý dùng thuyền chở binh lính và lương thực. Nhờ vậy, vùng Jeolla, nơi trồng được nhiều lúa gạo, đã được bảo vệ. Tôi luôn đặt việc bảo vệ người dân và đất nước lên hàng đầu." } }
  ],
  quiz: [
    { type: "choice",
      question: { ko: "이순신이 전쟁이 일어나기 전에 미리 만들어 둔 배는 무엇일까요?",
                  zh: "李舜臣在战争爆发之前提前造好的船是什么？",
                  ja: "李舜臣が戦争が起こる前に前もってつくっておいた船はどれでしょう？",
                  en: "Which ship did Yi Sun-sin build before the war started?",
                  vi: "Con thuyền mà Yi Sun-sin đã đóng sẵn trước khi chiến tranh xảy ra là gì?" },
      options: { ko: ["뗏목", "거북선", "증기선", "유람선"],
                 zh: ["木筏", "龟船", "蒸汽船", "游船"],
                 ja: ["いかだ", "亀甲船", "蒸気船", "遊覧船"],
                 en: ["A raft", "The turtle ship", "A steamship", "A tour boat"],
                 vi: ["Bè gỗ", "Thuyền rùa", "Tàu hơi nước", "Thuyền du lịch"] },
      answer: 2,
      explanation: { ko: "이순신은 전쟁에 미리 대비해 거북선을 만들고 군사들을 훈련시켰어요.",
                     zh: "李舜臣为了提前准备战争，造了龟船并训练了士兵。",
                     ja: "李舜臣は戦いに前もってそなえて、亀甲船をつくり兵士を訓練しました。",
                     en: "Yi Sun-sin got ready for war early by building turtle ships and training his soldiers.",
                     vi: "Yi Sun-sin đã chuẩn bị sẵn cho chiến tranh bằng cách đóng thuyền rùa và luyện tập cho binh lính." } },
    { type: "ox",
      question: { ko: "이순신의 수군이 바다를 지켜서 일본군은 배로 식량을 마음대로 옮기지 못했다.",
                  zh: "因为李舜臣的水军守住了大海，日军没办法随意用船运送粮食。",
                  ja: "李舜臣の水軍が海を守ったので、日本軍は船で食料を思いどおりに運べなかった。",
                  en: "Because Yi Sun-sin's navy guarded the sea, the Japanese could not freely move food by ship.",
                  vi: "Vì thủy quân của Yi Sun-sin giữ được vùng biển, quân Nhật không thể tùy ý dùng thuyền chở lương thực." },
      answer: true,
      explanation: { ko: "맞아요. 수군이 바다를 지킨 덕분에 곡식이 많이 나는 전라도 지역도 지킬 수 있었어요.",
                     zh: "对。多亏水军守住了大海，盛产粮食的全罗道地区也得以保住。",
                     ja: "そのとおりです。水軍が海を守ったおかげで、お米がたくさんとれる全羅道の地域も守ることができました。",
                     en: "That's right. Because the navy guarded the sea, the grain-rich Jeolla region was protected too.",
                     vi: "Đúng vậy. Nhờ thủy quân giữ được vùng biển, vùng Jeolla trồng nhiều lúa gạo cũng được bảo vệ." } }
  ]
};

// 4. 정조 인터뷰
const PERSON4_INTERVIEW = {
  cover: { image: "images/cover_4_hwaseong.svg",
    caption: { ko: "수원 화성 — 정조가 쌓은 성", zh: "水原华城——正祖修筑的城", ja: "水原華城 — 正祖が築いた城",
               en: "Hwaseong Fortress in Suwon — built by King Jeongjo", vi: "Thành Hwaseong ở Suwon — do vua Jeongjo xây" } },
  keywords: { ko: ["규장각", "수원", "화성", "정약용", "거중기", "붕당", "영조", "서얼", "품삯"] },  greeting: { ko: "어서 오세요! 나는 조선 후기에 나라를 새롭게 바꾸려고 노력한 왕, 정조예요. 무엇이 궁금한가요?",
              zh: "欢迎！我是朝鲜后期努力改革国家的国王正祖。你想知道什么呢？",
              ja: "ようこそ！わたしは朝鮮後期に国を新しく変えようと努力した王、正祖です。何が知りたいですか？",
              en: "Welcome! I'm King Jeongjo, a king who worked hard to change and improve Joseon in its later years. What would you like to know?",
              vi: "Chào mừng em! Tôi là vua Jeongjo, vị vua đã cố gắng đổi mới đất nước vào cuối thời Joseon. Em muốn hỏi điều gì?" },
  qna: [
    { media: { image: "images/cover_4_hwaseong.svg", caption: { ko: "수원 화성 — 정조가 쌓은 튼튼한 성", zh: "水原华城——正祖修筑的坚固城池", ja: "水原華城 — 正祖が築いたじょうぶな城", en: "Hwaseong Fortress, the strong fortress Jeongjo built", vi: "Thành Hwaseong — tòa thành vững chắc do Jeongjo xây" } },
      q: { ko: "어떤 일을 하셨나요?", zh: "您做了哪些事？", ja: "どんなことをしましたか？",
           en: "What did you do?", vi: "Ngài đã làm những việc gì?" },
      a: { ko: "나는 궁궐 안에 규장각을 만들어 책을 모으고, 학자들이 공부하며 나랏일을 연구하게 했어요. 또 수원에 화성을 쌓았는데, 정약용이 만든 거중기를 써서 무거운 돌을 쉽게 들어 올렸어요.",
           zh: "我在宫里设立了奎章阁，收集书籍，让学者们在那里学习、研究国家大事。我还在水原修建了华城，用丁若镛制作的举重机轻松举起了重石。",
           ja: "わたしは宮殿の中に奎章閣をつくって本を集め、学者たちが勉強しながら国の仕事を研究できるようにしました。また水原に華城を築きましたが、丁若鏞がつくった挙重機を使って重い石をかんたんに持ち上げました。",
           en: "I set up Gyujanggak in the palace. It collected books, and scholars studied there and researched how to run the country. I also built Hwaseong Fortress in Suwon, using the Geojunggi made by Jeong Yak-yong to lift heavy stones easily.",
           vi: "Tôi lập ra Gyujanggak (Khuê Chương Các) trong cung để thu thập sách và cho các học giả học tập, nghiên cứu việc nước. Tôi còn xây thành Hwaseong ở Suwon, dùng Geojunggi do Jeong Yak-yong làm ra để nâng đá nặng một cách dễ dàng." } },
    { media: { image: "images/qa_4_2_gyujanggak.svg", caption: { ko: "규장각 — 책을 모으고 학자들이 공부한 곳", zh: "奎章阁——收藏书籍、学者们学习的地方", ja: "奎章閣 — 本を集め学者が学んだところ", en: "Gyujanggak, where books were kept and scholars studied", vi: "Gyujanggak — nơi lưu giữ sách và học giả nghiên cứu" } },
      q: { ko: "그때 어떤 어려움이 있었나요?", zh: "那时遇到了什么困难？", ja: "そのころ、どんな苦労がありましたか？",
           en: "What was hard back then?", vi: "Khi đó ngài gặp những khó khăn gì?" },
      a: { ko: "그때 신하들은 여러 무리(붕당)로 나뉘어 서로 다투곤 했어요. 그래서 나는 할아버지 영조처럼 여러 무리에서 인재를 고르게 뽑으려고 했어요. 또 서얼처럼 신분 때문에 능력이 있어도 관리가 되기 어려운 사람이 많아서, 규장각의 관리로 뽑아 일하게 했어요.",
           zh: "那时大臣们分成好几派（朋党），常常互相争斗。所以我像祖父英祖一样，努力从各派中公平地选拔人才。另外，像庶孽这样的人，因为身份的缘故，就算有能力也很难当官，所以我把他们选为奎章阁的官员，让他们来工作。",
           ja: "そのころ家来たちはいくつかのグループ（朋党）に分かれて、よく争っていました。そこでわたしは、おじいさんの英祖のように、いろいろなグループから人材をかたよりなく選ぼうとしました。また庶孽のように、身分のせいで力があっても役人になりにくい人が多かったので、奎章閣の役人に選んで働いてもらいました。",
           en: "Back then, officials were split into groups (factions) and often argued with each other. So, like my grandfather King Yeongjo, I tried to choose talented people fairly from every group. Also, people like the seoeol, children of yangban fathers and lower-class mothers, found it hard to become officials no matter how able they were. So I chose some of them to work at Gyujanggak.",
           vi: "Khi đó các quan chia thành nhiều phe (bè phái) và hay tranh cãi với nhau. Vì vậy, giống như ông nội tôi là vua Yeongjo, tôi cố gắng chọn người tài một cách công bằng từ mọi phe. Ngoài ra, nhiều người như seoeol, con của cha là yangban và mẹ có thân phận thấp, dù giỏi cũng khó được làm quan, nên tôi đã chọn họ làm quan ở Gyujanggak." } },
    { media: { image: "images/qa_4_3_wages.svg", caption: { ko: "품삯 — 화성을 쌓은 백성에게 준 엽전", zh: "工钱——发给修筑华城的百姓的铜钱", ja: "賃金 — 華城を築いた民にわたした銭", en: "Wages: coins paid to the people who built the fortress", vi: "Tiền công — tiền đồng trả cho người dân xây thành" } },
      q: { ko: "백성을 위해 어떤 마음이었나요?", zh: "您对百姓有怎样的心意？", ja: "民のためにどんな思いでしたか？",
           en: "How did you care for the people?", vi: "Ngài đã quan tâm đến người dân như thế nào?" },
      a: { ko: "나는 궁궐 밖으로 나갈 때마다 백성들의 어려운 이야기를 직접 듣고 해결해 주려고 했어요. 수원 화성을 쌓을 때도 일한 백성들에게 품삯을 주었어요. 신분보다 능력을 보고 사람을 쓰고, 백성의 목소리를 듣는 나라를 만들고 싶었어요.",
           zh: "每次走出宫外，我都会亲自听百姓诉说困难，并努力帮他们解决。修建水原华城时，我也给干活的百姓发了工钱。我想建设一个看能力而不看身份用人、愿意倾听百姓声音的国家。",
           ja: "わたしは宮殿の外に出るたびに、民の困っている話を自分で聞いて、解決しようとしました。水原華城を築くときも、働いた民に賃金をはらいました。身分より力を見て人を使い、民の声を聞く国をつくりたかったのです。",
           en: "Whenever I went outside the palace, I listened to people's troubles myself and tried to solve them. When Hwaseong was built, I paid wages to the people who worked on it. I wanted a country that chose people for their ability, not their class, and that listened to its people.",
           vi: "Mỗi lần ra khỏi cung, tôi đều tự mình lắng nghe những nỗi khó khăn của người dân và cố gắng giải quyết. Khi xây thành Hwaseong, tôi cũng trả tiền công cho những người dân làm việc. Tôi muốn xây dựng một đất nước dùng người theo tài năng chứ không theo thân phận, và biết lắng nghe tiếng nói của người dân." } }
  ],
  quiz: [
    { type: "choice",
      question: { ko: "정조가 궁궐 안에 만들어 책을 모으고 학자들이 공부하게 한 곳은 어디일까요?",
                  zh: "正祖在宫里设立、用来收集书籍并让学者学习的地方是哪里？",
                  ja: "正祖が宮殿の中につくり、本を集めて学者たちに勉強させた所はどこでしょう？",
                  en: "What place did King Jeongjo set up in the palace to collect books and let scholars study?",
                  vi: "Nơi vua Jeongjo lập ra trong cung để thu thập sách và cho các học giả học tập là đâu?" },
      options: { ko: ["향교", "규장각", "남한산성", "경복궁"],
                 zh: ["乡校", "奎章阁", "南汉山城", "景福宫"],
                 ja: ["郷校", "奎章閣", "南漢山城", "景福宮"],
                 en: ["Hyanggyo", "Gyujanggak", "Namhansanseong", "Gyeongbokgung"],
                 vi: ["Hyanggyo", "Gyujanggak", "Namhansanseong", "Gyeongbokgung"] },
      answer: 2,
      explanation: { ko: "정조는 규장각을 만들어 책을 모으고, 학자들이 공부하며 나랏일을 연구하게 했어요.",
                     zh: "正祖设立了奎章阁，收集书籍，让学者们学习并研究国家大事。",
                     ja: "正祖は奎章閣をつくって本を集め、学者たちが勉強しながら国の仕事を研究できるようにしました。",
                     en: "King Jeongjo set up Gyujanggak to collect books and let scholars study and research how to run the country.",
                     vi: "Vua Jeongjo lập ra Gyujanggak để thu thập sách, cho các học giả học tập và nghiên cứu việc nước." } },
    { type: "ox",
      question: { ko: "정조는 신분이 낮은 서얼은 능력이 있어도 관리로 뽑지 않았다.",
                  zh: "正祖不选拔身份低的庶孽当官，即使他们有能力。",
                  ja: "正祖は、身分の低い庶孽は力があっても役人に選ばなかった。",
                  en: "King Jeongjo never chose seoeol as officials, even if they were able.",
                  vi: "Vua Jeongjo không chọn seoeol làm quan, dù họ có tài." },
      answer: false,
      explanation: { ko: "틀렸어요. 정조는 신분보다 능력을 보고 서얼도 규장각의 관리로 뽑아 일하게 했어요.",
                     zh: "错了。正祖看重能力而不是身份，也把庶孽选为奎章阁的官员。",
                     ja: "まちがいです。正祖は身分より力を見て、庶孽も奎章閣の役人に選んで働いてもらいました。",
                     en: "That's wrong. King Jeongjo looked at ability, not class, and chose seoeol to work as officials at Gyujanggak.",
                     vi: "Sai rồi. Vua Jeongjo coi trọng tài năng hơn thân phận, nên đã chọn cả seoeol làm quan ở Gyujanggak." } }
  ]
};

// 5. 정약용 인터뷰
const PERSON5_INTERVIEW = {
  cover: { image: "images/cover_5_geojunggi.svg",
    caption: { ko: "거중기 — 정약용이 만든, 무거운 돌을 들어 올리는 기계", zh: "举重机——丁若镛制造的吊起重石的机械", ja: "挙重機 — 丁若鏞がつくった重い石を持ち上げる機械",
               en: "Geojunggi — the lifting machine Jeong Yak-yong made for heavy stones", vi: "Geojunggi — cỗ máy nâng đá nặng do Jeong Yak-yong làm ra" } },
  keywords: { ko: ["실학", "거중기", "수원 화성", "『목민심서』", "유배"] },  greeting: {
    ko: "반가워요! 나는 백성을 위한 실학을 연구한 학자 정약용이에요. 무엇이 궁금한가요?",
    zh: "你好！我是研究为百姓服务的实学的学者丁若镛。你想知道什么呢？",
    ja: "こんにちは！わたしは民のための実学を研究した学者、丁若鏞です。なにが知りたいですか？",
    en: "Nice to meet you! I'm Jeong Yak-yong, a scholar who studied Silhak, practical learning for the people. What would you like to know?",
    vi: "Rất vui được gặp các em! Tôi là Jeong Yak-yong, học giả nghiên cứu Thực học vì người dân. Các em muốn biết điều gì?"
  },
  qna: [
    {
      media: { image: "images/cover_5_geojunggi.svg", caption: { ko: "거중기 — 도르래로 무거운 돌을 들어 올림", zh: "举重机——用滑轮吊起重石", ja: "挙重機 — 滑車で重い石を持ち上げる", en: "The Geojunggi lifts heavy stones with pulleys", vi: "Geojunggi — dùng ròng rọc nâng đá nặng" } },
      q: {
        ko: "어떤 일을 하셨나요?",
        zh: "您做了哪些事情？",
        ja: "どんなことをしましたか？",
        en: "What did you do?",
        vi: "Ông đã làm những việc gì ạ?"
      },
      a: {
        ko: "나는 무거운 돌을 쉽게 들어 올리는 거중기를 만들었어요. 거중기 덕분에 수원 화성을 쌓는 일이 훨씬 빨라졌어요. 또 백성을 다스리는 관리가 가져야 할 마음가짐을 담은 『목민심서』라는 책도 썼어요.",
        zh: "我制作了能轻松举起重石的举重机。多亏了举重机，修建水原华城的工作快了很多。我还写了一本叫《牧民心书》的书，里面写的是管理百姓的官员应该有的心态。",
        ja: "わたしは重い石をかんたんに持ち上げる挙重機をつくりました。挙重機のおかげで、水原華城を築く仕事がずっと早くなりました。また、民をおさめる役人が持つべき心がまえを書いた『牧民心書』という本も書きました。",
        en: "I made the Geojunggi, a machine that lifted heavy stones easily. Thanks to it, building Suwon Hwaseong Fortress went much faster. I also wrote a book called Mongmin Simseo, about the right attitude for officials who govern the people.",
        vi: "Tôi đã làm ra Geojunggi, một dụng cụ nâng đá nặng dễ dàng. Nhờ nó mà việc xây thành Suwon Hwaseong nhanh hơn nhiều. Tôi cũng viết cuốn sách Mongmin Simseo, nói về tấm lòng mà quan lại cai quản người dân cần có."
      }
    },
    {
      media: { image: "images/qa_5_2_exile.svg", caption: { ko: "유배지 — 멀리 떨어진 곳에서도 공부를 이어 감", zh: "流放地——在遥远的地方也继续学习", ja: "流刑地 — 遠くはなれた所でも学び続ける", en: "Exile: studying on, far from home", vi: "Nơi lưu đày — vẫn tiếp tục học ở nơi xa xôi" } },
      q: {
        ko: "어떤 어려움이 있었나요?",
        zh: "您遇到过什么困难吗？",
        ja: "どんな苦労がありましたか？",
        en: "Did you have any hard times?",
        vi: "Ông đã gặp những khó khăn gì ạ?"
      },
      a: {
        ko: "나는 오랫동안 한양을 떠나 먼 곳에서 유배 생활을 했어요. 가족과 떨어져 지내야 해서 힘들었지만, 그 시간 동안 공부를 멈추지 않았어요. 유배 생활 중에 『목민심서』를 비롯해 많은 책을 썼어요.",
        zh: "我曾经很长时间离开汉阳，在遥远的地方过流放生活。和家人分开很辛苦，但这段时间我没有停止学习。流放期间，我写了《牧民心书》等很多书。",
        ja: "わたしは長いあいだ漢陽をはなれ、遠い所で流罪の生活をしました。家族とはなれてくらすのはつらかったですが、その間も勉強をやめませんでした。流罪の生活の中で、『牧民心書』をはじめ、たくさんの本を書きました。",
        en: "For a long time, I was sent away from Hanyang to live in exile in a faraway place. Being apart from my family was hard, but I never stopped studying. While in exile, I wrote many books, including Mongmin Simseo.",
        vi: "Tôi đã phải rời Hanyang, sống lưu đày ở nơi xa trong một thời gian dài. Xa gia đình rất vất vả, nhưng tôi không ngừng học tập. Trong thời gian lưu đày, tôi đã viết nhiều sách, trong đó có Mongmin Simseo."
      }
    },
    {
      media: { image: "images/qa_5_3_mokminsimseo.svg", caption: { ko: "『목민심서』 — 백성을 아끼는 관리의 마음가짐", zh: "《牧民心书》——爱护百姓的官员应有的心态", ja: "『牧民心書』 — 民を大切にする役人の心がまえ", en: "Mongmin Simseo: how officials should care for the people", vi: "Mục dân tâm thư — tấm lòng quan lại thương dân" } },
      q: {
        ko: "백성에게 어떤 도움이 되었나요?",
        zh: "这些对百姓有什么帮助？",
        ja: "民にどんな役に立ちましたか？",
        en: "How did your work help the people?",
        vi: "Việc đó giúp ích gì cho người dân ạ?"
      },
      a: {
        ko: "나는 백성의 생활에 실제로 도움이 되는 학문을 하고 싶었어요. 거중기를 쓰니 무거운 돌을 나르는 사람들의 수고가 줄었어요. 『목민심서』에는 관리들이 백성을 아끼고 바르게 일하기를 바라는 내 마음을 담았어요.",
        zh: "我想做对百姓生活真正有帮助的学问。用了举重机，搬运重石的人就不那么辛苦了。在《牧民心书》里，我写下了希望官员爱护百姓、正直做事的心愿。",
        ja: "わたしは民のくらしに本当に役立つ学問をしたいと思っていました。挙重機を使うと、重い石を運ぶ人たちの苦労が減りました。『牧民心書』には、役人が民を大切にし、正しく働いてほしいという思いをこめました。",
        en: "I wanted my learning to really help people in their daily lives. With the Geojunggi, the workers who carried heavy stones didn't have to struggle as much. In Mongmin Simseo, I wrote my wish that officials would care for the people and work honestly.",
        vi: "Tôi muốn làm môn học thực sự giúp ích cho cuộc sống người dân. Nhờ dùng Geojunggi, những người khiêng đá nặng đỡ vất vả hơn. Trong Mongmin Simseo, tôi gửi gắm mong muốn các quan lại yêu thương người dân và làm việc ngay thẳng."
      }
    }
  ],
  quiz: [
    {
      type: "choice",
      question: {
        ko: "정약용이 수원 화성을 쌓을 때 도움이 되도록 만든 기구는 무엇일까요?",
        zh: "丁若镛为了帮助修建水原华城而制作的工具是什么？",
        ja: "丁若鏞が水原華城を築くのに役立つようにつくった道具はなんでしょう？",
        en: "What machine did Jeong Yak-yong make to help build Suwon Hwaseong Fortress?",
        vi: "Jeong Yak-yong đã làm ra dụng cụ gì để giúp xây thành Suwon Hwaseong?"
      },
      options: {
        ko: ["측우기", "거중기", "혼천의", "앙부일구"],
        zh: ["测雨器", "举重机", "浑天仪", "仰釜日晷"],
        ja: ["測雨器", "挙重機", "渾天儀", "仰釜日晷"],
        en: ["Cheugugi", "Geojunggi", "Honcheonui", "Angbuilgu"],
        vi: ["Cheugugi", "Geojunggi", "Honcheonui", "Angbuilgu"]
      },
      answer: 2,
      explanation: {
        ko: "정약용은 무거운 돌을 쉽게 들어 올리는 거중기를 만들어 수원 화성을 빨리 쌓는 데 도움을 주었어요.",
        zh: "丁若镛制作了能轻松举起重石的举重机，帮助人们很快修好了水原华城。",
        ja: "丁若鏞は重い石をかんたんに持ち上げる挙重機をつくり、水原華城を早く築くのに役立てました。",
        en: "Jeong Yak-yong made the Geojunggi, which lifted heavy stones easily and helped build Suwon Hwaseong quickly.",
        vi: "Jeong Yak-yong làm ra Geojunggi để nâng đá nặng dễ dàng, giúp xây thành Suwon Hwaseong nhanh chóng."
      }
    },
    {
      type: "ox",
      question: {
        ko: "정약용은 유배 생활을 하는 동안 책을 한 권도 쓰지 못했어요.",
        zh: "丁若镛在流放期间一本书也没能写。",
        ja: "丁若鏞は流罪の生活をしているあいだ、本を一さつも書けませんでした。",
        en: "Jeong Yak-yong could not write a single book while he was in exile.",
        vi: "Trong thời gian lưu đày, Jeong Yak-yong không viết được cuốn sách nào."
      },
      answer: false,
      explanation: {
        ko: "정약용은 유배 생활 중에도 공부를 멈추지 않고 『목민심서』를 비롯해 많은 책을 썼어요.",
        zh: "丁若镛在流放期间也没有停止学习，写了《牧民心书》等很多书。",
        ja: "丁若鏞は流罪の生活の中でも勉強をやめず、『牧民心書』をはじめ、たくさんの本を書きました。",
        en: "Even in exile, Jeong Yak-yong kept studying and wrote many books, including Mongmin Simseo.",
        vi: "Ngay cả khi bị lưu đày, Jeong Yak-yong vẫn không ngừng học tập và viết nhiều sách, trong đó có Mongmin Simseo."
      }
    }
  ]
};

// 6. 흥선대원군 인터뷰
const PERSON6_INTERVIEW = {
  cover: { image: "images/cover_6_cheokhwabi.svg",
    caption: { ko: "척화비 — 흥선대원군이 전국에 세운 비석", zh: "斥和碑——兴宣大院君在全国竖立的石碑", ja: "斥和碑 — 興宣大院君が全国に建てた石碑",
               en: "Cheokhwabi — the stone monuments Heungseon Daewongun set up across the country", vi: "Bia Cheokhwa — bia đá Hưng Tuyên Đại viện quân dựng khắp cả nước" } },
  keywords: { ko: ["고종", "경복궁", "척화비", "통상 수교", "통상", "강화도 조약"] },  greeting: {
    ko: "어서 오세요! 나는 고종의 아버지 흥선대원군이에요. 무엇이 궁금한가요?",
    zh: "欢迎！我是高宗的父亲兴宣大院君。你想知道什么呢？",
    ja: "ようこそ！わたしは高宗の父、興宣大院君です。なにが知りたいですか？",
    en: "Welcome! I'm Heungseon Daewongun, King Gojong's father. What would you like to know?",
    vi: "Chào các em! Tôi là Heungseon Daewongun, cha của vua Gojong. Các em muốn biết điều gì?"
  },
  qna: [
    {
      media: { image: "images/cover_1_gyeongbokgung.svg", caption: { ko: "경복궁 — 흥선대원군이 다시 지은 궁궐", zh: "景福宫——兴宣大院君重建的王宫", ja: "景福宮 — 興宣大院君が建て直した王宮", en: "Gyeongbokgung, rebuilt by Heungseon Daewongun", vi: "Cung Gyeongbok — được Hưng Tuyên Đại viện quân xây lại" } },
      q: {
        ko: "어떤 일을 하셨나요?",
        zh: "您做了哪些事情？",
        ja: "どんなことをしましたか？",
        en: "What did you do?",
        vi: "Ông đã làm những việc gì ạ?"
      },
      a: {
        ko: "내 아들 고종이 어린 나이에 왕이 되어서, 내가 고종 대신 나라를 이끌었어요. 나는 왕실의 힘을 다시 세우려고 경복궁을 다시 지었어요. 또 서양과 통상 수교를 하지 않겠다는 뜻을 알리려고 전국 곳곳에 척화비를 세웠어요.",
        zh: "我的儿子高宗很小就当了国王，所以由我代替高宗治理国家。为了重新树立王室的力量，我重建了景福宫。我还在全国各地立起斥和碑，表明不与西方通商建交的决心。",
        ja: "むすこの高宗が幼くして王になったので、わたしが高宗にかわって国を導きました。王室の力をふたたび強めようと、景福宮を建て直しました。また、西洋と通商・国交を結ばないという考えを知らせるため、全国各地に斥和碑を建てました。",
        en: "My son Gojong became king when he was very young, so I led the country for him. I rebuilt Gyeongbokgung Palace to make the royal family strong again. I also set up Cheokhwabi stones all over the country to show we would not trade or make relations with the West.",
        vi: "Con trai tôi là Gojong lên ngôi khi còn rất nhỏ, nên tôi thay Gojong điều hành đất nước. Tôi đã xây lại cung Gyeongbokgung để làm vương thất mạnh lên. Tôi cũng dựng bia Cheokhwabi khắp nơi để cho biết sẽ không buôn bán và quan hệ với phương Tây."
      }
    },
    {
      media: { image: "images/qa_6_2_westernship.svg", caption: { ko: "이양선 — 조선 바다에 나타난 서양의 배", zh: "异样船——出现在朝鲜海域的西洋船", ja: "異様船 — 朝鮮の海にあらわれた西洋の船", en: "Strange ships: Western ships off Joseon's coast", vi: "Thuyền lạ — tàu phương Tây xuất hiện ở biển Joseon" } },
      q: {
        ko: "그때 어떤 어려움이 있었나요?",
        zh: "那时遇到了什么困难？",
        ja: "そのころ、どんな苦労がありましたか？",
        en: "What problems were there back then?",
        vi: "Lúc đó có những khó khăn gì ạ?"
      },
      a: {
        ko: "그때는 서양의 배들이 조선 바다에 찾아와 통상을 요구했어요. 나는 나라를 지키려면 문을 닫아야 한다고 생각했어요. 또 경복궁을 다시 짓는 데 많은 돈과 일손이 필요해서 백성들이 힘들어하기도 했어요.",
        zh: "那时，西方的船来到朝鲜的海上，要求通商。我认为要保护国家，就必须关上大门。另外，重建景福宫需要很多钱和人力，百姓们也因此很辛苦。",
        ja: "そのころ、西洋の船が朝鮮の海にやってきて、通商を求めました。わたしは国を守るには門を閉じなければならないと考えました。また、景福宮を建て直すのにたくさんのお金と人手が必要で、民が苦労することもありました。",
        en: "Back then, Western ships came to Joseon's seas and asked us to trade. I thought we had to close our doors to protect the country. Also, rebuilding Gyeongbokgung needed a lot of money and workers, so it was hard on the people.",
        vi: "Khi đó, tàu của phương Tây đến vùng biển Joseon và đòi buôn bán. Tôi nghĩ muốn bảo vệ đất nước thì phải đóng cửa. Ngoài ra, xây lại cung Gyeongbokgung cần rất nhiều tiền và sức người nên người dân cũng vất vả."
      }
    },
    {
      media: { image: "images/qa_6_3_port.svg", caption: { ko: "강화도 조약 뒤 문을 연 항구", zh: "江华岛条约后开放的港口", ja: "江華島条約のあとに開かれた港", en: "A port opened after the Treaty of Ganghwa", vi: "Cảng được mở sau Hiệp ước Ganghwa" } },
      q: {
        ko: "그 뒤 조선은 어떻게 되었나요?",
        zh: "后来朝鲜怎么样了？",
        ja: "そのあと、朝鮮はどうなりましたか？",
        en: "What happened to Joseon after that?",
        vi: "Sau đó Joseon ra sao ạ?"
      },
      a: {
        ko: "나는 나라와 백성을 지키고 싶은 마음으로 통상을 거부했어요. 하지만 내가 물러난 뒤 조선은 일본과 강화도 조약을 맺고 항구를 열게 되었어요. 나라의 문을 닫을지 열지는 그때 사람들에게 아주 어려운 문제였어요. 여러분도 함께 생각해 보세요.",
        zh: "我是怀着保护国家和百姓的心情拒绝通商的。但是我退下来以后，朝鲜和日本签订了江华岛条约，开放了港口。要关上还是打开国家的大门，对当时的人们来说是个很难的问题。你们也一起想一想吧。",
        ja: "わたしは国と民を守りたいという思いで通商を拒みました。でも、わたしが退いたあと、朝鮮は日本と江華島条約を結び、港を開くことになりました。国の門を閉じるか開くかは、当時の人々にとってとてもむずかしい問題でした。みなさんもいっしょに考えてみてください。",
        en: "I refused trade because I wanted to protect the country and its people. But after I stepped down, Joseon signed the Treaty of Ganghwa with Japan and opened its ports. Whether to close or open the country was a very hard question for people back then. Why don't you think about it, too?",
        vi: "Tôi từ chối buôn bán vì muốn bảo vệ đất nước và người dân. Nhưng sau khi tôi rời chính sự, Joseon đã ký Hiệp ước Ganghwa với Nhật Bản và mở cảng. Đóng hay mở cửa đất nước là câu hỏi rất khó với người thời đó. Các em cũng hãy cùng suy nghĩ nhé."
      }
    }
  ],
  quiz: [
    {
      type: "choice",
      question: {
        ko: "흥선대원군이 왕실의 힘을 다시 세우려고 다시 지은 궁궐은 어디일까요?",
        zh: "兴宣大院君为了重新树立王室的力量而重建的宫殿是哪里？",
        ja: "興宣大院君が王室の力をふたたび強めようと建て直した宮殿はどこでしょう？",
        en: "Which palace did Heungseon Daewongun rebuild to make the royal family strong again?",
        vi: "Heungseon Daewongun đã xây lại cung điện nào để làm vương thất mạnh lên?"
      },
      options: {
        ko: ["창덕궁", "덕수궁", "경복궁", "창경궁"],
        zh: ["昌德宫", "德寿宫", "景福宫", "昌庆宫"],
        ja: ["昌徳宮", "徳寿宮", "景福宮", "昌慶宮"],
        en: ["Changdeokgung", "Deoksugung", "Gyeongbokgung", "Changgyeonggung"],
        vi: ["Changdeokgung", "Deoksugung", "Gyeongbokgung", "Changgyeonggung"]
      },
      answer: 3,
      explanation: {
        ko: "흥선대원군은 왕실의 힘을 다시 세우려고 경복궁을 다시 지었어요. 이 일에 많은 돈과 일손이 들어 백성들이 힘들어하기도 했어요.",
        zh: "兴宣大院君为了重新树立王室的力量，重建了景福宫。这件事花了很多钱和人力，百姓们也很辛苦。",
        ja: "興宣大院君は王室の力をふたたび強めようと景福宮を建て直しました。このためにたくさんのお金と人手がかかり、民が苦労することもありました。",
        en: "Heungseon Daewongun rebuilt Gyeongbokgung to make the royal family strong again. It took a lot of money and workers, which was hard on the people.",
        vi: "Heungseon Daewongun đã xây lại cung Gyeongbokgung để làm vương thất mạnh lên. Việc này tốn nhiều tiền và sức người nên người dân cũng vất vả."
      }
    },
    {
      type: "ox",
      question: {
        ko: "흥선대원군은 어린 고종 대신 나라를 이끈 고종의 아버지예요.",
        zh: "兴宣大院君是高宗的父亲，他代替年幼的高宗治理国家。",
        ja: "興宣大院君は高宗の父で、幼い高宗にかわって国を導きました。",
        en: "Heungseon Daewongun was King Gojong's father and led the country for the young Gojong.",
        vi: "Heungseon Daewongun là cha của vua Gojong và đã thay Gojong còn nhỏ điều hành đất nước."
      },
      answer: true,
      explanation: {
        ko: "고종이 어린 나이에 왕이 되자, 아버지인 흥선대원군이 고종 대신 나라를 이끌었어요.",
        zh: "高宗很小就当了国王，于是他的父亲兴宣大院君代替他治理国家。",
        ja: "高宗が幼くして王になったので、父の興宣大院君が高宗にかわって国を導きました。",
        en: "When Gojong became king at a young age, his father Heungseon Daewongun led the country for him.",
        vi: "Khi Gojong lên ngôi lúc còn nhỏ, cha của ông là Heungseon Daewongun đã thay ông điều hành đất nước."
      }
    }
  ]
};

// 역사 인물 목록
const PEOPLE = [
  { id: 1, image: "images/person_1_yiseonggye.webp", lesson: 1, ...PERSON1_INTERVIEW,
    name:  { ko: "이성계", zh: "李成桂", ja: "李成桂", en: "Yi Seong-gye", vi: "Yi Seong-gye" },
    intro: { ko: "조선을 세운 첫 번째 왕(태조)", zh: "建立朝鲜的第一位国王（太祖）", ja: "朝鮮を建てた最初の王（太祖）",
             en: "The first king, who founded Joseon (Taejo)", vi: "Vị vua đầu tiên lập ra Joseon (Thái Tổ)" } },
  { id: 2, image: "images/person_2_sejong.webp", lesson: 3, ...PERSON2_INTERVIEW,
    name:  { ko: "세종대왕", zh: "世宗大王", ja: "世宗大王", en: "King Sejong", vi: "Vua Sejong" },
    intro: { ko: "훈민정음을 만든 왕", zh: "创制训民正音的国王", ja: "訓民正音をつくった王",
             en: "The king who created Hunminjeongeum (Hangeul)", vi: "Vị vua tạo ra Huấn dân chính âm (chữ Hangeul)" } },
  { id: 3, image: "images/person_3_yisunsin.webp", lesson: 4, ...PERSON3_INTERVIEW,
    name:  { ko: "이순신", zh: "李舜臣", ja: "李舜臣", en: "Yi Sun-sin", vi: "Yi Sun-sin" },
    intro: { ko: "임진왜란 때 바다를 지킨 장군", zh: "壬辰倭乱时守护大海的将军", ja: "壬辰倭乱のとき海を守った将軍",
             en: "The admiral who defended the seas in the Imjin War", vi: "Vị tướng bảo vệ vùng biển trong chiến tranh Imjin" } },
  { id: 4, image: "images/person_4_jeongjo.webp", lesson: 6, ...PERSON4_INTERVIEW,
    name:  { ko: "정조", zh: "正祖", ja: "正祖", en: "King Jeongjo", vi: "Vua Jeongjo" },
    intro: { ko: "조선 후기 개혁을 이끈 왕", zh: "领导朝鲜后期改革的国王", ja: "朝鮮後期の改革を進めた王",
             en: "The king who led reforms in late Joseon", vi: "Vị vua dẫn dắt cải cách cuối thời Joseon" } },
  { id: 5, image: "images/person_5_jeongyakyong.webp", lesson: 6, ...PERSON5_INTERVIEW,
    name:  { ko: "정약용", zh: "丁若镛", ja: "丁若鏞", en: "Jeong Yak-yong", vi: "Jeong Yak-yong" },
    intro: { ko: "백성을 위한 실학을 연구한 학자", zh: "为百姓研究实学的学者", ja: "民のための実学を研究した学者",
             en: "A scholar of Silhak (practical learning) for the people", vi: "Học giả nghiên cứu Thực học vì người dân" } },
  { id: 6, image: "images/person_6_heungseon.webp", lesson: 8, ...PERSON6_INTERVIEW,
    name:  { ko: "흥선대원군", zh: "兴宣大院君", ja: "興宣大院君", en: "Heungseon Daewongun", vi: "Heungseon Daewongun" },
    intro: { ko: "개항 무렵 나라를 이끈 고종의 아버지", zh: "开港前后执掌国政的高宗之父", ja: "開港のころ国を導いた高宗の父",
             en: "King Gojong's father, who led the country around the opening of ports", vi: "Cha của vua Gojong, người điều hành đất nước thời mở cửa cảng" } }
];
