const korean = {
  "Skip to content": "본문으로 건너뛰기",
  "Blog": "블로그",
  "CV (EN)": "이력서 (KO)",
  "About": "소개",
  "I am a student at Gyeongbuk Software Meister High School.": "경북소프트웨어마이스터고등학교에 재학 중인 권태욱입니다.",
  "I build tools for digital investigations and study the traces left by software and security incidents. My work spans memory forensics, cross-source evidence analysis, and vulnerability research.": "디지털 수사를 돕는 도구를 만들고 소프트웨어와 보안 사고가 남긴 흔적을 분석합니다. 메모리 포렌식, 여러 출처의 증거 분석, 취약점 연구를 중심으로 작업합니다.",
  "Selected work": "주요 프로젝트",
  "VioletLoop": "VioletLoop",
  "Purple-team research · Local simulation · 2026": "퍼플팀 연구 · 로컬 시뮬레이션 · 2026",
  "A local workbench for synthetic purple-team exercises. Separate Red and Blue agents act in fictional scenarios while an independent judge records detections, misses, false positives, and missing telemetry. An event graph links decisions to evidence; fixed-input retests show how Blue's decisions change. In one 10-case synthetic evaluation, the tested local Ollama Blue model detected 37 of 38 testable turns versus 20 of 38 for the deterministic baseline, with 6 versus 0 false positives. VioletLoop does not connect to live targets or a SIEM.": "가상 퍼플팀 훈련을 위한 로컬 워크벤치입니다. Red·Blue 에이전트를 분리하고 독립 판정기가 탐지, 미탐, 오탐, 수집되지 않은 텔레메트리를 기록합니다. 이벤트 그래프로 판단 근거를 추적하고, Red 계획과 증거를 고정한 재시험으로 Blue 판단의 변화를 비교합니다. 한 차례의 10개 가상 사례 평가에서 테스트한 로컬 Ollama Blue 모델은 관측 가능한 38개 턴 중 37개를 탐지했고 결정적 기본 에이전트는 20개를 탐지했지만, 오탐은 각각 6건과 0건이었습니다. 실제 호스트나 SIEM에는 연결하지 않습니다.",
  "Validation results": "검증 결과",
  "Post-Quantum DNSSEC Validation Path Analysis": "양자내성 DNSSEC 검증 경로 분석",
  "Security research · DNSSEC validation · 2026": "보안 연구 · DNSSEC 검증 · 2026",
  "Built an evidence-first CLI to examine ML-DSA-44 DNSSEC validation. In public-zone tests, PowerDNS Recursor 5.5 RC1 returned NOERROR + AD for a valid PQ signature and SERVFAIL for an invalid one; 10 sampled root-to-test-zone chain links passed independent verification. A direct iterative run without a recursive forwarder produced 19 new upstream queries and one DNSSEC validation after a target-subtree cache wipe. In a separate local mixed-signature lab, all three cases with at least one valid signature returned NOERROR + AD, while both double-failure cases returned SERVFAIL. Packet captures, logs, and independent signature checks support these observations.": "ML-DSA-44 DNSSEC 검증을 분석하는 증거 중심 CLI를 개발했습니다. 공개 테스트 존 실험에서 PowerDNS Recursor 5.5 RC1은 유효한 PQ 서명에 NOERROR + AD, 무효한 PQ 서명에 SERVFAIL을 반환했고, 루트부터 테스트 존까지 수집한 체인 10개 링크가 독립 검증에 통과했습니다. 재귀 포워더 없는 직접 질의 실험에서 대상 존의 캐시를 지운 뒤 상위 질의 19건과 DNSSEC 검증 1건이 새로 발생했습니다. 별도의 로컬 혼합 서명 실험에서는 유효 서명이 하나 이상인 3개 사례가 NOERROR + AD, 모두 유효하지 않은 2개 사례가 SERVFAIL이었습니다. 패킷·로그와 독립 서명 검증 결과를 함께 보관했습니다.",
  "OSINT Pinboard": "OSINT Pinboard",
  "Individual project · OSINT investigations · 2026": "개인 프로젝트 · OSINT 조사 · 2026",
  "A local investigation workspace that connects photos with public-source clues by case. It extracts EXIF and OCR data, collects place and profile candidates, and supports optional image geolocation comparisons. The web UI, CLI, and REST API preserve sources, evidence, and review decisions for each finding.": "사진과 공개 출처의 단서를 사건별로 연결하는 로컬 OSINT 조사 도구입니다. EXIF·OCR 정보를 추출하고 장소·프로필 후보를 수집하며, 선택형 이미지 위치 추정 모델을 비교합니다. 웹 작업 공간·CLI·REST API에서 각 후보의 출처, 근거와 검토 결과를 관리합니다.",
  "Tesla LTE Packet Forensics": "테슬라 LTE 패킷 포렌식",
  "Independent analysis · Network forensics · 2026": "개인 분석 · 네트워크 포렌식 · 2026",
  "I analyzed public LTE data-plane and control-plane captures from a Tesla security study with TShark. The report traces the last visible vehicle-originated packet, 75 later inbound frames, a TCP stream with no recorded ACK for 95.474 seconds, and registration and detach events.": "TShark로 테슬라 LTE 보안 연구의 공개 데이터면·제어면 캡처를 분석했습니다. 마지막으로 관측된 차량 발신 패킷, 이후 차량으로 향한 75개 프레임, 한 TCP 연결의 95.474초 ACK 미관측, 등록·해제 절차를 추적했습니다.",
  "Team project · Memory forensics": "팀 프로젝트 · 메모리 포렌식",
  "A Volatility 3 plugin for finding MCP and JSON-RPC message candidates in Windows and Linux memory images. It preserves the original bytes, process ID, virtual address, and hash so an analyst can verify each finding; a recovered message alone does not prove transmission.": "Windows와 Linux 메모리 이미지에서 MCP 및 JSON-RPC 메시지 후보를 찾는 Volatility 3 플러그인입니다. 원본 바이트, 프로세스 ID, 가상 주소와 해시를 보존해 결과를 검증할 수 있습니다. 메모리에서 발견된 메시지만으로 실제 전송을 단정하지 않습니다.",
  "GitHub & validation": "GitHub · 검증 자료",
  "Project page": "프로젝트 소개",
  "Individual project · Browser memory research": "개인 프로젝트 · 브라우저 메모리 연구",
  "A Volatility 3 plugin that extracts URL and v3 .onion strings from selected processes in Windows and Linux RAM images. Controlled browser captures show why a string in memory must not be treated as proof that a page was visited.": "Windows와 Linux RAM 이미지의 선택한 프로세스에서 URL과 v3 .onion 문자열을 추출하는 Volatility 3 플러그인입니다. 통제된 브라우저 실험을 통해 메모리의 문자열이 실제 방문의 증거가 될 수 없음을 보여줍니다.",
  "GitHub & research results": "GitHub · 연구 결과",
  "Individual project · Security automation": "개인 프로젝트 · 보안 자동화",
  "A security research framework for organizing candidate findings, scoped local validation, release monitoring, and disclosure reports. Programs and observation sessions require explicit approval; its Scout stage ranks proposals from existing evidence without sending external requests.": "취약점 후보 정리, 승인 범위 내 로컬 검증, 릴리스 추적과 제보 보고서를 지원하는 보안 연구 프레임워크입니다. 프로그램과 관찰 세션은 명시적 승인을 거치며, Scout 단계는 외부 요청 없이 기존 증거로 후보의 우선순위를 정합니다.",
  "GitHub & documentation": "GitHub · 문서",
  "Team project · Digital forensics": "팀 프로젝트 · 디지털 포렌식",
  "An integrated workspace for evidence registration, file system and Windows artifact analysis, search, timelines, reporting, and integrity management. I designed the overall architecture and developed the core analysis engine.": "증거 등록, 파일시스템과 Windows 아티팩트 분석, 검색, 타임라인, 보고서 작성, 무결성 관리를 한 환경에서 수행하는 도구입니다. 전체 구조를 설계하고 핵심 분석 엔진을 개발했습니다.",
  "Pack2TheRoot Analysis": "Pack2TheRoot 취약점 분석",
  "Vulnerability analysis · 2026": "취약점 분석 · 2026",
  "An analysis of PackageKit's Pack2TheRoot local privilege escalation. I traced the transaction flag and authorization race through the vulnerable and patched code, reproduced the issue in a lab, and documented indicators and mitigations.": "PackageKit의 Pack2TheRoot 로컬 권한 상승 취약점을 분석했습니다. 취약·패치 코드에서 트랜잭션 플래그와 인증 경쟁 상태를 추적하고, 격리된 환경에서 재현한 뒤 침해 지표와 대응 방안을 정리했습니다.",
  "GitHub report": "GitHub 보고서",
  "Linux Forensic Scenario Analysis": "Linux 포렌식 시나리오 분석",
  "Incident analysis · 2026": "침해 사고 분석 · 2026",
  "A UAC-based incident reconstruction of a Linux worker host: shared-account SSH access, passwordless sudo, an ld.so.preload rootkit, a deleted /dev/shm payload, and outbound SSH. The payload's role as a cryptominer remains an inference from memory strings.": "UAC 아티팩트로 Linux 워커 호스트의 침해 과정을 재구성했습니다. 공유 계정 SSH 접속, 비밀번호 없는 sudo, ld.so.preload 루트킷, 삭제된 /dev/shm 페이로드와 외부 SSH 연결을 분석했습니다. 암호화폐 채굴 목적은 메모리 문자열에 근거한 추정입니다.",
  "Recognition": "수상 및 대회",
  "Awards": "수상",
  "CTF results": "CTF 성적",
  "Joint SW Meister High School Hackathon": "SW마이스터고 연합해커톤",
  "Second place · 2026": "최우수상(2위) · 2026",
  "Hyundai AutoEver White Hat Hacker Competition": "현대오토에버 화이트해커 경진대회",
  "Excellence Award, third place · 2026": "우수상(3위) · 2026",
  "ADSA+ EXPO AI & Security Convergence Ideathon": "ADSA+ EXPO AI·보안 융합 정보보호 아이디어톤",
  "Third place · 2026": "3위 · 2026",
  "Daegu–Gyeongbuk Cyberattack Defense Competition": "대구·경북 사이버공격 방어대회",
  "Finals, fifth place & Special Award · 2026": "본선 5위 · 특별상 · 2026",
  "AI Data and Information Security Alliance": "AI 데이터 정보보호 대연합",
  "Chair's Award": "의장상",
  "4th Youth IT Competition · C Programming": "제4회 청소년 IT경시대회 · C언어",
  "5th Youth IT Competition · Youth AI Data Analysis": "제5회 청소년 IT경시대회 · 청소년 인공지능 데이터분석",
  "Gold Medal · 2025": "금상 · 2025",
  "RCE CTF Defense Competition": "RCE CTF 해킹 방어전",
  "Honorable Mention · 2025": "장려상 · 2025",
  "Hackastra CTF Qualifier": "Hackअस्त्र CTF 예선",
  "10th · Finals qualified": "10위 · 본선 진출",
  "Daegu–Gyeongbuk Cyberattack Defense Qualifier": "대구·경북 사이버공격 방어대회 예선",
  "8th": "8위",
  "2026 Cyber Guardians CMX CTF Qualifier": "2026 사이버가디언즈 CMX CTF 예선",
  "13th · Finals qualified": "13위 · 본선 진출",
  "5th": "5위",
  "12th": "12위",
  "22nd": "22위",
  "28th": "28위",
  "56th": "56위",
  "69th": "69위",
  "166th": "166위",
  "294th": "294위",
  "296th": "296위",
  "370th": "370위",
  "Vulnerability reports": "취약점 제보",
  "Four HSPACE/FORGE reports were formally received by the security team. Their validity and severity assessments are still in progress.": "HSPACE/FORGE 관련 제보 4건이 보안팀에 공식 접수되었습니다. 유효성과 심각도 평가는 아직 진행 중입니다.",
  "Team invitation code exposure": "팀 초대코드 외부 전송에 따른 정보 노출",
  "Visitor public IP exposure": "방문자 공인 IP 정보 노출",
  "Missing server-side authorization check": "서버 측 기능 권한 검증 누락",
  "JWT token type validation and authentication bypass": "JWT 토큰 타입 검증 미흡에 따른 인증 우회",
  "I also reported production source map exposure through Bugcrowd VDP and the Flourish program. The Flourish report was triaged as P5 Informational.": "Bugcrowd VDP와 Flourish 프로그램에도 프로덕션 소스맵 노출을 제보했습니다. Flourish 제보는 P5 Informational로 분류되었습니다.",
  "Notion portfolio": "노션 포트폴리오"
};

