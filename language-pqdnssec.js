const korean = {
  skip: "본문으로 건너뛰기",
  navHome: "홈", navProjects: "프로젝트", navAwards: "수상", navCv: "이력서", navBlog: "블로그", tocTitle: "목차",
  cvHeroTitle: "이력서", cvHeroIntro: "디지털 포렌식 · 리버스 엔지니어링 · 보안 자동화",
  cvProfileTitle: "소개", cvProfileText: "디지털 포렌식과 리버스 엔지니어링을 중심으로 학습하며, 침해 사고의 흔적을 분석하고 조사 과정을 돕는 도구를 만듭니다. Windows·Linux 아티팩트와 메모리 분석, 취약점 분석, 보안 자동화 프로젝트를 수행했습니다. 추측보다 확인 가능한 증거와 재현 가능한 과정을 우선합니다.",
  cvEducationTitle: "학력", cvSchool: "경북소프트웨어마이스터고등학교", cvCurrent: "재학 중", cvEducationDetail: "디지털 포렌식, 취약점 분석, 리버스 엔지니어링 중심의 학습과 프로젝트를 수행합니다.",
  cvExperienceTitle: "주요 프로젝트", cvExperienceIntro: "프로젝트 경험을 간단히 정리했습니다. 자세한 방법과 근거는 프로젝트 페이지와 연결된 저장소에 있습니다.",
  cvActivitiesTitle: "활동", cvClub: "경북소프트웨어마이스터고등학교 RCE 전공동아리 과장.", cvTraining: "현대오토에버 2026 화이트해커 양성교육 수료.", cvCtf: "Hackastra CTF 2026 예선 10위로 본선에 진출했습니다.",
  cvSkillsTitle: "기술 역량", cvSkillForensics: "디지털 포렌식", cvForensicsDetail: "Windows·Linux 아티팩트, 메모리, 네트워크 패킷, 레지스트리, 파일 시스템, 타임라인, 침해 사고 분석.", cvSkillTools: "주요 도구", cvSkillReverse: "리버스 엔지니어링", cvReverseDetail: "Assembly와 IDA를 활용한 정적 분석.", cvSkillProgramming: "프로그래밍",
  cvA5r: "의장상 · 2026",
  projectsHeroTitle: "프로젝트", projectsHeroIntro: "대표 사례 네 건의 진행 이유와 근거, 판단을 자세히 정리하고 다른 프로젝트도 함께 모았습니다.",
  featuredPreviewIntro: "대표 프로젝트 네 건을 골랐습니다. 자세한 근거와 결론은 프로젝트 페이지에서 볼 수 있습니다.",
  allProjects: "전체 프로젝트 보기",
  awards2026Title: "2026년 수상", awards2025Title: "2025년 수상",
  heroTitle: "권태욱",
  heroLede: "경북소프트웨어마이스터고등학교에 재학 중입니다. 디지털 증거를 분석하고 보안 연구에 필요한 도구를 만듭니다.",
  heroLink: "주요 프로젝트 보기",
  interestsIndex: "현재 관심 분야", interestsTitle: "연구 관심사",
  interestTools: "AI 보안·자동화:", interestToolsBrief: "AI를 활용한 보안 작업의 설계와 평가.",
  interestForensics: "디지털 포렌식:", interestForensicsBrief: "휘발성 메모리와 네트워크 증거를 통한 사고 재구성.",
  interestPq: "응용 암호:", interestPqBrief: "보안 프로토콜 검증과 양자내성 전환.",
  interestHardware: "임베디드 하드웨어 보안:", interestHardwareBrief: "장치 고유 보안 기술의 측정 설계와 신뢰성 평가.",
  featuredTitle: "주요 프로젝트",
  featuredIntro: "네 프로젝트를 시작한 이유와 관측 근거, 그에 따른 판단을 정리했습니다.",
  why: "시작한 이유", evidence: "근거", judgment: "판단", outcome: "결론과 배운 점",
  sramTag: "개인 연구 · 임베디드 하드웨어 보안",
  sramSummary: "진행 중인 연구로, 장치 수와 부팅 기록 배정, 조기 종료가 SRAM PUF 비트 불일치율 추정에 미치는 영향을 검증합니다.",
  sramWhy: "장치 고유 하드웨어 지문의 안정성을 제한된 예산으로 어떻게 평가할지 궁금했습니다. 새로운 칩을 제작하거나 측정하지 않고 공개 기동 기록으로 필요한 장치 수와 반복 측정 횟수를 연구했습니다.",
  sramEvidence: "STM32 보드 84대와 XMC4500의 공개 기록을 재계산했습니다. 144회 판독에서 균형 배정은 일별 작업량을 맞춘 대조 일정 대비 STM32 RMSE를 4.48% 줄였습니다. TalTech 자료를 받기 전에 고정한 XMC2015 보정을 칩 50개에 적용했을 때 P6 RMSE는 0.0474%p에서 0.3799%p로 커졌습니다.",
  sramJudgment: "TalTech 결과는 그 보정 규칙을 다른 칩에 그대로 적용할 근거가 없음을 보여줬습니다. 자료별로 추정 오차와 목표 초과율을 나눠 평가했습니다. XMC2016 조기 종료에서는 보정하지 않은 ±1.96 표준오차 구간의 포함률이 88.85%여서 종료 대수별 구간 보정을 검증했습니다.",
  sramOutcome: "CLI와 보고서에 방법과 실패 사례를 남겼습니다. STM32의 특정 비용 모델에서 30대×3회 설계는 48대 확보·적응형 추정 기준보다 예상 비용이 35.2% 낮았고, 시험한 XMC2016 조건에서는 종료 대수별 보정 후 구간 포함률이 94.95%였습니다. 공개 자료 재표집이며 암호 키 안전성이나 새 칩에서의 성능을 입증하지는 않습니다.",
  sramValidationLink: "외부 자료 검증", sramCostLink: "비용 분석", sramIntervalLink: "불확실성 연구",
  dnsTag: "개인 연구 · DNSSEC",
  dnsSummary: "ML-DSA-44 서명을 검증하는 재귀 리졸버의 동작을 실험했습니다.",
  dnsWhy: "리졸버의 AD 비트만으로는 양자내성 서명을 어떻게 처리했는지 설명하기 어렵습니다. 원본 응답, 리졸버 동작, 독립 서명 검증을 함께 남기고자 했습니다.",
  dnsEvidence: "보관한 PowerDNS Recursor 5.5 RC1 실험에서 유효한 ML-DSA-44는 NOERROR + AD, 무효한 서명은 SERVFAIL이었습니다. 루트부터 테스트 존까지 표본으로 수집한 10개 링크가 독립 검증에 통과했고, 패킷·로그·파일 해시를 보관했습니다.",
  dnsJudgment: "클라이언트 패킷과 Recursor 로그를 연결하고 서명을 별도로 검증했습니다. 통제된 혼합 서명 실험에서는 유효 서명이 하나면 수락하고 모두 무효이면 거부했습니다. 이는 DNSSEC의 유효 경로 하나 수락 규칙과 일치합니다.",
  dnsOutcome: "시험한 조건에서 이 Recursor 버전은 ML-DSA-44 서명을 검증하고 무효 서명을 거부했습니다. 테스트 존 상위 체인은 기존 알고리즘이므로 전체 경로의 양자내성을 입증하거나 내부의 정확한 선택 경로를 단정하지는 않습니다.",
  mcpTag: "팀 프로젝트 · 메모리 포렌식",
  mcpSummary: "Windows·Linux 메모리에서 검토 가능한 MCP/JSON-RPC 메시지 후보를 복구하는 팀 프로젝트입니다.",
  mcpWhy: "MCPRecon은 휘발성 메모리에서 MCP 활동을 재구성할 수 있음을 이미 보여줬습니다. 공개 RAM 샘플을 분석한 뒤, 우리 팀은 Volatility 3 플러그인에서 원본 바이트와 대조할 수 있는 후보 및 검색 범위를 직접 내보내는 방법을 연구했습니다.",
  mcpEvidence: "공식 SDK 통신과 일부러 전송하지 않은 MCP 형태 객체를 포함한 Windows RAM 이미지 3개로 검증했습니다. 내보낸 레코드 1,339건의 길이·SHA-256 해시·가상 주소를 실제 프로세스 메모리와 대조했습니다.",
  mcpJudgment: "전송하지 않은 대조 객체도 복구됐습니다. 따라서 메모리 아티팩트는 후보로 표시하고, 프로토콜 분류가 모호하면 그대로 남기며, 발견한 객체만으로 전송이나 도구 실행을 추정하지 않습니다.",
  mcpOutcome: "플러그인은 원본과 검색 한계를 포함한 재검토 가능한 결과를 내보냅니다. 벤치마크는 작은 통제 환경의 결과이며 일반적인 탐지율은 아닙니다. 저는 추출 기능을 설계하고 실제 RAM 이미지로 검증했습니다.",
  apexTag: "팀 프로젝트 · 포렌식 플랫폼",
  apexSummary: "팀이 개발한 로컬 데스크톱 도구로, 증거 등록부터 검토된 보고서까지 분석 흐름을 연결합니다.",
  apexWhy: "증거 등록, 분석, 검색, 타임라인과 보고서 작성을 한국어 친화적인 한 데스크톱 앱에서 연결하고 싶었습니다.",
  apexEvidence: "팀은 Windows x64와 두 Mac 아키텍처용 v0.2.2 프리뷰를 배포했습니다. 릴리스에는 빌드 출처, 체크섬, 앱 기동 확인, 화면과 분석 엔진의 연동 점검 기록이 있습니다.",
  apexJudgment: "저는 전체 구조를 설계하고 핵심 분석 엔진을 개발했습니다. 원본 위치, 불변 분석 컨텍스트, 무결성 검사와 명시적 보고서 검토를 중심에 두고 추출된 후보와 분석자가 승인한 판단을 구분했습니다.",
  apexOutcome: "프리뷰에서 사건 작업 흐름을 연결하고 릴리스별 검증 범위를 문서화했습니다. 포렌식 화면의 결과는 원본 증거까지 되짚을 수 있어야 한다는 설계 원칙을 확인했습니다.",
  repoLink: "저장소·문서", writeupLink: "프로젝트 글", repoEvidenceLink: "저장소·증거", archivedRunLink: "보관된 Recursor 실험", benchmarkLink: "메모리 벤치마크", mcpReconPaper: "MCPRecon 논문", mcpComparison: "통제된 비교 실험", releaseLink: "프리뷰 릴리스",
  moreIndex: "그 밖의 작업", moreTitle: "다른 프로젝트와 연구", moreIntro: "다른 도구와 연구, 사고 분석입니다. 방법과 한계는 링크된 기록에 정리했습니다.",
  violetBrief: "승인된 Red 행동, Blue의 로그·알림 조사, Purple의 근거 기반 개선·재시험을 연결하는 AI 퍼플팀 연습·검증 도구입니다.", violetType: "개인 프로젝트 · 퍼플팀",
  offensiveBrief: "CTFd에 새로 공개된 문제를 감지하고 분야별 AI 풀이 에이전트를 격리된 Docker 환경에서 병렬 실행하는 자동 CTF 솔버입니다. 풀이 과정과 CTFd가 승인한 결과를 기록합니다.", ctfTool: "자동 CTF 솔버",
  teslaBrief: "WOOT 2026 논문의 공개 캡처를 다시 분석했습니다. 마지막 차량 발신 뒤 수신 방향 75개 프레임과 TCP 연결 하나의 95.474초 ACK 미관측을 확인했습니다.",
  sourcePaper: "원 논문", sourceData: "공개 데이터", paperStudy: "논문 기반 분석",
  osintBrief: "연구 모델 GeoCLIP·PLONK를 고정한 공개 사진 표본에서 비교했습니다. 결과가 표본마다 달라 위치 예측을 미검토 후보로 유지합니다.",
  modelEvaluation: "모델 평가", geoclipPaper: "GeoCLIP 논문", plonkPaper: "PLONK 논문", modelStudy: "연구 모델 평가",
  torBrief: "통제된 RAM 캡처에서 브라우저 메모리의 URL·.onion 문자열이 실제 방문 없이도 남을 수 있음을 확인했습니다.", memoryResearch: "메모리 연구",
  iwantBrief: "승인 범위의 보안 연구, 발견 후보와 제보 기록을 정리하는 로컬 도구입니다.", securityTool: "보안 도구",
  packBrief: "PackageKit 권한 상승 문제의 코드와 격리 실험을 분석하고 지표와 대응 방안을 정리했습니다.", vulnAnalysis: "취약점 분석",
  linuxBrief: "수집한 Linux 호스트 아티팩트에서 접속, 권한 변화, 지속성, 외부 통신을 재구성했습니다.", incidentStudy: "사고 분석",
  ctfWritingTitle: "CTF 풀이와 기술 글", ctfWritingBrief: "블로그에 CTF 문제에서 확인한 아티팩트, 검증한 가설, 풀이 과정을 기록합니다.", writing: "글쓰기",
  jitTitle: "브라우저 JIT 메모리 기준선", jitBrief: "Edge/V8과 Firefox/SpiderMonkey의 Windows 메모리 캡처를 비교하는 진행 중인 연구입니다. Firefox 후보는 반복 관측됐으나 비-JIT 대조군이 없어 JIT 고유 결과라고 결론 내리지 않았습니다.", inProgress: "진행 중",
  recognitionIndex: "프로젝트 밖의 기록", recognitionTitle: "수상 및 대회", recognitionIntro: "사이버보안, 소프트웨어 개발, 응용 AI 분야의 주요 수상입니다.", allAwards: "전체 수상·CTF 성적 보기",
  awardsHeroTitle: "수상 및 대회", awardsHeroIntro: "사이버보안, 소프트웨어 개발, 응용 AI 분야에서 받은 상과 대회 성적입니다.", awardsSection: "수상", ctf: "CTF 성적", ctfIntro: "대회별 성적", backHome: "포트폴리오로 돌아가기",
  a1: "SW마이스터고 연합해커톤", a1r: "최우수상(2위) · 2026", a2: "현대오토에버 화이트해커 경진대회", a2r: "우수상(3위) · 2026", a3: "ADSA+ EXPO AI·보안 융합 정보보호 아이디어톤", a3r: "3위 · 2026", a4: "대구·경북 사이버공격 방어대회", a4r: "본선 5위 · 특별상 · 2026", a5: "AI 데이터 정보보호 대연합", a5r: "의장상", a6: "제4회 청소년 IT경시대회 · C언어", a7: "제5회 청소년 IT경시대회 · 청소년 인공지능 데이터분석", a6r: "금상 · 2025", a8: "RCE CTF 해킹 방어전", a8r: "장려상 · 2025",
  a1short: "최우수상(2위)", a2short: "우수상(3위)", a3short: "3위", a4short: "본선 5위 · 특별상", a6short: "금상", a7short: "금상", a8short: "장려상",
  c1: "Hackastra CTF 예선", c1r: "10위 · 본선 진출", c2: "대구·경북 사이버공격 방어대회 예선", c2r: "8위", c3: "2026 사이버가디언즈 CMX CTF 예선", c3r: "13위 · 본선 진출", c4r: "5위", c5r: "12위", c6r: "22위", c7r: "28위", c8r: "56위", c9r: "69위", c10r: "166위", c11r: "294위", c12r: "296위", c13r: "370위",
  reportsTitle: "취약점 제보",
  reportsIntro: "HSPACE/FORGE 관련 제보 4건이 보안팀에 공식 접수되었습니다. 유효성과 심각도 평가는 아직 진행 중입니다.",
  report38: "팀 초대코드 외부 전송에 따른 정보 노출",
  report40: "방문자 공인 IP 정보 노출",
  report41: "서버 측 기능 권한 검증 누락",
  report42: "JWT 토큰 타입 검증 미흡에 따른 인증 우회",
  jiraReports: "비공개 보안 리포트 2건 제출",
  ghsaReport: "비공개 보안 제보 1건이 관리자에게 수용됨(공개 전)",
};

