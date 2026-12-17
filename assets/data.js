/* =====================================================================
   CHIC Lab 홈페이지 콘텐츠 파일
   ---------------------------------------------------------------------
   ✏️  홈페이지 내용은 "이 파일만" 고치면 됩니다. (HTML은 건드릴 필요 없음)
   - 따옴표(" ")와 쉼표(,)만 잘 지켜주세요.
   - 🌐 영어/한글: 각 항목의 영어는 text, 한글은 textKo 처럼 "Ko"를 붙인 칸에 씁니다.
       한글 칸을 비워두면(또는 없으면) 한글 모드에서도 영어가 그대로 나옵니다.
       (학회명, 논문 제목, 전문 용어는 일부러 한글 칸을 만들지 않았어요)
   - 기간(period)은 "Mar 2026 – Present"처럼 영어로만 쓰면
       한글 모드에서 "2026.03 – 현재"로 자동 변환됩니다.
       학기(term)도 "2026 Spring" → "2026년 1학기"로 자동 변환됩니다.
   - 사진: assets/img/ 폴더에 파일을 넣고 photo: "assets/img/파일명.jpg"
           사진이 없으면 photo: "" 로 두면 이니셜 아바타가 자동 표시됩니다.
   ===================================================================== */

const SITE = {
  // 처음 방문했을 때 기본 언어: "en" 또는 "ko"
  // (방문자가 버튼으로 바꾸면 그 선택을 기억합니다. 주소 뒤에 ?lang=ko 를 붙여 한글판으로 공유할 수도 있어요)
  defaultLang: "en",

  lab: {
    short: "CHIC",
    full: "Computing Hardware & Innovative Circuits",
    university: "Kwangwoon University",
    universityKo: "광운대학교",
    department: "Department of Semiconductor Systems Engineering",
    departmentKo: "반도체시스템공학부",          // ← 학과 공식 한글 명칭 확인
    // 첫 화면에서 타이핑되는 문구들
    phrases: [
      "Designing the silicon that thinks — from circuits to systems.",
      "Unconventional Computing · In-Memory Computing · Integrated Circuits",
      "Building hardware for problems conventional computers struggle with.",
    ],
    phrasesKo: [
      "생각하는 실리콘을 설계합니다 — 회로부터 시스템까지.",
      "Unconventional Computing · In-Memory Computing · Integrated Circuits",
      "기존 컴퓨터가 풀기 어려운 문제를 위한 하드웨어를 만듭니다.",
    ],
    email: "jooyoung@kw.ac.kr",
    address: "Room 703, Chambit Hall, Kwangwoon University, 20 Kwangwoon-ro, Nowon-gu, Seoul 01897, Republic of Korea",
    addressKo: "(01897) 서울특별시 노원구 광운로 20, 광운대학교 참빛관 703호",
    mapLink: "https://map.naver.com/p/search/%EA%B4%91%EC%9A%B4%EB%8C%80%ED%95%99%EA%B5%90%20%EC%B0%B8%EB%B9%9B%EA%B4%80",
  },

  /* ---------- 학생 모집 안내 ----------
     open: false 로 바꾸면 메인 배너와 모집 배지가 사라집니다.
     formLink: 구글폼 등 지원서 링크를 넣으면 "Apply now / 지원서 작성하기" 버튼이 맨 앞에 생깁니다. */
  recruiting: {
    open: true,
    heroText: "Ph.D., M.S. & undergraduate researchers wanted",
    heroTextKo: "박사·석사과정 및 학부연구생 모집",
    title: "We're looking for new members!",
    titleKo: "새로운 멤버를 찾고 있습니다!",
    text: "We are recruiting undergraduate researchers and graduate students to design chips that have never existed before. Feel free to reach out — we would love to hear from you.",
    textKo: "세상에 없던 칩을 함께 설계할 학부연구생과 대학원생을 모집합니다. 언제든 편하게 연락 주세요.",
    sub: "Curiosity matters more than grades. If you love building things, you'll fit right in.",
    subKo: "성적보다 호기심이 중요합니다. 무언가를 직접 만드는 걸 좋아한다면 잘 맞을 거예요.",
    formLink: "",
    mailSubject: "[CHIC Lab] Inquiry about joining the lab",
    mailSubjectKo: "[CHIC Lab] 연구실 지원 문의",
    values: [
      { icon: "spark", title: "Curiosity", titleKo: "호기심",    text: "A genuine love for hard, fundamental problems",              textKo: "어렵고 근본적인 문제를 진심으로 즐기는 마음" },
      { icon: "chip",  title: "Build It",  titleKo: "직접 만들기", text: "The drive to turn ideas into real silicon",                  textKo: "아이디어를 실제 실리콘으로 구현하려는 열정" },
      { icon: "team",  title: "Together",  titleKo: "함께 성장",  text: "Collaboration and long-term commitment to growing together", textKo: "서로 협력하며 오래 함께 성장하려는 태도" },
    ],
  },

  /* ---------- 연구 분야 (제목·태그는 전문 용어라 영어 그대로) ---------- */
  research: [
    {
      icon: "spark",
      title: "Unconventional & Domain-Specific Computing",
      text: "Physics-inspired computing, hardware accelerators, and new computing paradigms that efficiently solve problems beyond the reach of conventional processors.",
      textKo: "Physics-inspired computing, hardware accelerator 등 새로운 컴퓨팅 패러다임으로 기존 프로세서가 풀기 어려운 문제를 효율적으로 해결합니다.",
      tags: ["Physics-Inspired Computing", "Hardware Accelerators", "Optimization"],
    },
    {
      icon: "cim",
      title: "In-Memory Computing",
      text: "Memory-centric circuits and architectures that compute where data lives, breaking the memory wall for higher efficiency and scalability.",
      textKo: "데이터가 저장된 곳에서 바로 연산하는 memory-centric 회로와 아키텍처로 memory wall을 극복하고, 더 높은 효율과 확장성을 추구합니다.",
      tags: ["Memory-Centric Computing", "In/Near-Memory Processing", "Energy Efficiency"],
    },
    {
      icon: "circuit",
      title: "Integrated Circuits & Systems",
      text: "Mixed-signal and memory circuit design, validated through silicon prototyping and extended to emerging applications.",
      textKo: "Mixed-signal 및 메모리 회로를 설계하고, 실리콘 프로토타입으로 검증하며 새로운 응용 분야로 확장합니다.",
      tags: ["Mixed-Signal ICs", "Memory Circuits", "Silicon Prototyping"],
    },
  ],

  /* ---------- 소식 (최신순으로 위에 추가) ----------
     tag: "Lab" | "Paper" | "Talk" | "Award"  (한글 모드에서 연구실/논문/발표/수상으로 자동 표시) */
  news: [
    { date: "2026.03", tag: "Lab",   text: "Joined Kwangwoon University as an Assistant Professor in the Department of Semiconductor Systems Engineering. 🎉",
      textKo: "광운대학교 반도체시스템공학부 조교수로 부임했습니다. 🎉" },
    { date: "2026.02", tag: "Paper", text: "Co-authored paper on COBI, a degree-of-56 column-bipartite densely connected digital Ising chip, was presented at ISSCC 2026.",
      textKo: "공저 논문 COBI (degree-of-56 column-bipartite densely connected digital Ising chip)가 ISSCC 2026에서 발표되었습니다." },
    { date: "2025.06", tag: "Paper", text: "Co-authored paper on m-Zephyr, a digital in-memory Ising chip, was presented at VLSI Symposium 2025.",
      textKo: "공저 논문 m-Zephyr (digital in-memory Ising chip)가 VLSI Symposium 2025에서 발표되었습니다." },
    { date: "2025.03", tag: "Lab",   text: "Received the Ph.D. degree from UC Santa Barbara.",
      textKo: "UC Santa Barbara에서 박사 학위를 받았습니다." },
    { date: "2024.11", tag: "Talk",  text: "Co-authored work on particle tracking using CMOS-based simulated Ising machines was presented at CPAD Workshop 2024.",
      textKo: "CMOS 기반 simulated Ising machine을 활용한 particle tracking 공동 연구가 CPAD Workshop 2024에서 발표되었습니다." },
    { date: "2024",    tag: "Award", text: "Received the IEEE SSCS Pre-Doctoral Achievement Award (2024–2025). 🏆",
      textKo: "IEEE SSCS Pre-Doctoral Achievement Award (2024–2025)를 수상했습니다. 🏆" },
    { date: "2024.02", tag: "Paper", text: "Presented e-Chimera and LISA at ISSCC 2024; co-authored paper VIP-Sat was also presented.",
      textKo: "ISSCC 2024에서 e-Chimera와 LISA를 발표했으며, 공저 논문 VIP-Sat도 함께 발표되었습니다." },
    { date: "2023.12", tag: "Paper", text: "CTLE-Ising was invited to the IEEE JSSC Special Issue.",
      textKo: "CTLE-Ising이 IEEE JSSC Special Issue(특별호)에 초청되었습니다." },
    { date: "2023.02", tag: "Paper", text: "Presented CTLE-Ising, a 1,440-spin continuous-time latch-based Ising machine, at ISSCC 2023.",
      textKo: "1,440-spin continuous-time latch-based Ising machine인 CTLE-Ising을 ISSCC 2023에서 발표했습니다." },
  ],

  /* ---------- 교수 ---------- */
  professor: {
    name: "Jooyoung Bae",
    nameKo: "배주영",                 // ← 한글 이름이 다르면 수정
    title: "Assistant Professor",
    titleKo: "조교수",
    affiliation: "Department of Semiconductor Systems Engineering, Kwangwoon University",
    affiliationKo: "광운대학교 반도체시스템공학부",
    photo: "",   // 예: "assets/img/jooyoung.jpg"  (정사각형 사진 권장)
    email: "jooyoung@kw.ac.kr",
    links: { scholar: "", linkedin: "", cv: "" },
    keywords: ["Unconventional Computing", "In-Memory Computing", "Hardware Accelerators", "Integrated Circuits"],
    bio: "Jooyoung Bae is an Assistant Professor in the Department of Semiconductor Systems Engineering at Kwangwoon University. She received the Ph.D. degree in Electrical and Computer Engineering from the University of California, Santa Barbara in 2025, where her research focused on ASIC Ising machines for combinatorial optimization. She received the M.S. degree from KAIST and the B.S. degree from Kwangwoon University. From 2016 to 2021, she was with SK Hynix as a semiconductor design engineer, and she interned at SLAC National Accelerator Laboratory in 2024 and 2025. She is a recipient of the IEEE SSCS Pre-Doctoral Achievement Award (2024–2025).",
    bioKo: "배주영 교수는 광운대학교 반도체시스템공학부 조교수입니다. 2025년 University of California, Santa Barbara에서 전기및컴퓨터공학 박사 학위를 받았으며, 조합 최적화(combinatorial optimization)를 위한 ASIC Ising machine을 연구했습니다. KAIST에서 석사, 광운대학교에서 학사 학위를 받았습니다. 2016년부터 2021년까지 SK하이닉스에서 반도체 설계 엔지니어로 근무했고, 2024년과 2025년에는 SLAC National Accelerator Laboratory에서 인턴으로 일했습니다. IEEE SSCS Pre-Doctoral Achievement Award (2024–2025)를 수상했습니다.",
    experience: [
      { period: "Mar 2026 – Present", role: "Assistant Professor", roleKo: "조교수",
        place: "Department of Semiconductor Systems Engineering, Kwangwoon University", placeKo: "광운대학교 반도체시스템공학부" },
      { period: "Jun 2025 – Jul 2025", role: "Intern, Integrated Circuit Group", roleKo: "인턴, Integrated Circuit Group",
        place: "SLAC National Accelerator Laboratory, Menlo Park, CA",
        details: ["Technology Innovation Directorate"] },
      { period: "Jun 2024 – Aug 2024", role: "Intern, Integrated Circuit Group", roleKo: "인턴, Integrated Circuit Group",
        place: "SLAC National Accelerator Laboratory, Menlo Park, CA",
        details: ["Technology Innovation Directorate"] },
      { period: "Feb 2019 – Jul 2021", role: "Engineer, Semiconductor Design Research Lab", roleKo: "차세대 DRAM 회로설계 엔지니어",
        place: "SK Hynix Inc., Icheon, Korea", placeKo: "SK하이닉스 설계리서치랩, 이천" },
      { period: "Feb 2016 – Feb 2019", role: "Engineer, Semiconductor Volume Product Design Team", roleKo: "DRAM 회로설계 엔지니어",
        place: "SK Hynix Inc., Icheon, Korea", placeKo: "SK하이닉스 양산제품설계팀, 이천" },
      { period: "Jan 2015 – Feb 2015", role: "Intern, Signal Integrity Team", roleKo: "인턴, Signal Integrity팀",
        place: "SK Hynix Inc., Icheon, Korea", placeKo: "SK하이닉스, 이천" },
    ],
    education: [
      { period: "May 2022 – Mar 2025", role: "Ph.D. in Electrical and Computer Engineering", roleKo: "전기및컴퓨터공학 박사",
        place: "University of California, Santa Barbara" },
      { period: "Mar 2014 – Feb 2016", role: "M.S. in Electrical Engineering", roleKo: "전기및전자공학 석사",
        place: "Korea Advanced Institute of Science and Technology (KAIST)", placeKo: "한국과학기술원 (KAIST)" },
      { period: "Mar 2010 – Feb 2014", role: "B.S. in Electronic Engineering", roleKo: "전자공학 학사",
        place: "Kwangwoon University", placeKo: "광운대학교" },
    ],
    // 교수 개인 수상 → 교수 소개의 "Honors & Awards / 수상" 칸(학력 아래)에 표시됩니다.
    awards: [
      { period: "2024–2025", role: "IEEE SSCS Pre-Doctoral Achievement Award",
        place: "IEEE Solid-State Circuits Society" },
      { period: "2023", role: "Invited Paper, IEEE JSSC Special Issue", roleKo: "IEEE JSSC Special Issue 초청 논문",
        place: "Based on the presentation at ISSCC 2023", placeKo: "ISSCC 2023 발표 기반" },
    ],
  },

  /* ---------- 연구실 수상 (Lab Honors) ----------
     학생·연구실 수상만 여기에 추가하세요. (최신순으로 위에 추가)
     예) { year: 2027, title: "Best Paper Award", titleKo: "최우수 논문상", org: "IEEE ISOCC 2027", who: "Gildong Hong", whoKo: "홍길동" }, */
  honors: [],

  /* ---------- 학생 ----------
     group: "phd" | "ms" | "intern" | "alumni"   (학생이 들어오면 아래처럼 추가)
     예) { group: "ms", name: "Gildong Hong", nameKo: "홍길동", status: "M.S. Student · 2027 Spring", statusKo: "석사과정 · 2027년 1학기", interest: "In-Memory Computing", photo: "" }, */
  members: [],

  /* ---------- 논문 (제목·저자·학회명은 영어 그대로) ----------
     type: "journal" | "conference"
     연구실 사람 이름은 ** ** 로 감싸면 굵게 표시. * = equal contribution  */
  publications: [
    { year: 2026, type: "conference", venue: "ISSCC",
      authors: "Y. Wu, **J. Bae**, S. Shin, and B. Kim",
      title: "COBI: A Degree-of-56 Column-Bipartite Densely Connected Digital Ising Chip with 8b Spin Coefficients",
      where: "IEEE International Solid-State Circuits Conference (ISSCC), Feb. 2026", link: "" },
    { year: 2025, type: "conference", venue: "VLSI",
      authors: "Y. Wu, **J. Bae**, C. Shim, and B. Kim",
      title: "m-Zephyr: A Digital In-Memory Ising Chip with 240 Spins Featuring Enhanced Connectivity Based on a Modified 3D Zephyr Topology",
      where: "Symposium on VLSI Technology and Circuits (VLSI), Jun. 2025", link: "" },
    { year: 2024, type: "conference", venue: "CPAD",
      authors: "H. Kim, **J. Bae**, R. Bartoldus, A. Dragone, B. Kim, L. Rota, and A. Schwartzman",
      title: "Tackling Particle Tracking Problems Using CMOS-based Simulated Ising Machines",
      where: "Coordinating Panel for Advanced Detectors (CPAD) Workshop, Nov. 2024 (Workshop Presentation)", link: "" },
    { year: 2024, type: "conference", venue: "ISSCC",
      authors: "**J. Bae**, C. Shim, and B. Kim",
      title: "e-Chimera: A Scalable SRAM-based Ising Macro with Enhanced Chimera Topology for Solving Combinatorial Optimization Problems Within Memory",
      where: "IEEE International Solid-State Circuits Conference (ISSCC), Feb. 2024", link: "" },
    { year: 2024, type: "conference", venue: "ISSCC",
      authors: "**J. Bae***, J. Koo*, C. Shim*, and B. Kim",
      title: "LISA: A 576×4 All-in-One Replica Spins Continuous-Time Latch-based Ising Computer Using Massively Parallel Random Number Generations and Replica Equalizations",
      where: "IEEE International Solid-State Circuits Conference (ISSCC), Feb. 2024", link: "" },
    { year: 2024, type: "conference", venue: "ISSCC",
      authors: "C. Shim, **J. Bae**, and B. Kim",
      title: "VIP-Sat: A Boolean Satisfiability Solver Featuring 5×12 Variable In-Memory Processing Elements with 98% Solvability for 50 Variables 218 Clauses 3-SAT Problems",
      where: "IEEE International Solid-State Circuits Conference (ISSCC), Feb. 2024", link: "" },
    { year: 2023, type: "journal", venue: "JSSC",
      authors: "**J. Bae***, W. Oh*, J. Koo, C. Yu, and B. Kim",
      title: "CTLE-Ising: A Continuous-Time Latch-Based Ising Machine Featuring One-Shot Fully-Parallel Spin Updates and Equalization of Spin States",
      where: "IEEE Journal of Solid-State Circuits (JSSC), Dec. 2023", link: "",
      award: "Invited — JSSC Special Issue", awardKo: "초청 논문 — JSSC Special Issue" },
    { year: 2023, type: "conference", venue: "ISSCC",
      authors: "**J. Bae***, W. Oh*, J. Koo, and B. Kim",
      title: "CTLE-Ising: A 1,440 Spins Continuous-Time Latch-based Ising Machine with One-Shot Fully-Parallel Spin Updates Featuring Equalization of Spin States",
      where: "IEEE International Solid-State Circuits Conference (ISSCC), Feb. 2023", link: "" },
    { year: 2018, type: "conference", venue: "ISSCC",
      authors: "S. Shim, S. Kim, **J. Bae**, K. Ko, E. Lee, K. Kim, K. Kim, S. Lee, J. Hyun, I. Koh, J. Park, M. Kim, S. Shin, D. Lee, Y. Lee, S. Hyun, W. Choi, D. Im, D. Lee, J. Jang, S. Lee, J. Chun, J. Oh, J. Kim, and S. Lee",
      title: "A 16Gb 1.2V 3.2Gb/s/pin DDR4 SDRAM with Improved Power Distribution and Repair Strategy",
      where: "IEEE International Solid-State Circuits Conference (ISSCC), Feb. 2018", link: "" },
  ],

  /* ---------- 수업 ----------
     level: "Undergraduate" | "Graduate"  (한글 모드에서 학부/대학원으로 자동 표시) */
  teaching: [
    { term: "2026 Spring", course: "Basic Analog Laboratory", courseKo: "기초아날로그실험", level: "Undergraduate" },
    { term: "2026 Spring", course: "Communication Theory",    courseKo: "통신이론",         level: "Undergraduate" },
  ],
};