const translatable = document.querySelectorAll(
  ".skip-link, .site-header nav a, main h2, main h3, main p, main a, main li span, .site-footer a"
);
const toggle = document.getElementById("language-toggle");

function setLanguage(language) {
  document.documentElement.lang = language;
  translatable.forEach((element) => {
    const english = element.dataset.english ?? element.textContent.trim();
    element.dataset.english = english;
    element.textContent = language === "ko" ? (korean[english] ?? english) : english;
  });
  document.querySelector(".portrait-frame img").alt =
    language === "ko" ? "권태욱의 사진" : "Portrait of Taewook Kwon";
  document.getElementById("cv-link").href = language === "ko"
    ? "./assets/Taewook_Kwon_CV_KO_2026-12-07.pdf"
    : "./assets/Taewook_Kwon_CV_EN_2026-12-07.pdf";
  document.title = language === "ko"
    ? "권태욱 | 디지털 포렌식"
    : "Taewook Kwon | Digital Forensics";
  toggle.setAttribute("aria-label", language === "ko" ? "Switch to English" : "Switch to Korean");
  toggle.setAttribute("aria-pressed", String(language === "ko"));
  try { localStorage.setItem("portfolio-language", language); } catch {}
}

let savedLanguage = "en";
try { savedLanguage = localStorage.getItem("portfolio-language") === "ko" ? "ko" : "en"; } catch {}
setLanguage(savedLanguage);
toggle.addEventListener("click", () => {
  setLanguage(document.documentElement.lang === "en" ? "ko" : "en");
});