const toggle = document.getElementById("language-toggle");
const elements = document.querySelectorAll("[data-i18n]");
for (const element of elements) element.dataset.english = element.textContent.trim();

function setLanguage(language) {
  document.documentElement.lang = language;
  for (const element of elements) {
    element.textContent = language === "ko" ? (korean[element.dataset.i18n] ?? element.dataset.english) : element.dataset.english;
  }
  const portrait = document.querySelector(".portrait-frame img");
  if (portrait) portrait.alt = language === "ko" ? "권태욱의 사진" : "Portrait of Taewook Kwon";
  const page = document.documentElement.dataset.page;
  document.title = page === "awards"
    ? (language === "ko" ? "수상 및 대회 | 권태욱" : "Honors & Awards | Taewook Kwon")
    : page === "cv"
      ? (language === "ko" ? "이력서 | 권태욱" : "CV | Taewook Kwon")
    : page === "projects"
      ? (language === "ko" ? "프로젝트 | 권태욱" : "Projects | Taewook Kwon")
      : (language === "ko" ? "권태욱 | 디지털 포렌식" : "Taewook Kwon | Digital Forensics");
  document.querySelector(".header-controls nav").setAttribute("aria-label", language === "ko" ? "페이지" : "Pages");
  document.querySelector(".profile-links")?.setAttribute("aria-label", language === "ko" ? "외부 프로필" : "External profiles");
  toggle.setAttribute("aria-label", language === "ko" ? "EN / KO, 영어로 전환" : "EN / KO, switch to Korean");
  toggle.setAttribute("aria-pressed", String(language === "ko"));
}

let savedLanguage = "ko";
try {
  const preference = localStorage.getItem("portfolio-language-preference");
  if (preference === "en" || preference === "ko") savedLanguage = preference;
} catch { /* Storage may be disabled. */ }
setLanguage(savedLanguage);
toggle.addEventListener("click", () => {
  const language = document.documentElement.lang === "ko" ? "en" : "ko";
  setLanguage(language);
  try { localStorage.setItem("portfolio-language-preference", language); } catch { /* Storage may be disabled. */ }
});
