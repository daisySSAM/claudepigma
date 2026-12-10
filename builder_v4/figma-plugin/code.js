// AX 사례집 v4 빌더 (H13) — Figma 플러그인 (figma API만 사용)
// 사례 1건 = 1페이지(A4 595×842), 2026-12-10 13차 업데이트
//   · 원천: ../../01_AX사례집_마스터원고_v1.md → tools/build.py가 DATA 블록 생성
//   · 회의록(2026-12-09) 반영: 운영 플로우 4단계 삭제 · 3자 미팅 앞단 1p · 한 문장 포맷 · 규모/툴 환경 표기
//   · 사례 페이지: 헤드라인(AS-IS→TO-BE) · 한 문장 · ① 요약 · ② 페인포인트 · ③ 배운 것 · ④ 만든 것과 현장
//   · 'AX 실행 프레임 4단계' 페이지 → '툴 환경으로 찾기'(보안 환경별 사례)로 교체

// ───────────────────────── 1. 상수 (04_design_tokens.json 그대로) ─────────────────────────
const TOKENS = {
  "meta": {
    "name": "AX 사례집 v4 디자인 토큰 (1페이지판)",
    "unit": "pt (Figma px 1:1)",
    "source": "01_story_structure.md, 02_info_design.md, slide-layout-patterns(인쇄 환산)",
    "note": "primary는 에이블런 브랜드 컬러 미제공으로 임시값 — 확인 필요"
  },
  "page": { "width": 595, "height": 842, "bleed": 9 },
  "grid": {
    "columns": 12,
    "gutter": 10,
    "margin": { "top": 56, "bottom": 56, "x": 50 },
    "contentWidth": 495,
    "baseline": 4,
    "runningHeadY": 26,
    "runningRuleY": 40,
    "folioY": 808
  },
  "frameLayout": {
    "pageSpacing": 36,
    "rowSpacing": 120,
    "perRow": 8,
    "offsetFromExisting": 200
  },
  "color": {
    "paper": "#FFFFFF",
    "ink": "#1A1D24",
    "body": "#4F5563",
    "muted": "#8A909C",
    "line": "#E3E6EB",
    "surface": "#F3F4F6",
    "primary": "#2346C8",
    "primaryTint1": "#E8ECFA",
    "primaryTint2": "#BCC8F1",
    "primaryTint3": "#7C93E2",
    "flag": "#D62839",
    "photo": "#D5D9E0",
    "section": {
      "01": { "base": "#D9583A", "tint": "#FBEAE4", "on": "#FFFFFF" },
      "02": { "base": "#2F5FA7", "tint": "#E7EEF8", "on": "#FFFFFF" },
      "03": { "base": "#138A72", "tint": "#E2F3EE", "on": "#1A1D24" },
      "04": { "base": "#7A55B0", "tint": "#EFE9F7", "on": "#FFFFFF" },
      "05": { "base": "#B07D12", "tint": "#F6EEDA", "on": "#1A1D24" }
    }
  },
  "font": {
    "family": "Noto Sans KR",
    "fallback": "Inter",
    "styles": { "regular": "Regular", "medium": "Medium", "bold": "Bold" }
  },
  "type": {
    "cover": { "size": 54, "lineHeight": 62, "style": "bold", "tracking": -1.5 },
    "display": { "size": 40, "lineHeight": 48, "style": "bold", "tracking": -1 },
    "number": { "size": 56, "lineHeight": 58, "style": "bold", "tracking": -2 },
    "h1": { "size": 26, "lineHeight": 34, "style": "bold", "tracking": -0.5 },
    "h2": { "size": 16, "lineHeight": 22, "style": "bold", "tracking": -0.2 },
    "h3": { "size": 11.5, "lineHeight": 16.5, "style": "bold", "tracking": 0 },
    "lead": { "size": 12, "lineHeight": 19, "style": "medium", "tracking": -0.2 },
    "body": { "size": 10.5, "lineHeight": 17, "style": "regular", "tracking": 0 },
    "small": { "size": 9.5, "lineHeight": 15, "style": "regular", "tracking": 0 },
    "smallBold": { "size": 9.5, "lineHeight": 15, "style": "bold", "tracking": 0 },
    "table": { "size": 9, "lineHeight": 13.5, "style": "regular", "tracking": 0 },
    "caption": { "size": 8.5, "lineHeight": 12.5, "style": "regular", "tracking": 0 },
    "label": { "size": 8, "lineHeight": 11.5, "style": "bold", "tracking": 0.6 },
    "quote": { "size": 13.5, "lineHeight": 21, "style": "medium", "tracking": -0.2 },
    "divNumber": { "size": 120, "lineHeight": 120, "style": "bold", "tracking": -4 }
  },
  "space": { "xxs": 4, "xs": 8, "sm": 12, "md": 16, "lg": 24, "xl": 32, "xxl": 48 },
  "radius": { "card": 6, "chip": 3 },
  "stroke": { "hair": 0.5, "rule": 1, "accent": 3 },
  "table": { "padX": 7, "padY": 4.5, "headFill": "surface", "rule": "line" },
  "chart": { "barHeight": 12, "barGap": 7, "labelWidth": 122 }
};


// <<DATA:BEGIN>> — tools/build.py가 01_AX사례집_마스터원고_v1.md에서 생성. 직접 고치지 말고 원고를 고친 뒤 build.py를 다시 실행하세요.
const SECTIONS = [
 {
  "code": "01",
  "name": "유통 · 식품 · 소비재",
  "intro1": "리뷰와 SNS 반응이 매출로 바로 이어지는 산업입니다.",
  "intro2": "마케팅·디자인·상품기획 담당자가 리뷰를 읽고, 기획안과 시안을 빨리 내야 하는 과정 의뢰가 가장 많습니다.",
  "requests": [
   [
    "리뷰·VOC 분석에서 카피·시안까지",
    "그룹세브코리아 · 비알코리아"
   ],
   [
    "회사가 허용한 툴로 디자인 시안·업무 에이전트 만들기",
    "닥터자르트 · 랄프로렌코리아"
   ],
   [
    "트렌드 데이터로 신제품·식단 기획",
    "롯데중앙연구소 · CJ프레시웨이"
   ],
   [
    "경영 데이터 분석 프로젝트",
    "SK네트웍스"
   ]
  ]
 },
 {
  "code": "02",
  "name": "제조 · 건설 · 물류",
  "intro1": "같은 회사 안에서도 R&D·영업·관리·현장이 다루는 문서와 데이터가 모두 다른 산업입니다.",
  "intro2": "전사 기초 과정을 연 뒤 직무별 심화로 이어 가는 연속 의뢰가 가장 많습니다.",
  "requests": [
   [
    "전사 임직원 생성형 AI 실무",
    "경농 · 동아쏘시오홀딩스 · 현대엘리베이터 · 티오케이첨단재료"
   ],
   [
    "직무 흐름 그대로의 실습 (영업·R&D)",
    "풍산 · 한화글로벌"
   ],
   [
    "보고서·엑셀·공정 데이터 자동화",
    "삼화에이스 · 보림토건 · AK홀딩스"
   ],
   [
    "리더·실무자의 AI 과제 찾기",
    "서연이화 · 이수그룹"
   ]
  ]
 },
 {
  "code": "03",
  "name": "금융 · 보험",
  "intro1": "숫자 하나가 틀리면 안 되는 산업입니다.",
  "intro2": "데이터 정제·시각화 보고서, 신입사원 기본기, 사내망 안에서만 돌아가는 대시보드처럼 정확성과 보안을 같이 챙기는 과정이 중심입니다.",
  "requests": [
   [
    "뉴스 모니터링 자동화와 사내망 대시보드",
    "농협경제지주"
   ],
   [
    "신입사원 ChatGPT 보고서 기본기",
    "한화생명"
   ],
   [
    "엑셀 피벗·차트로 설득하는 보고서",
    "AIA생명"
   ]
  ]
 },
 {
  "code": "04",
  "name": "IT · 서비스",
  "intro1": "프로젝트가 동시에 여러 개 돌아가 이메일·주간보고·제안 자료가 계속 쌓이는 산업입니다.",
  "intro2": "바로 복사해 쓰는 템플릿과 에이전트 자동화 실습을 원합니다.",
  "requests": [
   [
    "AI 에이전트로 CX 분석 자동화",
    "하이브랩"
   ],
   [
    "이메일·주간보고·WBS 자동화",
    "코엑스"
   ],
   [
    "고객 미팅 소재·사업 아이디어 프롬프트",
    "HPE"
   ]
  ]
 },
 {
  "code": "05",
  "name": "공공 · 교육 · 연구 · 비영리",
  "intro1": "허용된 툴과 보안 기준이 먼저 정해져 있는 현장입니다.",
  "intro2": "공문·보고서·안내문처럼 반복 문서를 줄이는 과정에서 시작해, 역량진단 뒤 수준별 과정으로 넓히는 경우가 많습니다.",
  "requests": [
   [
    "공문·보고서·안내문 반복 작성 줄이기",
    "한국가스기술공사 · KAIST · 대교홀딩스"
   ],
   [
    "사내 MS Copilot만으로 오피스 자동화",
    "한국산업단지공단"
   ],
   [
    "업무 규정 응답 GPTs·멀티 AI 비교",
    "초록우산"
   ],
   [
    "역량진단 기반 수준별 과정",
    "울산과학기술원"
   ],
   [
    "예비 교원 수업 설계 도구",
    "중앙대학교"
   ]
  ]
 }
];
const CASES = [
 {
  "no": 1,
  "sec": "01",
  "name": "그룹세브코리아",
  "headline": "리뷰를 손으로 모으던 마케터가, 카피와 썸네일 시안까지 직접 뽑았습니다",
  "lead": "ChatGPT·Canva로 마케팅 담당자 15명에게 리뷰 분석부터 카피·썸네일 제작까지 가르친 교육",
  "leadTools": "ChatGPT·Canva",
  "company": "테팔을 운영하는 프랑스 주방·생활가전 기업 그룹세브의 한국 법인",
  "target": "마케팅 직무 담당자",
  "size": "15명 · 2024.11",
  "tocTarget": "마케팅 직무 담당자 · 15명",
  "tools": "ChatGPT, Canva",
  "toolsShort": "ChatGPT, Canva",
  "env": "범용 생성형 AI",
  "envDetail": "공개된 온라인 리뷰로 실습",
  "problem": "온라인 채널 리뷰·VOC를 사람이 직접 모아 정리했습니다. 정리가 끝나도 타깃별 메시지와 홍보 썸네일로 이어 붙이는 데 다시 손이 많이 갔습니다.",
  "ask": "리뷰에서 타깃과 키메시지를 뽑고, 썸네일까지 한 번에 끝내는 실습",
  "courseTitle": "생성형 AI 마케팅 실무 워크숍",
  "curriculum": [
   "마케터용 프롬프트 설계",
   "구매량 데이터 분석",
   "네이버 리뷰·VOC 분석 실습",
   "타깃 시장 설정",
   "키메시지·제품 네이밍 도출",
   "프로모션 썸네일 직접 제작"
  ],
  "outputs": [
   "소비자 리뷰·VOC 분석 리포트",
   "타깃별 키메시지 기획안",
   "바로 쓰는 썸네일·프로모션 이미지 시안"
  ],
  "metric": "",
  "comment": "툴 기능 설명은 줄이고, 실제 제품 리뷰를 읽어 카피와 썸네일까지 가는 마케터의 하루 순서대로 실습했습니다. 수강생 모두 결과물 3종을 들고 돌아갔습니다.",
  "review": "AI 기반 분석을 통해 소비자 인사이트를 보다 깊이 이해할 수 있는 계기가 되었습니다.",
  "reviewIsQuote": true
 },
 {
  "no": 2,
  "sec": "01",
  "name": "닥터자르트",
  "headline": "시안 탐색이 오래 걸리던 디자이너가, 사내 승인 툴로 스타일별 시안을 한 번에 뽑았습니다",
  "lead": "MS Copilot·Adobe Firefly로 디자인 직무 25명에게 브랜드 시안 탐색 시간을 줄이는 작업법을 가르친 교육",
  "leadTools": "MS Copilot·Adobe Firefly",
  "company": "에스티로더 그룹에 합류한 글로벌 스킨케어 브랜드 (2005년 설립)",
  "target": "디자인 직무",
  "size": "25명 · 2024.11~12",
  "tocTarget": "디자인 직무 · 25명",
  "tools": "MS Copilot, Adobe Firefly",
  "toolsShort": "MS Copilot, Adobe Firefly",
  "env": "MS 365 Copilot 사내 환경",
  "envDetail": "회사가 승인한 툴만 포토샵 작업에 연결",
  "problem": "브랜드 톤에 맞는 시안을 여러 스타일로 탐색하는 초기 단계가 오래 걸렸습니다. 사내에서 승인한 AI 툴을 기존 포토샵 작업 어디에 끼워 넣을지 기준도 없었습니다.",
  "ask": "Copilot 프롬프트와 Firefly를 묶어 디자인 시안을 빠르게 뽑는 작업 순서",
  "courseTitle": "Copilot & Firefly 디자인 워크플로우",
  "curriculum": [
   "디자인 실무용 Copilot 이해",
   "Copilot 비주얼 프롬프트 설계",
   "Adobe Firefly 이미지 생성",
   "기존 이미지 툴과 생성형 툴의 차이",
   "Copilot 결과를 시안에 적용하기",
   "피드백 반영해 결과물 다듬기"
  ],
  "outputs": [
   "AI로 만든 브랜드 이미지 시안",
   "프롬프트를 바꿔 뽑은 스타일별 디자인 제안",
   "포토샵과 AI를 합친 최종 편집물"
  ],
  "metric": "",
  "comment": "디자이너가 쓰던 포토샵 작업 순서는 그대로 두고, 시안 탐색 단계에만 Copilot과 Firefly를 붙였습니다. 새 툴을 배우는 부담 없이 탐색 시간을 줄이는 데 집중했습니다.",
  "review": "AI 활용법을 익히니 디자인 퀄리티와 작업 속도가 모두 향상됐어요!",
  "reviewIsQuote": true
 },
 {
  "no": 3,
  "sec": "01",
  "name": "롯데중앙연구소",
  "headline": "연구원의 감에 기대던 신제품 콘셉트, 소셜 데이터 근거를 붙여 PoC 기획서로 냈습니다",
  "lead": "ChatGPT·썸트렌드로 식품연구원 20명에게 소셜 데이터로 신제품 PoC 기획서를 쓰는 법을 가르친 교육",
  "leadTools": "ChatGPT·썸트렌드",
  "company": "롯데그룹 식품 연구개발 기관 (1983년 설립)",
  "target": "식품연구원 (연구개발·기획)",
  "size": "20명 · 2024.11",
  "tocTarget": "식품연구원 · 20명",
  "tools": "ChatGPT, 썸트렌드",
  "toolsShort": "ChatGPT, 썸트렌드",
  "env": "범용 생성형 AI + 소셜 빅데이터 분석 툴",
  "envDetail": "",
  "problem": "신제품 콘셉트를 정할 때 연구원 개인의 경험과 감각 비중이 컸습니다. 소셜 데이터에 나타난 소비자 반응을 R&D 개념검증(PoC) 기획서까지 이어 쓰는 방법이 없었습니다.",
  "ask": "소셜 데이터 시장 조사부터 PoC 기획서 작성까지 한 번에 이어지는 R&D 워크숍",
  "courseTitle": "데이터·AI 식품 R&D 아이디어 워크숍",
  "curriculum": [
   "ChatGPT로 식품 시장 조사·데이터 분석",
   "썸트렌드로 소비자 트렌드 읽기",
   "데이터 근거로 신제품 아이디어 내기",
   "ChatGPT로 R&D PoC 작성",
   "분석 결과를 제품 기획에 반영"
  ],
  "outputs": [
   "신제품 기획서와 PoC 초안",
   "소셜 데이터 소비자 트렌드 리포트",
   "R&D 프로세스 개선 아이디어"
  ],
  "metric": "",
  "comment": "소셜 데이터에서 읽은 소비자 반응을 실제 연구 과제로 옮기는 데 시간을 썼습니다. 연구원들은 팀 회의에 바로 올릴 수 있는 기획서와 PoC를 직접 완성했습니다.",
  "review": "기존의 감각적 접근이 아니라 데이터 기반으로 소비자 트렌드를 분석하는 법을 배울 수 있어 유익했습니다.",
  "reviewIsQuote": true
 },
 {
  "no": 4,
  "sec": "01",
  "name": "비알코리아",
  "headline": "공통 과정으론 안 맞던 마케팅·법무·매장 SV, 직군별 실제 문서로 따로 실습했습니다",
  "lead": "뤼튼·Firefly·Midjourney·ChatGPT로 마케팅·법무·매장 SV 약 190명에게 직군별 AI 실무를 가르친 교육",
  "leadTools": "뤼튼·Firefly·Midjourney·ChatGPT",
  "company": "던킨·배스킨라빈스를 운영하는 외식 프랜차이즈 기업",
  "target": "임원 · 실무진 · 팀장 · 매장 SV (마케팅·디자인·법무)",
  "size": "누적 약 190명 · 3회 (2024.5~6 100명 · 2025.7 30명 · 2025.11~12 60명)",
  "tocTarget": "임원 · 실무진 · 팀장 · 매장 SV · 190명 · 3회",
  "tools": "뤼튼, Adobe Firefly, Bing, Midjourney, ChatGPT",
  "toolsShort": "뤼튼, Adobe Firefly, Bing, Midjourney, ChatGPT",
  "env": "범용 생성형 AI",
  "envDetail": "직군별로 툴을 나눠 배정",
  "problem": "마케팅은 타깃팅과 시즌 비주얼, 법무는 NDA·계약서 검토, 매장 SV는 보고서와 점주 안내문을 다룹니다. 직군마다 문서가 달라 공통 과정 하나로는 현업에 붙지 않았습니다.",
  "ask": "마케팅·디자인·법무·매장 SV가 각자 바로 쓰는 직군별 실습",
  "courseTitle": "직군별 생성형 AI 과정",
  "curriculum": [
   "사용자 관점으로 문제 정의하기",
   "생성형 AI 종류와 직군별 쓰임",
   "AI로 타깃 페르소나 정보 수집",
   "뤼튼·Firefly·Bing·Midjourney로 F&B 비주얼 실습",
   "GPT로 계약서 검토·대응안 작성",
   "매장 SV 보고서·점주 안내문 자동화"
  ],
  "outputs": [
   "고객 페르소나와 마케팅 전략안",
   "법무 문서 검토 자동화 절차",
   "Midjourney로 만든 브랜드 비주얼"
  ],
  "metric": "만족도 시의성 4.6 · 활용성 4.6 · 최종 4.4 (5점 만점)",
  "comment": "같은 회사라도 부서마다 AI를 쓰는 지점이 다릅니다. 마케팅팀은 캠페인 타깃팅과 비주얼, 법무팀은 계약서 검토를 각자 실제 문서로 실습했고, 과정은 세 차례로 이어졌습니다.",
  "review": "AI와 데이터가 이렇게 실무에 활용될 수 있는지 새롭게 깨달았습니다.",
  "reviewIsQuote": true
 },
 {
  "no": 5,
  "sec": "01",
  "name": "랄프로렌코리아",
  "headline": "외부 AI는 막혀 있어도, 사내 Copilot Studio만으로 업무 문의 에이전트를 끝까지 만들었습니다",
  "lead": "MS Copilot Studio로 임직원 30명에게 업무지원 에이전트를 직접 만들고 검증하는 법을 가르친 교육",
  "leadTools": "MS Copilot Studio",
  "company": "1967년 설립된 글로벌 프리미엄 라이프스타일·패션 브랜드의 한국 법인",
  "target": "실무자",
  "size": "30명 · 2026.09",
  "tocTarget": "실무자 · 30명",
  "tools": "MS Copilot (Copilot Studio)",
  "toolsShort": "MS Copilot",
  "env": "MS 365 Copilot 사내 환경",
  "envDetail": "본사 보안 정책상 외부 AI 사용 제한",
  "problem": "본사 보안 정책으로 외부 AI 툴을 쓸 수 없었습니다. 같은 업무 문의가 반복되는데, 사내 지식을 찾아 답해 주는 에이전트를 실무자가 직접 만들고 검증할 방법이 없었습니다.",
  "ask": "Copilot Studio로 에이전트를 만들고, 사내 지식 연동과 응답 품질 테스트까지 끝내는 과정",
  "courseTitle": "Copilot Studio 업무지원 에이전트 제작",
  "curriculum": [
   "Copilot Studio 이해와 에이전트 설계",
   "에이전트 제작과 사내 지식 연동",
   "응답 품질 테스트·오류 진단",
   "품질 개선과 현업 적용 시나리오"
  ],
  "outputs": [
   "직무별 업무지원 Copilot 에이전트 시제품",
   "지식 연동·응답 품질 진단 체크표",
   "현업 배포 시나리오"
  ],
  "metric": "",
  "comment": "\"회사가 허용한 툴만으로 에이전트를 만들 수 있나요?\"라는 질문에 답한 과정입니다. 설계부터 응답 오류 진단까지 실무자가 혼자 끝낼 수 있게 4단계로 나눴습니다.",
  "review": "사내 보안 정책으로 후기 원문 비공개 — 에이블런 공통 현장 사진 사용",
  "reviewIsQuote": false
 },
 {
  "no": 6,
  "sec": "01",
  "name": "CJ프레시웨이",
  "headline": "건강 상태·선호·제한 조건을 하나씩 맞추던 식단 기획, 프롬프트 한 장으로 정리했습니다",
  "lead": "ChatGPT·Gamma로 실무자 30명에게 고객 조건별 식단·레시피 기획과 제안 자료 제작을 가르친 교육",
  "leadTools": "ChatGPT·Gamma",
  "company": "CJ그룹 식자재 유통·푸드서비스 기업 (1999년 설립)",
  "target": "실무자",
  "size": "30명 · 2024.08",
  "tocTarget": "실무자 · 30명",
  "tools": "ChatGPT, Gamma",
  "toolsShort": "ChatGPT, Gamma",
  "env": "범용 생성형 AI",
  "envDetail": "",
  "problem": "고객의 건강 상태·선호도·식단 제한 조건을 하나씩 반영해 식단과 레시피를 짜고, 다시 제안 슬라이드로 옮기는 데 시간이 많이 들었습니다.",
  "ask": "프롬프트 설계법을 익혀 고객 조건별 식단·레시피 기획에 바로 쓰는 실습",
  "courseTitle": "ChatGPT & Gamma 식단·레시피 기획 실습",
  "curriculum": [
   "현업 사례로 보는 생성형 AI",
   "원하는 결과를 얻는 프롬프트 작성",
   "생성형 AI 이미지 만들기",
   "건강·선호·제한 조건별 식단 설계",
   "개인 취향 반영 레시피 개발"
  ],
  "outputs": [
   "고객 조건별 맞춤 식단 기획 보고서",
   "개인 취향 반영 레시피 초안",
   "Gamma로 만든 고객 제안 슬라이드"
  ],
  "metric": "",
  "comment": "복잡한 영양·선호 조건을 프롬프트 항목으로 나눠 넣는 연습을 반복했습니다. 마지막에는 Gamma로 고객 제안 슬라이드까지 만들었습니다.",
  "review": "AI를 활용해 이렇게 업무 효율을 높일 수 있을 줄 몰랐어요. 식단 기획에도 적극 활용해보고 싶습니다!",
  "reviewIsQuote": true
 },
 {
  "no": 7,
  "sec": "01",
  "name": "SK네트웍스",
  "headline": "코딩도 통계도 낯선 경영관리 실무자가, 사업 데이터를 직접 분석해 보고서로 발표했습니다",
  "lead": "GPTs·Python·Power BI로 경영관리 실무자 30명에게 데이터 수집부터 EDA 분석·발표까지 가르친 교육",
  "leadTools": "GPTs·Python·Power BI",
  "company": "트레이딩·ICT·모빌리티 사업을 하는 SK그룹 계열사",
  "target": "경영관리 실무자 (핵심인재)",
  "size": "30명 · 2회 (2024.3~6 · 2024.9~12)",
  "tocTarget": "경영관리 실무자 · 30명 · 2회",
  "tools": "ChatGPT (GPTs), Python, Power BI, Power Automate",
  "toolsShort": "ChatGPT, Python, Power BI, Power Automate",
  "env": "데이터·자동화 툴",
  "envDetail": "생성형 AI로 코딩 장벽을 낮춤",
  "problem": "비전공 경영관리 실무자가 사업 데이터를 모으고 다듬어 탐색적 분석(EDA)을 거쳐 보고서와 발표 자료로 만들어야 했는데, 코딩과 통계에서 막혔습니다.",
  "ask": "데이터 분석 순서를 익혀 실제 경영 현안을 푸는 프로젝트형 과정",
  "courseTitle": "경영관리 실무자를 위한 AI·데이터 분석 과정",
  "curriculum": [
   "데이터 분석 개론",
   "AI 툴 이해와 GPTs 실습",
   "데이터 수집·전처리·시각화",
   "기초 통계와 탐색적 데이터 분석(EDA)",
   "최종 프로젝트 발표와 피드백"
  ],
  "outputs": [
   "데이터 근거를 붙인 경영 분석 보고서",
   "실제 사례 문제 해결 프로젝트 발표",
   "AI 툴 업무 자동화 아이디어"
  ],
  "metric": "",
  "comment": "데이터 수집부터 통계 해석까지 실무자가 직접 손으로 해 보게 했습니다. 상·하반기 두 기수 모두 실제 사례를 분석해 최종 발표까지 마쳤습니다.",
  "review": "데이터 기반 사고방식이 중요하다는 걸 다시 한번 깨달았습니다.",
  "reviewIsQuote": true
 },
 {
  "no": 8,
  "sec": "02",
  "name": "경농",
  "headline": "시장 자료를 손으로 모아 요약하던 일, ChatGPT와 웹크롤링으로 신사업 기획안까지 이었습니다",
  "lead": "ChatGPT로 임직원 75명에게 농업 시장 조사와 신사업 기획안 작성을 가르친 교육",
  "leadTools": "ChatGPT",
  "company": "작물보호제·종자·스마트팜 농업 솔루션 기업 (1957년 설립)",
  "target": "임직원",
  "size": "75명 · 2025.1~2",
  "tocTarget": "임직원 · 75명",
  "tools": "ChatGPT, Excel",
  "toolsShort": "ChatGPT, Excel",
  "env": "범용 생성형 AI",
  "envDetail": "",
  "problem": "농업 시장 동향과 스마트 농업 사례를 사람이 직접 찾아 요약했습니다. 조사에 시간을 다 써서 신사업 기획으로 넘어갈 여력이 없었습니다.",
  "ask": "시장 조사·고객 대응·신사업 기획에 ChatGPT를 바로 붙이는 실습",
  "courseTitle": "ChatGPT 시장조사·업무 자동화 실습",
  "curriculum": [
   "생성형 AI 이해와 업무 활용",
   "ChatGPT 업무 자동화",
   "시장 보고서 작성·핵심 요약",
   "의사결정에 쓸 인사이트 뽑기",
   "농업 시장 조사·데이터 분석",
   "스마트 농업 사례 웹크롤링"
  ],
  "outputs": [
   "농업 시장 동향 분석 리포트",
   "ChatGPT 업무 자동화 절차",
   "신사업 기획 아이디어"
  ],
  "metric": "",
  "comment": "실습 데이터를 모두 농업 시장 자료로 바꿨습니다. 질문·답변에서 멈추지 않고 웹크롤링과 보고서 작성까지 해 보며 다음 날 쓸 수 있는 패턴을 남겼습니다.",
  "review": "AI가 농업에도 이렇게 유용하게 활용될 수 있다는 걸 알게 되었습니다.",
  "reviewIsQuote": true
 },
 {
  "no": 9,
  "sec": "02",
  "name": "동아쏘시오홀딩스",
  "headline": "\"AI는 먼 얘기\"라던 제약·바이오 임직원이, 자기 업무에 넣을 시나리오를 직접 썼습니다",
  "lead": "ChatGPT·Excel로 제약·바이오 임직원 100명에게 내 직무에 맞는 AI 활용 시나리오 짜는 법을 가르친 교육",
  "leadTools": "ChatGPT·Excel",
  "company": "동아제약·동아ST 등을 둔 제약·바이오 지주회사 (1932년 창립)",
  "target": "임직원 (마케팅 · 공통 직무)",
  "size": "100명 · 2회 (2024.10~11 · 2025.3~4)",
  "tocTarget": "임직원 · 100명 · 2회",
  "tools": "ChatGPT, Excel",
  "toolsShort": "ChatGPT, Excel",
  "env": "범용 생성형 AI",
  "envDetail": "",
  "problem": "임직원 대부분이 AI를 막연하게 느꼈고, 자기 직무 어디에 붙일지 기준이 없었습니다. 부서별 업무 개선안과 데이터 활용 방향을 직접 짜 볼 출발점이 필요했습니다.",
  "ask": "AI로 되는 일과 안 되는 일을 정확히 알고, 본인 직무 시나리오를 짜는 과정",
  "courseTitle": "전사 AI 리터러시 & 실무 시나리오 과정",
  "curriculum": [
   "AI 개념과 흐름",
   "지금 쓰이는 AI 기술",
   "AI가 잘하는 일과 한계",
   "ChatGPT 기본 사용법",
   "내 업무에 넣는 ChatGPT 시나리오",
   "프롬프트 작성 기초"
  ],
  "outputs": [
   "AI를 넣은 업무 프로세스 개선안",
   "ChatGPT 활용 사례 분석 보고서",
   "부서 데이터 활용 계획"
  ],
  "metric": "",
  "comment": "기술 용어 대신 \"내일 내 업무에 넣어 볼 한 가지\"를 쓰게 했습니다. 1차 과정 뒤 이듬해 2차 과정으로 이어졌습니다.",
  "review": "AI를 단순히 미래 기술로만 생각했는데, 실제 업무에 적용할 수 있는 방법을 배워서 유익했습니다.",
  "reviewIsQuote": true
 },
 {
  "no": 10,
  "sec": "02",
  "name": "보림토건",
  "headline": "현장 경험으로만 판단하던 공정 리스크, 통계 툴 없이 데이터로 검증했습니다",
  "lead": "ChatGPT 데이터 분석·Python으로 건설 실무자에게 공정 데이터를 통계로 검증하고 시각화하는 법을 가르친 교육",
  "leadTools": "ChatGPT 데이터 분석·Python",
  "company": "주거·상업 시설과 인프라를 시공하는 건설 기업",
  "target": "임직원 · 실무자",
  "size": "누적 45명 · 2회 (2024.10~12 20명 · 2025.3 25명)",
  "tocTarget": "임직원 · 실무자 · 45명 · 2회",
  "tools": "ChatGPT (데이터 분석), Excel, Python",
  "toolsShort": "ChatGPT, Excel, Python",
  "env": "범용 생성형 AI",
  "envDetail": "전문 통계 소프트웨어 없이 진행",
  "problem": "공정 리스크를 현장 경험과 직관으로 판단해 왔습니다. 전문 통계 툴 없이 실무자가 공정 데이터를 검증하고 보고서로 만들 방법이 필요했습니다.",
  "ask": "통계 분석과 시각화로 공정 리스크를 미리 짚어 내는 실습",
  "courseTitle": "ChatGPT 데이터 분석 공정·리스크 실습",
  "curriculum": [
   "ChatGPT 데이터 분석 기능 익히기",
   "실무 데이터로 회귀분석·가설검정",
   "보고용 데이터 시각화",
   "실제 공정 데이터 분석 실습",
   "ChatGPT 데이터 분석의 주의점"
  ],
  "outputs": [
   "건설 프로젝트 데이터 분석 리포트",
   "현장 리스크 분석 모델",
   "시각화한 공정 관리 보고서"
  ],
  "metric": "",
  "comment": "통계 툴을 써 본 적 없는 실무자도 결과를 그대로 믿지 않도록, 분석 결과를 검증하는 주의점까지 같이 다뤘습니다. 1차 과정 뒤 실무자 대상 2차 과정을 다시 열었습니다.",
  "review": "이제는 감이 아닌 데이터로 판단할 수 있을 것 같아요.",
  "reviewIsQuote": true
 },
 {
  "no": 11,
  "sec": "02",
  "name": "삼화에이스",
  "headline": "WBS 일정표와 실적 계산을 손으로 하던 엔지니어가, ChatGPT로 VBA를 짜 자동화했습니다",
  "lead": "ChatGPT·Excel VBA로 임직원 30명에게 보고서·WBS·실적표 작성과 엑셀 반복 작업 자동화를 가르친 교육",
  "leadTools": "ChatGPT·Excel VBA",
  "company": "산업용·상업용 공조 시스템 설계·공급 기업",
  "target": "임직원",
  "size": "30명 · 2024.11",
  "tocTarget": "임직원 · 30명",
  "tools": "ChatGPT, Excel VBA",
  "toolsShort": "ChatGPT, Excel VBA",
  "env": "범용 생성형 AI + 사내 엑셀",
  "envDetail": "",
  "problem": "프로젝트마다 WBS 일정표를 새로 만들고, 직군별 실적을 계산하고, 엑셀 데이터를 손으로 정리했습니다. 보고서 쓰는 시간 대부분이 이 손작업이었습니다.",
  "ask": "AI 원리를 이해하고 매일 쓰는 문서·엑셀 반복 업무에 바로 쓰는 실습",
  "courseTitle": "ChatGPT & Excel VBA 문서·실적 자동화",
  "curriculum": [
   "AI 리터러시 기본",
   "생성형 AI가 바꾸는 업무",
   "ChatGPT로 보고서 쓰기",
   "ChatGPT로 WBS 차트 만들기",
   "직군별 실적 계산·평가 분석",
   "ChatGPT로 엑셀 VBA 짜기"
  ],
  "outputs": [
   "ChatGPT로 쓴 실무 보고서",
   "프로젝트 WBS 차트와 실적 분석표",
   "엑셀 VBA 자동화 파일"
  ],
  "metric": "",
  "comment": "개발을 몰라도 ChatGPT에게 필요한 VBA를 받아 쓰는 법을 익혔습니다. 실습 파일은 각자 회사 양식으로 만들어 그대로 가져갔습니다.",
  "review": "ChatGPT를 활용한 업무 자동화 방법을 배우면서 업무 속도가 향상되었습니다!",
  "reviewIsQuote": true
 },
 {
  "no": 12,
  "sec": "02",
  "name": "서연이화",
  "headline": "AI 기대와 실제 쓸모를 못 가르던 직책자 40명, 기준을 세워 전사 330명 과정으로 넓혔습니다",
  "lead": "강의·전략형 과정으로 팀장급 직책자 40명에게 제조 현장의 AI 도입 판단 기준을 가르친 교육",
  "leadTools": "강의·전략형 과정",
  "company": "자동차 내·외장 부품 글로벌 제조 기업",
  "target": "팀장급 직책자 → 전사 임직원",
  "size": "직책자 40명 (2024.09) → 후속 전사·직무 과정 330명 · 11회 · 86시간",
  "tocTarget": "팀장급 직책자 · 330명 · 11회",
  "tools": "직책자 과정: 툴 미사용 강의형 / 후속 과정: ChatGPT, Claude, Gemini, Copilot, NotebookLM, n8n",
  "toolsShort": "강의형 → 후속 ChatGPT, Claude 외 4종",
  "env": "강의·워크숍형 → 후속 과정은 목적별 멀티 LLM",
  "envDetail": "",
  "problem": "팀장·직책자가 AI의 과장된 이야기와 실제 현업 가치를 가를 기준이 없었습니다. 그래서 전사로 교육을 넓힐 순서도 정하지 못하고 있었습니다.",
  "ask": "직책자가 AI를 둘러싼 막연한 기대와 오해를 걷어내고, 실제 적용 방향을 잡는 과정",
  "courseTitle": "리더·직책자를 위한 제조 AX 전략 과정",
  "curriculum": [
   "AI 기대 과열이 시작되고 커진 과정",
   "기술로 돈을 버는 방식의 변화",
   "비즈니스 AI의 재료: 데이터와 알고리즘",
   "AI를 두고 흔히 하는 오해",
   "산업별 AI 활용 사례",
   "비즈니스 AI 윤리"
  ],
  "outputs": [
   "AI 도입 판단 기준과 실행 계획",
   "산업별 AI 적용 사례 정리",
   "스마트 제조·예측 유지보수·품질 개선 AI 적용 후보"
  ],
  "metric": "후속 전사 과정 사후 테스트 기초 94.1점 · 보안·검증 문항 정답률 100%",
  "comment": "리더에게 필요한 건 툴 사용법보다 \"어디에 AI를 붙여야 성과가 나는가\"입니다. 스마트 제조·예측 유지보수·품질 개선 사례로 판단 기준을 세웠고, 이 기준대로 전사 기초·중급 과정이 열렸습니다.",
  "review": "AI가 단순한 기술이 아니라, 제조업 혁신을 위한 필수 요소라는 점을 깨달았습니다.",
  "reviewIsQuote": true
 },
 {
  "no": 13,
  "sec": "02",
  "name": "풍산",
  "headline": "제안서 작성과 경쟁사 분석을 따로 하던 영업 90명, 전략 수립까지 한 흐름으로 묶었습니다",
  "lead": "ChatGPT로 영업직군 90명에게 제안 콘텐츠 자동화부터 경쟁사 분석·영업 전략 수립까지 가르친 교육",
  "leadTools": "ChatGPT",
  "company": "구리·구리합금 소재와 방산 분야 비철금속 제조 기업 (1968년 설립)",
  "target": "영업직군 실무자",
  "size": "90명 · 2026.03",
  "tocTarget": "영업직군 실무자 · 90명",
  "tools": "ChatGPT",
  "toolsShort": "ChatGPT",
  "env": "범용 생성형 AI",
  "envDetail": "",
  "problem": "영업 실무자가 고객 제안 콘텐츠와 고객·경쟁사 분석을 각자 따로 했습니다. 분석 결과가 영업 전략으로 이어지지 않았습니다.",
  "ask": "영업 업무 순서(콘텐츠 → 고객 분석 → 경쟁사 분석 → 전략)대로 짠 직무 워크숍",
  "courseTitle": "제조 영업직군 생성형 AI 워크숍",
  "curriculum": [
   "영업 콘텐츠 자동화",
   "고객 데이터 분석",
   "시장·경쟁사 분석",
   "영업 전략 수립 워크숍"
  ],
  "outputs": [
   "고객별 영업 콘텐츠 프롬프트 세트",
   "고객·경쟁사 데이터 분석 리포트",
   "데이터 근거를 붙인 영업 전략 실행안"
  ],
  "metric": "",
  "comment": "일반 사무 과정이 아니라 B2B 소재 영업의 실제 업무 순서로 모듈을 짰습니다. 90명이 자료 조사부터 전략 수립까지 같은 흐름으로 끝냈습니다.",
  "review": "후기 원문 미수록 — 에이블런 공통 현장 사진 사용",
  "reviewIsQuote": false
 },
 {
  "no": 14,
  "sec": "02",
  "name": "이수그룹",
  "headline": "남의 산업 사례만 보던 실무자 30명이, 프레임워크로 우리 부서 AI 과제를 정의했습니다",
  "lead": "ChatGPT·비즈니스 AI 프레임워크로 실무자 30명에게 우리 부서의 AI 과제를 찾는 법을 가르친 교육",
  "leadTools": "ChatGPT·비즈니스 AI 프레임워크",
  "company": "정밀화학·에너지·건설·유통 사업을 하는 화학·소재 그룹 (1969년 설립)",
  "target": "실무자 (시니어·주니어, 경영·기획)",
  "size": "30명 · 2024.09",
  "tocTarget": "실무자 · 30명",
  "tools": "ChatGPT (강의·워크숍 보조)",
  "toolsShort": "ChatGPT",
  "env": "강의·워크숍형",
  "envDetail": "",
  "problem": "사업 부문마다 업무가 달라, 다른 산업 사례를 봐도 생산·품질·유통 현장에 맞는 과제로 옮기지 못했습니다. 과제를 정리할 틀이 필요했습니다.",
  "ask": "다른 산업 사례를 벤치마킹하고, 프레임워크로 우리 부서 과제를 직접 정의하는 과정",
  "courseTitle": "비즈니스 AI 과제 발굴 워크숍",
  "curriculum": [
   "프레임워크 개념",
   "사례로 배우는 비즈니스 AI",
   "AI 기술과 에이전트 이해",
   "비즈니스 AI 6단계 적용",
   "사업 분야별 AI 활용 사례"
  ],
  "outputs": [
   "부서별 AI 적용 과제 목록",
   "생산·품질·유통 개선 과제 후보",
   "타 산업 벤치마킹 사례 정리"
  ],
  "metric": "",
  "comment": "트렌드 강의로 끝내지 않고, 프레임워크에 각자 부서 현안을 넣어 생산·품질·유통 과제로 구체화했습니다.",
  "review": "AI에 대한 이해도가 높아져서, 앞으로 업무에 적극 활용할 수 있을 것 같습니다!",
  "reviewIsQuote": true
 },
 {
  "no": 15,
  "sec": "02",
  "name": "현대엘리베이터",
  "headline": "직원마다 AI 실력 차이가 컸던 150명, 레벨테스트로 나눠 보고서·제안서·자동화 앱까지 만들었습니다",
  "lead": "Gemini·Claude·NotebookLM으로 전사 임직원 150명에게 목적별 AI 툴 사용과 바이브코딩을 가르친 교육",
  "leadTools": "Gemini·Claude·NotebookLM",
  "company": "승강기·물류자동화·스마트 빌딩 솔루션 제조 기업 (1984년 설립)",
  "target": "전사 임직원",
  "size": "150명 · 2회 연속 (2026.09 · 2026.10)",
  "tocTarget": "전사 임직원 · 150명 · 2회",
  "tools": "ChatGPT, Gemini (Gemini Enterprise), Claude, NotebookLM",
  "toolsShort": "ChatGPT, Gemini, Claude, NotebookLM",
  "env": "목적별 멀티 LLM",
  "envDetail": "사내 도입한 Gemini Enterprise 중심",
  "problem": "직원 간 AI 활용 수준 차이가 컸습니다. 툴 하나로 하는 기초 교육으로는 보고서, 고객 제안서, 숏폼, 업무 자동화 앱처럼 직무마다 다른 요구를 맞출 수 없었습니다.",
  "ask": "사전 레벨테스트로 트랙을 나누고, 툴별 실습에서 바이브코딩까지 이어지는 2회 연속 과정",
  "courseTitle": "전사 멀티 LLM & 바이브코딩 과정",
  "curriculum": [
   "(1회차) AI 에이전트와 일하는 방식의 변화",
   "(1회차) Gemini Enterprise로 보고서 작성",
   "(1회차) Claude로 기획서 작성·검토",
   "(1회차) NotebookLM으로 자료 분석·PPT 제작",
   "(2회차) 맞춤형 영업 자료·비주얼 콘텐츠 제작",
   "(2회차) 바이브코딩으로 업무 자동화 앱 만들기"
  ],
  "outputs": [
   "Gemini·Claude로 쓴 보고서·기획서 초안",
   "NotebookLM 발표 자료와 고객 맞춤 영업 제안서",
   "홍보 포스터·숏폼, 업무 자동화 미니 앱"
  ],
  "metric": "사전 레벨테스트 146명 응답 · 강사 전문성 6.02 (7점 만점)",
  "comment": "146명 레벨테스트로 현재 수준부터 확인했습니다. 보고서는 Gemini, 기획서는 Claude, 자료 분석은 NotebookLM처럼 일마다 툴을 정해 줘서 결과물 완성도가 올라갔습니다.",
  "review": "후기 원문 미수록 — 에이블런 공통 현장 사진 사용",
  "reviewIsQuote": false
 },
 {
  "no": 16,
  "sec": "02",
  "name": "한화글로벌",
  "headline": "실험 데이터 해석과 해외 논문 리뷰에 묶여 있던 연구원, 최적 공정 조건을 AI로 찾았습니다",
  "lead": "ChatGPT·AskYourPDF 외 4종으로 R&D 연구원 25명에게 실험 데이터·논문 분석과 보고서 작성을 가르친 교육",
  "leadTools": "ChatGPT·AskYourPDF 외 4종",
  "company": "첨단소재·화학·에너지 분야 기술 개발 기업",
  "target": "R&D 연구원",
  "size": "25명 · 2025.4 (이후 파워쿼리·영업 과정 각 30명 추가 운영)",
  "tocTarget": "R&D 연구원 · 30명",
  "tools": "ChatGPT, Google Sheets, AskYourPDF, ChatDOC, Canva, SlidesGPT",
  "toolsShort": "ChatGPT, Google Sheets, AskYourPDF, ChatDOC, Canva, SlidesGPT",
  "env": "범용 생성형 AI + 문서·논문 분석 툴",
  "envDetail": "",
  "problem": "불순물·공정 변수 같은 실험 데이터 해석, 해외 선행 논문 리뷰, 결과 보고서 작성에 연구원 시간이 너무 많이 들어갔습니다.",
  "ask": "실험 데이터 분석 → 논문 탐색 → 결과 보고서를 한 흐름으로 잇는 연구원 과정",
  "courseTitle": "R&D 연구원 실험·논문 데이터 분석 과정",
  "curriculum": [
   "ChatGPT·Google Sheets로 분석 데이터 해석",
   "AI로 개선 방향 검토",
   "연구 데이터 분석·공정 조건 찾기·성능 변화 예측",
   "AskYourPDF·ChatDOC로 논문 분석·아이디어 도출",
   "Canva·SlidesGPT로 실험 결과 보고서 만들기"
  ],
  "outputs": [
   "실험 데이터 분석·시각화 연구 보고서",
   "데이터로 찾은 최적 공정 조건",
   "선행 논문에서 뽑은 신규 연구 아이디어"
  ],
  "metric": "",
  "comment": "사무직 과정과 달리 실험 변수 해석과 논문 리뷰 속도에 집중했습니다. R&D 과정 뒤 같은 해에 파워쿼리 과정과 영업·사업개발 과정을 추가로 맡았습니다.",
  "review": "AI를 활용한 데이터 분석 방법을 익혀 연구 효율이 크게 향상되었습니다!",
  "reviewIsQuote": true
 },
 {
  "no": 17,
  "sec": "02",
  "name": "티오케이첨단재료",
  "headline": "특강 뒤 다음 단계가 없던 30명, 사내 Copilot으로 100명씩 두 번 더 이어 갔습니다",
  "lead": "MS 365 Copilot으로 임직원 100명에게 보고서 자동화·커스텀 AI 제작과 직무별 업무 재정의를 가르친 교육",
  "leadTools": "MS 365 Copilot",
  "company": "반도체·디스플레이용 포토레지스트 등 전자재료 생산 기업",
  "target": "임직원 (관리·영업·제조·개발)",
  "size": "30명 → 100명 → 100명 · 3회 연속 (2025.11 · 2026.09 · 2026.10)",
  "tocTarget": "임직원 · 100명 · 3회",
  "tools": "ChatGPT, MS Copilot (Microsoft 365 Copilot)",
  "toolsShort": "ChatGPT, MS Copilot",
  "env": "MS 365 Copilot 사내 환경",
  "envDetail": "사내 보안 규정 안에서 실습",
  "problem": "기초 특강 뒤 다음 단계가 없었습니다. 사내 보안 규정 안에서 M365 Copilot으로 보고서·발표자료를 자동화하고, 관리·영업·제조·개발 직무별로 일하는 방식을 다시 정할 단계별 계획이 필요했습니다.",
  "ask": "1회차 입문 특강(30명) → 2회차 Copilot 실습·커스텀 AI 제작(100명) → 3회차 직무별 업무 재정의(100명)",
  "courseTitle": "M365 Copilot 단계별 전사 확산 과정",
  "curriculum": [
   "(1회차) 생성형 AI 이해·프롬프트 작성",
   "(2회차) MS Copilot 활용 사례",
   "(2회차) 보고서·발표자료 자동화",
   "(2회차) Copilot 커스텀 AI 제작",
   "(3회차) 직무별 업무 재정의·책임과 판단 기준 정하기"
  ],
  "outputs": [
   "Copilot 보고서·발표자료 자동화 템플릿",
   "직무 지원용 Copilot 커스텀 AI 시제품",
   "4개 직무별 AI 업무 재정의·실행 전환표"
  ],
  "metric": "",
  "comment": "입문 특강 30명에서 100명 규모 심화, 직무 재정의까지 세 번 연속 맡은 사례입니다. 외부 툴 없이 사내 Copilot 안에서 커스텀 AI 제작과 현업 기준 정리까지 마쳤습니다.",
  "review": "후기 원문 미수록 — 에이블런 공통 현장 사진 사용",
  "reviewIsQuote": false
 },
 {
  "no": 18,
  "sec": "02",
  "name": "AK홀딩스",
  "headline": "공공·소셜 데이터를 매번 내려받아 붙이던 기획 담당자, 파워쿼리로 자동 수집을 걸었습니다",
  "lead": "Excel 파워쿼리·공공데이터포털·썸트렌드로 과·차장급 핵심인재에게 시장 데이터 자동 수집·분석을 가르친 교육",
  "leadTools": "Excel 파워쿼리·공공데이터포털·썸트렌드",
  "company": "유통·항공·화학 등 여러 계열사를 둔 지주회사",
  "target": "핵심인재 (과·차장급)",
  "size": "2025 사례집 기준 (인원 미공개)",
  "tocTarget": "핵심인재",
  "tools": "Excel 파워쿼리, 공공데이터포털, 썸트렌드, 카카오데이터트렌드",
  "toolsShort": "Excel 파워쿼리, 공공데이터포털, 썸트렌드, 카카오데이터트렌드",
  "env": "데이터·오피스 툴",
  "envDetail": "생성형 AI 없이 엑셀과 공개 데이터로 진행",
  "problem": "기획 담당자가 공공데이터와 소셜 트렌드 자료를 매번 수작업으로 내려받아 정리했습니다. 데이터를 자동으로 모아 바로 분석하는 환경이 없었습니다.",
  "ask": "공공데이터와 소셜 빅데이터를 자동 수집해 기획 인사이트를 뽑는 워크숍",
  "courseTitle": "엑셀 파워쿼리 & 소셜 빅데이터 워크숍",
  "curriculum": [
   "데이터 리터러시 기본",
   "공공데이터포털과 API 사용법",
   "엑셀 파워쿼리로 자동 수집",
   "썸트렌드·카카오데이터트렌드 분석",
   "소셜 빅데이터 실전 워크숍"
  ],
  "outputs": [
   "파워쿼리 자동 수집 분석 파일",
   "공공·소셜 데이터 트렌드 분석 결과",
   "데이터를 붙인 기획 아이디어"
  ],
  "metric": "",
  "comment": "한 번 분석하고 끝나지 않도록 자동 수집 연결을 직접 걸어 보게 했습니다. 교육 뒤에도 같은 파일로 데이터를 계속 받아 쓸 수 있습니다.",
  "review": "실질적인 수집 및 분석 방법을 익혀 실무 적용이 가능할 것 같습니다.",
  "reviewIsQuote": true
 },
 {
  "no": 19,
  "sec": "03",
  "name": "농협경제지주",
  "headline": "뉴스·시장 데이터를 매일 손으로 모으던 일, 대시보드로 만들어 사내망에만 안전하게 올렸습니다",
  "lead": "Claude Artifacts로 실무자 30명에게 뉴스 모니터링 자동화와 사내망 대시보드 배포를 가르친 교육",
  "leadTools": "Claude Artifacts",
  "company": "농축산물 유통·식품·자재 사업을 총괄하는 농협 경제 부문 핵심 계열사",
  "target": "전사 → 실무자 → 임직원",
  "size": "전사 180명 (2023.7~11) → 실무자 약 25명 (2025.7) → 임직원 30명 (2026.11) · 3회 연속",
  "tocTarget": "전사 · 180명 · 3회",
  "tools": "ChatGPT, Excel, Python, Claude (Claude Artifacts)",
  "toolsShort": "ChatGPT, Excel, Python, Claude",
  "env": "사내망 배포",
  "envDetail": "외부 유출 없이 사내망에만 대시보드 게시",
  "problem": "비정형 뉴스·시장 데이터를 매일 손으로 모으고 정리했습니다. 분석 대시보드를 만들어도 외부 유출 걱정 없이 사내망에 올려 함께 쓸 방법이 없었습니다.",
  "ask": "데이터 리터러시(2023) · 콘텐츠 제작(2025)에 이어, Claude로 뉴스 모니터링 자동화와 사내망 대시보드 배포(2026)",
  "courseTitle": "Claude 실무 자동화 & 사내망 대시보드 배포",
  "curriculum": [
   "(2023~25) 데이터 리터러시·노코드 AI·이미지·기초 영상",
   "(2026) 비정형 데이터 수집·뉴스 모니터링 자동화",
   "(2026) 데이터 정제와 업무 인사이트 정리",
   "(2026) Claude Artifacts로 인터랙티브 대시보드 만들기",
   "(2026) 통합 검증과 사내망 안전 배포"
  ],
  "outputs": [
   "뉴스 모니터링 자동화 워크플로우",
   "Claude Artifacts 인터랙티브 대시보드",
   "사내망 배포·통합 검증 체크리스트"
  ],
  "metric": "2026.11 과정 만족도 6.30 (7점 만점)",
  "comment": "보안 규정이 엄격한 환경에서 챗봇 체험을 넘어 대시보드 제작과 사내망 배포까지 끝낸 과정입니다. 2023년 첫 과정 이후 세 번째 의뢰입니다.",
  "review": "사내 보안 정책으로 후기 원문 비공개 — 에이블런 공통 현장 사진 사용",
  "reviewIsQuote": false
 },
 {
  "no": 20,
  "sec": "03",
  "name": "한화생명",
  "headline": "AI 답을 그대로 옮기던 신입사원 40명, 기준을 주고 고쳐 쓰는 보고서 습관부터 잡았습니다",
  "lead": "ChatGPT로 신입사원 40명에게 AI 결과를 검증하며 업무 보고서를 쓰는 습관을 가르친 교육",
  "leadTools": "ChatGPT",
  "company": "한화그룹 생명보험사 (1946년 설립)",
  "target": "신입사원",
  "size": "40명 · 2025.2",
  "tocTarget": "신입사원 · 40명",
  "tools": "ChatGPT",
  "toolsShort": "ChatGPT",
  "env": "범용 생성형 AI",
  "envDetail": "결과 검증 습관 중심",
  "problem": "신입사원은 회사 보고서 양식과 기준에 아직 익숙하지 않습니다. 그 상태에서 AI 결과를 검증 없이 옮기는 실수를 온보딩 단계에서 막아야 했습니다.",
  "ask": "신입사원이 AI 적용 흐름을 이해하고, 보고서 작성에 ChatGPT를 바르게 쓰는 기초 과정",
  "courseTitle": "신입사원 ChatGPT 실무 기초",
  "curriculum": [
   "한화생명의 AI 활용 사례",
   "사회 곳곳의 AI 적용 사례",
   "AI·데이터 리터러시",
   "ChatGPT 프롬프트 작성",
   "생성형 AI 업무 적용법",
   "업무 보고서 작성과 피드백"
  ],
  "outputs": [
   "ChatGPT로 쓰고 피드백받은 업무 보고서",
   "생성형 AI 개념·활용법 정리",
   "데이터 리터러시·자동화 기초 실습"
  ],
  "metric": "",
  "comment": "AI가 낸 답을 그대로 쓰지 않고, 기준을 주고 고쳐 쓰는 과정을 몇 번씩 반복했습니다. 입사 첫해에 잡아야 할 보고서 습관에 맞췄습니다.",
  "review": "AI와 생성형 AI가 실무에서 어떻게 활용될 수 있는지 배울 수 있었습니다.",
  "reviewIsQuote": true
 },
 {
  "no": 21,
  "sec": "03",
  "name": "AIA생명",
  "headline": "숫자만 나열하던 청구·실적 보고서, 이상값을 걸러내고 스토리가 있는 차트로 바꿨습니다",
  "lead": "Excel 피벗·차트로 보험 실무자 60명에게 청구·실적 데이터를 정제해 설득하는 보고서 쓰는 법을 가르친 교육",
  "leadTools": "Excel 피벗·차트",
  "company": "글로벌 보험 그룹 AIA의 한국 법인 (1987년 진출)",
  "target": "실무자",
  "size": "60명 · 2025.2~3",
  "tocTarget": "실무자 · 60명",
  "tools": "Excel (피벗·차트), PowerPoint",
  "toolsShort": "Excel, PowerPoint",
  "env": "데이터·오피스 툴",
  "envDetail": "사내 엑셀만으로 진행",
  "problem": "보험금 청구·영업 실적 데이터가 많아 이상값을 걸러내기 어려웠고, 보고서는 숫자 나열에 그쳐 유관 부서를 설득하지 못했습니다.",
  "ask": "통계 기초와 엑셀 피벗·차트로 이상값을 잡고, 스토리가 있는 보고서를 만드는 실습",
  "courseTitle": "Excel 보험 데이터 정제·시각화 과정",
  "curriculum": [
   "기본 통계량 이해",
   "데이터 분포와 이상값 찾기",
   "데이터 보고서·발표 자료 작성법",
   "피벗 테이블·차트로 흐름 분석",
   "데이터 흐름을 그림으로 보여 주기",
   "스토리텔링으로 인사이트 전달"
  ],
  "outputs": [
   "인사이트를 담은 데이터 분석 보고서",
   "바로 쓰는 시각화 자료",
   "데이터를 근거로 한 발표 자료"
  ],
  "metric": "",
  "comment": "보험금 청구 분석, 고객 유지율, 영업 실적처럼 보험 업무 데이터로만 실습했습니다. 새 툴 없이 엑셀만으로 보고서 수준을 올렸습니다.",
  "review": "데이터를 분석하고 활용하는 방법을 배울 수 있어 유익했습니다!",
  "reviewIsQuote": true
 },
 {
  "no": 22,
  "sec": "04",
  "name": "하이브랩",
  "headline": "기획자와 개발자가 따로 이해하던 AI 에이전트, 같은 기준으로 CX 분석 자동화를 설계했습니다",
  "lead": "ChatGPT AI 에이전트로 기획·개발 실무자 50명에게 에이전트 구조와 CX 분석 자동화를 가르친 교육",
  "leadTools": "ChatGPT AI 에이전트",
  "company": "디지털 플랫폼·UI/UX·마케팅 크리에이티브 에이전시 (2012년 설립)",
  "target": "기획·개발 실무자",
  "size": "50명 · 2026.04",
  "tocTarget": "기획·개발 실무자 · 50명",
  "tools": "ChatGPT (AI 에이전트 · 자동화 워크플로우)",
  "toolsShort": "ChatGPT",
  "env": "범용 생성형 AI",
  "envDetail": "에이전트 자동화 중심",
  "problem": "프롬프트 질의응답은 익숙했지만, 실제 업무 흐름을 잇는 에이전트 구조는 기획자와 개발자의 이해가 달랐습니다. CX 데이터 분석 자동화에 쓸 공통 기준이 없었습니다.",
  "ask": "자동화 원리와 에이전트 구성요소부터 CX 분석 자동화 시연까지 잇는 과정",
  "courseTitle": "AI 에이전트 업무 자동화 과정",
  "curriculum": [
   "AI 자동화 원리",
   "에이전트 핵심 구성요소",
   "CX 데이터 분석 자동화 시연",
   "기획·개발 협업 적용 시나리오"
  ],
  "outputs": [
   "에이전트 업무 자동화 설계 시나리오",
   "CX 분석 자동화 워크플로우",
   "기획·개발 협업용 AI 활용 기준표"
  ],
  "metric": "",
  "comment": "비개발 기획자와 개발자가 한 반에서 듣는 점을 고려해, 이론 대신 실제 CX 분석 자동화 시연과 워크플로우 설계로 채웠습니다.",
  "review": "홈페이지 공개 사례(2026.10) 참고 — 에이블런 현장 사진 사용",
  "reviewIsQuote": false
 },
 {
  "no": 23,
  "sec": "04",
  "name": "코엑스",
  "headline": "행사 준비 중에도 매주 쌓이던 이메일·보고서·정산 작업, 바로 쓰는 템플릿으로 바꿨습니다",
  "lead": "ChatGPT·Excel로 전시·컨벤션 실무자 30명에게 이메일·주간보고·WBS·엑셀 분석 자동화를 가르친 교육",
  "leadTools": "ChatGPT·Excel",
  "company": "국내 대표 전시·컨벤션 기업 (1979년 개관)",
  "target": "실무자",
  "size": "30명 · 2024.7~2025.12 3회 → 2026.7 후속 자동화·바이브코딩 과정 120명",
  "tocTarget": "실무자 · 120명 · 3회",
  "tools": "ChatGPT, Excel",
  "toolsShort": "ChatGPT, Excel",
  "env": "범용 생성형 AI",
  "envDetail": "",
  "problem": "전시·컨퍼런스 여러 개를 동시에 돌리면서 대외 이메일, 주간·월간 보고, 행사 WBS, 엑셀 정산이 반복해서 몰렸습니다. 실무 인력이 늘 모자랐습니다.",
  "ask": "이메일·주간·월간 보고·WBS·엑셀 분석까지 반복 업무를 줄이는 실전 과정",
  "courseTitle": "MICE 실무자 ChatGPT & Excel 자동화",
  "curriculum": [
   "실무 맥락을 넣은 프롬프트 작성",
   "상황별 비즈니스 이메일 초안",
   "행사 WBS·주간·월간 보고서 자동화",
   "엑셀 데이터 정리·분석 자동화"
  ],
  "outputs": [
   "주간·월간 업무 보고서 자동화 양식",
   "상황별 비즈니스 이메일 프롬프트 템플릿",
   "행사 WBS와 엑셀 분석 시트"
  ],
  "metric": "후속 자동화·바이브코딩 과정 만족도 5.74 (7점 만점)",
  "comment": "늘 시간이 모자란 MICE 실무자가 다음 날 바로 복사해 쓰는 템플릿을 만드는 데 집중했습니다. 기초 과정 세 번 뒤 120명 규모 자동화·바이브코딩 과정으로 이어졌습니다.",
  "review": "AI가 이렇게 실무에 바로 적용될 수 있을 줄 몰랐어요!",
  "reviewIsQuote": true
 },
 {
  "no": 24,
  "sec": "04",
  "name": "HPE",
  "headline": "고객사 산업 공부에 쫓기던 주니어 80여 명, 미팅 대화 소재와 사업 아이디어를 프롬프트로 뽑았습니다",
  "lead": "ChatGPT로 1~5년차 주니어 80여 명에게 고객 미팅 소재와 사업 아이디어를 뽑는 프롬프트 작성법을 가르친 교육",
  "leadTools": "ChatGPT",
  "company": "Hewlett Packard Enterprise 한국 지사 (기업용 IT 솔루션)",
  "target": "1~5년차 주니어 실무자",
  "size": "80여 명 · 2024.10",
  "tocTarget": "1~5년차 주니어 실무자 · 80명",
  "tools": "ChatGPT",
  "toolsShort": "ChatGPT",
  "env": "범용 생성형 AI",
  "envDetail": "",
  "problem": "금융·제조·공공 고객사의 최신 현안을 빨리 파악해 미팅 대화 소재로 써야 했고, 새 사업 아이디어도 구체화해야 했습니다. 원하는 답을 얻는 질문 틀이 없었습니다.",
  "ask": "원하는 수준의 결과를 정확히 끌어내는 프롬프트 기법을 고객 미팅과 사업 기획에 쓰는 워크숍",
  "courseTitle": "고객 미팅 & 사업 아이디어 프롬프트 워크숍",
  "curriculum": [
   "원하는 결과를 얻는 프롬프트 구조",
   "고객사 산업·현안 맞춤 미팅 소재 만들기",
   "사업 아이디어 펼치고 좁히기",
   "현업 프로젝트 문제 해결 실습"
  ],
  "outputs": [
   "고객사별 미팅 브리핑·대화 소재",
   "신규 사업 아이디어 제안서",
   "실무 문제 해결용 프롬프트 틀"
  ],
  "metric": "",
  "comment": "요약 연습이 아니라, 고객 미팅에서 바로 꺼낼 산업별 대화 소재와 사업 아이디어를 뽑는 질문법을 훈련했습니다.",
  "review": "이제 AI를 활용해 더욱 창의적인 방식으로 업무를 할 수 있을 것 같습니다!",
  "reviewIsQuote": true
 },
 {
  "no": 25,
  "sec": "05",
  "name": "대교홀딩스",
  "headline": "공통 예제로는 현업에 안 붙던 직군별 문서, 각자 실제 업무 주제로 실습했습니다",
  "lead": "ChatGPT로 직군별 임직원에게 보고서·교육 콘텐츠 기획안·계약 검토 문서 작성을 가르친 교육",
  "leadTools": "ChatGPT",
  "company": "눈높이 교육으로 알려진 교육 기업 (1976년 설립)",
  "target": "직군별 임직원 (기획·홍보·경영지원)",
  "size": "2025 사례집 기준 (인원 미공개)",
  "tocTarget": "직군별 임직원",
  "tools": "ChatGPT",
  "toolsShort": "ChatGPT",
  "env": "범용 생성형 AI",
  "envDetail": "",
  "problem": "기획·홍보·경영지원 직군마다 자주 쓰는 보고서·콘텐츠 기획안·계약 검토 문서 양식이 달랐습니다. 공통 예제로는 실습이 현업에 붙지 않았습니다.",
  "ask": "전 직군이 생성형 AI 기초를 다진 뒤 각자 보고서·콘텐츠·계약 검토 업무에 바로 쓰는 과정",
  "courseTitle": "직군별 ChatGPT 실무 과정",
  "curriculum": [
   "교육·서비스 산업 생성형 AI 사례",
   "정확한 결과를 얻는 프롬프트 원칙",
   "보고서·홍보자료·계약서 검토 실습",
   "직군별 교육 콘텐츠 기획·이미지 생성·보고서 피드백"
  ],
  "outputs": [
   "정해진 형식으로 자동 생성하는 업무 보고서",
   "프롬프트로 만든 교육 콘텐츠 기획안",
   "직군별 실무 프롬프트 모음"
  ],
  "metric": "",
  "comment": "직군마다 쓰는 문서 양식이 다르다는 점을 반영해, 각자 실제 업무 주제로 보고서와 콘텐츠 기획안을 끝까지 만들게 했습니다.",
  "review": "콘텐츠 기획에 AI를 접목하는 방법을 직접 실습해 보며 실무 적용이 가능하다는 점이 인상적이었습니다.",
  "reviewIsQuote": true
 },
 {
  "no": 26,
  "sec": "05",
  "name": "초록우산",
  "headline": "같은 규정 문의에 매번 답하던 실무자, 매뉴얼을 학습시킨 전용 GPTs로 응대를 넘겼습니다",
  "lead": "Claude·Gemini·GPTs로 비영리 임직원에게 목적별 AI 툴 선택과 업무 규정 응답 GPTs 제작을 가르친 교육",
  "leadTools": "Claude·Gemini·GPTs",
  "company": "국내외 아동 복지·캠페인 사업을 하는 아동옹호대표기관 (1948년 설립)",
  "target": "임직원",
  "size": "2026.03 운영 (인원 미공개)",
  "tocTarget": "임직원",
  "tools": "Claude, Gemini, ChatGPT (GPTs)",
  "toolsShort": "Claude, Gemini, ChatGPT",
  "env": "목적별 멀티 LLM",
  "envDetail": "오류·환각 검증 기준 포함",
  "problem": "사내 업무 규정·매뉴얼 문의에 같은 답을 반복했고, 사업 문서 작성에도 시간이 많이 걸렸습니다. 일마다 어떤 AI 툴을 써야 할지 기준도 없었습니다.",
  "ask": "Claude·Gemini 비교 실습과 사내 업무 규정 응답 GPTs를 직접 만드는 과정",
  "courseTitle": "멀티 AI 툴 비교 & 업무 규정 GPTs 제작",
  "curriculum": [
   "Claude·Gemini·ChatGPT 모델별 강점 비교",
   "비영리 사업·캠페인 문서 프롬프트",
   "업무 규정·매뉴얼 응답 GPTs 설계·제작",
   "오류·환각 검증 기준 실습"
  ],
  "outputs": [
   "사내 업무 규정·매뉴얼 응답 GPTs",
   "목적별 AI 툴 선택 가이드",
   "캠페인·사업 문서 프롬프트 세트"
  ],
  "metric": "",
  "comment": "툴 체험으로 끝내지 않고, 실무자가 매일 찾아보는 규정과 매뉴얼을 넣은 GPTs를 직접 만들었습니다. 답이 틀릴 때 잡아내는 검증 기준도 같이 정했습니다.",
  "review": "후기 원문 미수록 — 에이블런 공통 현장 사진 사용",
  "reviewIsQuote": false
 },
 {
  "no": 27,
  "sec": "05",
  "name": "중앙대학교",
  "headline": "툴을 하나씩만 써 보던 예비 교원, 도입-전개-평가 순서로 6종 툴을 엮어 수업안을 만들었습니다",
  "lead": "Gamma·Canva·Padlet 외 3종으로 사범대 재학생 30명에게 AI 수업 자료와 평가 도구 설계를 가르친 교육",
  "leadTools": "Gamma·Canva·Padlet 외 3종",
  "company": "중앙대학교 사범대학",
  "target": "사범대 재학생 (예비 교원)",
  "size": "30명 · 2025.1",
  "tocTarget": "사범대 재학생 · 30명",
  "tools": "Gamma, Bing Image Creator, Padlet, 퀴릿, Canva, LanguageTool",
  "toolsShort": "Gamma, Bing Image Creator, Padlet, 퀴릿, Canva, LanguageTool",
  "env": "에듀테크 툴",
  "envDetail": "수업 단계별로 툴 배치",
  "problem": "예비 교원이 슬라이드 교안, 실시간 참여 보드, 퀴즈·문장 교정 도구를 '도입-전개-평가'라는 실제 수업 순서에 맞춰 엮어 볼 기회가 없었습니다.",
  "ask": "강의 슬라이드, 학생 참여 보드, 퀴즈·문장 교정까지 실제 수업 설계에 쓰는 AI 도구 실습",
  "courseTitle": "예비 교원 AI 디지털 수업 설계 워크숍",
  "curriculum": [
   "Gamma로 수업 슬라이드·교안 초안 만들기",
   "Bing·Canva로 시각 학습 자료 만들기",
   "Padlet·퀴릿으로 실시간 참여·퀴즈 설계",
   "LanguageTool로 외국어·학술 문장 교정"
  ],
  "outputs": [
   "AI로 만든 교과 수업 슬라이드 교안",
   "학생 참여형 Padlet·퀴즈 수업 모듈",
   "수업 시연용 디지털 학습 자료 세트"
  ],
  "metric": "",
  "comment": "툴 소개가 아니라 도입-전개-평가 수업 순서에 6가지 도구를 하나씩 배치해 교안까지 완성하게 했습니다.",
  "review": "실제 수업 현장에서 학생들과 바로 쓸 수 있는 디지털 도구를 직접 다뤄봐서 큰 도움이 됐습니다.",
  "reviewIsQuote": true
 },
 {
  "no": 28,
  "sec": "05",
  "name": "한국가스기술공사",
  "headline": "보안 걱정에 AI를 못 쓰던 공기업 임직원 25명, 공문·보고서 초안을 안전하게 맡기는 기준을 세웠습니다",
  "lead": "ChatGPT·Copilot으로 공기업 임직원 25명에게 보안 기준을 지키며 행정 문서 초안과 자료 요약을 만드는 법을 가르친 교육",
  "leadTools": "ChatGPT·Copilot",
  "company": "천연가스 설비 정비·엔지니어링 공기업",
  "target": "임직원",
  "size": "25명 · 2024.12",
  "tocTarget": "임직원 · 25명",
  "tools": "ChatGPT, MS Copilot",
  "toolsShort": "ChatGPT, MS Copilot",
  "env": "범용 생성형 AI",
  "envDetail": "공기업 보안·개인정보 기준 먼저 교육",
  "problem": "정책·기술 자료 요약과 반복되는 행정 보고서·공문 초안에 시간이 많이 들었지만, 공기업 보안·개인정보 기준 때문에 AI를 어디까지 써도 되는지 몰랐습니다.",
  "ask": "보안 원칙을 지키면서 보고서·공문 초안 작성에 ChatGPT를 안전하게 쓰는 과정",
  "courseTitle": "공공기관 ChatGPT 행정 업무 과정",
  "curriculum": [
   "공공기관 AI 도입 사례와 보안·개인정보 주의사항",
   "행정 보고서·기획안 프롬프트 작성",
   "정책·기술 자료 핵심 요약과 비교",
   "반복 행정 업무 자동화 실습"
  ],
  "outputs": [
   "공문·보고서 표준 프롬프트",
   "정책·기술 자료 요약 리포트",
   "부서별 행정 업무 단축 시나리오"
  ],
  "metric": "",
  "comment": "공공기관 실무자가 가장 먼저 걱정하는 보안 기준부터 짚었습니다. 비공개 정보를 빼고 문서 구조와 요약에 쓰는 선을 정해 준 뒤 실습했습니다.",
  "review": "보안 기준을 지키면서도 보고서 초안 작성 시간을 크게 줄일 수 있는 실질적인 팁을 얻었습니다.",
  "reviewIsQuote": true
 },
 {
  "no": 29,
  "sec": "05",
  "name": "한국과학기술원 (KAIST)",
  "headline": "매일 새로 쓰던 공지문·영문 안내 메일·결과 보고서, 교직원이 직접 템플릿으로 바꿨습니다",
  "lead": "ChatGPT로 대학 교직원에게 공지문·국영문 안내·결과 보고서·행사 홍보문 작성을 가르친 교육",
  "leadTools": "ChatGPT",
  "company": "국내 대표 과학기술 연구중심대학",
  "target": "교직원 (비전공자)",
  "size": "누적 약 70명 · 3회 (2024.11 30명 · 2025.3~10 약 30명 · 2025.11 약 10명)",
  "tocTarget": "교직원 · 70명 · 3회",
  "tools": "ChatGPT",
  "toolsShort": "ChatGPT",
  "env": "범용 생성형 AI",
  "envDetail": "",
  "problem": "학사 공지문, 국·영문 안내 메일, 결과 보고서, 행사 홍보 문구를 매번 처음부터 썼습니다. 반복 문서를 빠르게 초안으로 뽑고 양식을 통일할 템플릿이 없었습니다.",
  "ask": "교직원이 공지문·국영문 안내·결과 보고서·홍보 콘텐츠를 ChatGPT로 빠르고 정확하게 쓰는 실습",
  "courseTitle": "대학 교직원 ChatGPT 행정·홍보 과정",
  "curriculum": [
   "대학·연구기관 행정의 생성형 AI 사례",
   "공지문·보고서·영문 메일 프롬프트",
   "행사 홍보 문구·시각 콘텐츠 기획",
   "반복 행정 문서 템플릿 만들기"
  ],
  "outputs": [
   "학사·행정 안내·보고서 프롬프트 템플릿",
   "대내외 행사 홍보 콘텐츠 기획안",
   "행정 업무 단축 실무 가이드"
  ],
  "metric": "",
  "comment": "교직원이 매일 쓰는 공지문·영문 메일·결과 보고서 양식을 그대로 가져와 초안을 뽑고 다듬었습니다. 첫 과정 뒤 1년 동안 두 차례 더 이어졌습니다.",
  "review": "매일 반복되던 행정 문서와 영문 안내 작성 시간이 확 줄어들 것 같습니다.",
  "reviewIsQuote": true
 },
 {
  "no": 30,
  "sec": "05",
  "name": "울산과학기술원 (UNIST)",
  "headline": "특강 한 번으로는 못 메우던 수준 차이, 337명을 진단해 수준별로 나누고 사후진단 +12.6%를 확인했습니다",
  "lead": "ChatGPT·Claude로 교직원에게 역량진단 결과에 따라 데이터 분석·바이브코딩·AI 에이전트를 수준별로 가르친 교육",
  "leadTools": "ChatGPT·Claude",
  "company": "연구중심 국립 과학기술원 (2007년 개교)",
  "target": "교직원·구성원",
  "size": "사전진단 337명 · 2026.4·5·8 과정 회당 90명 (2025년 100명·약 80명 과정 별도)",
  "tocTarget": "교직원·구성원 · 337명",
  "tools": "ChatGPT, Claude (데이터 분석 · 바이브코딩 · AI 에이전트)",
  "toolsShort": "ChatGPT, Claude",
  "env": "목적별 멀티 LLM",
  "envDetail": "진단 결과로 트랙 배정",
  "problem": "기초 특강 한 번으로는 구성원마다 약한 부분을 채울 수 없었습니다. 연구 자료 정리와 행정 보고서 자동화를 넘어 바이브코딩·AI 에이전트까지 갈 수준별 계획과 성과 확인 방법이 없었습니다.",
  "ask": "337명 사전 역량진단으로 수준별 과정을 설계하고, 사후진단까지 잇는 연간 운영",
  "courseTitle": "역량진단 기반 수준별 AX 과정",
  "curriculum": [
   "337명 사전 AI 리터러시 진단 (직번별 개인 진단지)",
   "리더 AI 특강",
   "연구 자료 정리·행정 보고서 자동화 기초",
   "데이터 분석·바이브코딩 실무",
   "AI 에이전트 업무 자동화",
   "사후 역량진단·개인 리포트 발송"
  ],
  "outputs": [
   "직번별 사전·사후 개인 역량진단 리포트",
   "연구 자료 정리·행정 보고서 자동화 템플릿",
   "바이브코딩·AI 에이전트 실무 시제품"
  ],
  "metric": "2026.11 사후진단 165명 응답 평균 3.04점 · 사전 대비 +12.6%",
  "comment": "337명 진단 데이터로 수준과 약한 영역부터 확인한 뒤 과정을 나눴습니다. 같은 기준으로 사후진단을 해서 평균 12.6% 오른 것을 숫자로 보여 드렸습니다.",
  "review": "연구 자료 정리와 행정 문서 초안 작성에 바로 적용할 수 있는 실무 흐름을 익혀 업무 효율이 크게 높아졌습니다.",
  "reviewIsQuote": true
 },
 {
  "no": 31,
  "sec": "05",
  "name": "한국산업단지공단",
  "headline": "외부 AI 접속이 막힌 공공망, 사내 Copilot만으로 보고서와 발표자료를 끝까지 만들었습니다",
  "lead": "MS Copilot으로 공공기관 직원 30명에게 Word·PPT·Excel 보고서·발표자료·데이터 분석 자동화를 가르친 교육",
  "leadTools": "MS Copilot",
  "company": "전국 산업단지를 관리하고 입주 기업을 지원하는 공공기관",
  "target": "공공기관 직원",
  "size": "30명 · 2024.6",
  "tocTarget": "공공기관 직원 · 30명",
  "tools": "MS Copilot (Excel · PPT · Word · Chat)",
  "toolsShort": "MS Copilot",
  "env": "MS 365 Copilot 사내 환경",
  "envDetail": "외부 생성형 AI 접속 차단",
  "problem": "외부 툴 접속이 막힌 공공망에서 MS Copilot을 도입했지만, Word·PPT·Excel 각 앱에 연결해 실제 보고서와 발표자료를 만드는 방법을 몰랐습니다.",
  "ask": "Word·PPT·Excel·Chat 각 앱에서 Copilot으로 실제 보고서와 발표자료를 만드는 실습",
  "courseTitle": "사내 M365 Copilot 오피스 자동화 과정",
  "curriculum": [
   "공공기관 보안 환경의 Copilot 사용 원칙",
   "Word·PPT로 보고서·발표자료 초안 자동 생성",
   "Excel Copilot으로 데이터 정리·분석·시각화",
   "Copilot Chat으로 행정 문서 요약·검토"
  ],
  "outputs": [
   "Word·PPT 보고서와 발표 슬라이드",
   "Excel Copilot 데이터 분석 시트",
   "공공기관용 Copilot 안전 사용 가이드"
  ],
  "metric": "",
  "comment": "외부 AI를 쓸 수 없는 보안 조건을 그대로 두고, 이미 깔려 있는 MS 365 Copilot만으로 문서와 엑셀 업무를 끝까지 처리했습니다.",
  "review": "사내에서 허용된 코파일럿만으로도 보고서와 엑셀 작업을 훨씬 빠르게 처리할 수 있다는 걸 체감했습니다.",
  "reviewIsQuote": true
 }
];
const TOOL_PER_CASE = {
 "그룹세브코리아": [
  "ChatGPT",
  "Canva"
 ],
 "닥터자르트": [
  "Copilot",
  "Adobe Firefly"
 ],
 "롯데중앙연구소": [
  "ChatGPT",
  "썸트렌드"
 ],
 "비알코리아": [
  "뤼튼",
  "Adobe Firefly",
  "Bing",
  "Midjourney",
  "ChatGPT"
 ],
 "랄프로렌코리아": [
  "Copilot"
 ],
 "CJ프레시웨이": [
  "ChatGPT",
  "Gamma"
 ],
 "SK네트웍스": [
  "ChatGPT",
  "GPTs",
  "Python",
  "Power BI",
  "Power Automate"
 ],
 "경농": [
  "ChatGPT",
  "Excel"
 ],
 "동아쏘시오홀딩스": [
  "ChatGPT",
  "Excel"
 ],
 "보림토건": [
  "ChatGPT",
  "Excel",
  "Python"
 ],
 "삼화에이스": [
  "ChatGPT",
  "Excel"
 ],
 "서연이화": [
  "ChatGPT",
  "Claude",
  "Gemini",
  "Copilot",
  "NotebookLM",
  "n8n"
 ],
 "풍산": [
  "ChatGPT"
 ],
 "이수그룹": [
  "ChatGPT"
 ],
 "현대엘리베이터": [
  "ChatGPT",
  "Gemini",
  "Claude",
  "NotebookLM"
 ],
 "한화글로벌": [
  "ChatGPT",
  "Google Sheets",
  "AskYourPDF",
  "ChatDOC",
  "Canva",
  "SlidesGPT"
 ],
 "티오케이첨단재료": [
  "ChatGPT",
  "Copilot"
 ],
 "AK홀딩스": [
  "Excel",
  "공공데이터포털",
  "썸트렌드",
  "카카오데이터트렌드"
 ],
 "농협경제지주": [
  "ChatGPT",
  "Excel",
  "Python",
  "Claude"
 ],
 "한화생명": [
  "ChatGPT"
 ],
 "AIA생명": [
  "Excel",
  "PowerPoint"
 ],
 "하이브랩": [
  "ChatGPT"
 ],
 "코엑스": [
  "ChatGPT",
  "Excel"
 ],
 "HPE": [
  "ChatGPT"
 ],
 "대교홀딩스": [
  "ChatGPT"
 ],
 "초록우산": [
  "Claude",
  "Gemini",
  "ChatGPT",
  "GPTs"
 ],
 "중앙대학교": [
  "Gamma",
  "Bing",
  "Padlet",
  "퀴릿",
  "Canva",
  "LanguageTool"
 ],
 "한국가스기술공사": [
  "ChatGPT",
  "Copilot"
 ],
 "한국과학기술원 (KAIST)": [
  "ChatGPT"
 ],
 "울산과학기술원 (UNIST)": [
  "ChatGPT",
  "Claude"
 ],
 "한국산업단지공단": [
  "Copilot"
 ]
};
const TIERS = {
 "전사 임직원": [
  "CJ프레시웨이",
  "경농",
  "동아쏘시오홀딩스",
  "보림토건",
  "삼화에이스",
  "현대엘리베이터",
  "티오케이첨단재료",
  "농협경제지주",
  "대교홀딩스",
  "초록우산",
  "한국가스기술공사",
  "한국과학기술원 (KAIST)",
  "울산과학기술원 (UNIST)",
  "한국산업단지공단"
 ],
 "직무 실무자": [
  "그룹세브코리아",
  "닥터자르트",
  "롯데중앙연구소",
  "비알코리아",
  "랄프로렌코리아",
  "풍산",
  "이수그룹",
  "한화글로벌",
  "AIA생명",
  "하이브랩",
  "코엑스",
  "HPE"
 ],
 "리더·핵심인재": [
  "SK네트웍스",
  "서연이화",
  "AK홀딩스"
 ],
 "입문·예비 인력": [
  "한화생명",
  "중앙대학교"
 ]
};
const ENVS = [
 {
  "env": "MS 365 Copilot 사내 환경",
  "who": "외부 AI 접속이 막혀 있고 Copilot만 승인",
  "cases": [
   "닥터자르트",
   "랄프로렌코리아",
   "티오케이첨단재료",
   "한국산업단지공단"
  ]
 },
 {
  "env": "목적별 멀티 LLM",
  "who": "Gemini·Claude 등 여러 툴을 일마다 나눠 쓰고 싶다",
  "cases": [
   "서연이화",
   "현대엘리베이터",
   "초록우산",
   "울산과학기술원 (UNIST)"
  ]
 },
 {
  "env": "사내망 배포",
  "who": "만든 결과물을 외부 유출 없이 사내에서만 쓰고 싶다",
  "cases": [
   "농협경제지주"
  ]
 },
 {
  "env": "범용 생성형 AI (ChatGPT 등)",
  "who": "사내 제한이 크지 않고 빠르게 전사로 넓히고 싶다",
  "cases": [
   "그룹세브코리아",
   "롯데중앙연구소",
   "비알코리아",
   "CJ프레시웨이",
   "경농",
   "동아쏘시오홀딩스",
   "보림토건",
   "삼화에이스",
   "풍산",
   "한화글로벌",
   "한화생명",
   "하이브랩",
   "코엑스",
   "HPE",
   "대교홀딩스",
   "중앙대학교",
   "한국가스기술공사",
   "한국과학기술원 (KAIST)"
  ]
 },
 {
  "env": "데이터·오피스 툴",
  "who": "생성형 AI보다 엑셀·데이터 분석이 먼저",
  "cases": [
   "SK네트웍스",
   "AK홀딩스",
   "AIA생명"
  ]
 },
 {
  "env": "강의·워크숍형",
  "who": "리더가 도입 방향부터 정해야 한다",
  "cases": [
   "서연이화",
   "이수그룹"
  ]
 }
];
const CONTACT = {
 "tel": "T. 02-589-2021",
 "mail": "E. edu@ablearn.kr",
 "addr": "서울시 마포구 성암로 330 DMC 첨단산업센터 B동 314~315",
 "slogan": "AI가 쉬워진다, 디지털 프리스쿨 에이블런"
};
// <<DATA:END>>


// 사용 툴 집계 — TOOL_PER_CASE에서 런타임 계산(2026-12-10 구글시트 확정값 반영)
const TOOL_COUNTS = (function () {
  const m = {};
  CASES.forEach((c) => (TOOL_PER_CASE[c.name] || []).forEach((t) => { m[t] = (m[t] || 0) + 1; }));
  return Object.keys(m).map((k) => [k, m[k]]).sort((a, b) => (b[1] - a[1]) || (a[0] < b[0] ? -1 : 1));
})();
const TOOL_TOTAL = TOOL_COUNTS.length;

// ───────────────────────── 3. 기본 도구 ─────────────────────────
const C = TOKENS.color;
const G = TOKENS.grid;
const S = TOKENS.space;
const PW = TOKENS.page.width;
const PH = TOKENS.page.height;
const MX = G.margin.x;
const CW = G.contentWidth;
const LIMIT = G.folioY - 20;           // 본문 하한 788
let FONT_FAMILY = TOKENS.font.family;
let FONT_FALLBACK_USED = false;

function rgb(hex) {
  const h = hex.replace("#", "");
  return {
    r: parseInt(h.substring(0, 2), 16) / 255,
    g: parseInt(h.substring(2, 4), 16) / 255,
    b: parseInt(h.substring(4, 6), 16) / 255
  };
}
function paint(hex, opacity) {
  const p = { type: "SOLID", color: rgb(hex) };
  if (opacity !== undefined) p.opacity = opacity;
  return p;
}
function sec(code) { return C.section[code]; }
function fontName(styleKey) {
  return { family: FONT_FAMILY, style: TOKENS.font.styles[styleKey] };
}
function pad2(n) { return String(n).length < 2 ? "0" + n : String(n); }

async function loadFonts() {
  const styles = Object.values(TOKENS.font.styles);
  try {
    for (const st of styles) await figma.loadFontAsync({ family: TOKENS.font.family, style: st });
    FONT_FAMILY = TOKENS.font.family;
  } catch (e) {
    FONT_FALLBACK_USED = true;
    FONT_FAMILY = TOKENS.font.fallback;
    for (const st of styles) await figma.loadFontAsync({ family: TOKENS.font.fallback, style: st });
  }
}

function rect(parent, x, y, w, h, hex, opts) {
  const r = figma.createRectangle();
  r.x = x; r.y = y;
  r.resize(Math.max(w, 0.01), Math.max(h, 0.01));
  r.fills = hex ? [paint(hex)] : [];
  if (opts && opts.radius) r.cornerRadius = opts.radius;
  if (opts && opts.stroke) { r.strokes = [paint(opts.stroke)]; r.strokeWeight = opts.strokeWeight || 1; }
  if (opts && opts.name) r.name = opts.name;
  parent.appendChild(r);
  return r;
}
function hline(parent, x, y, w, hex, weight) {
  return rect(parent, x, y, w, weight || TOKENS.stroke.hair, hex || C.line, { name: "rule" });
}
function circle(parent, x, y, d, hex) {
  const e = figma.createEllipse();
  e.x = x; e.y = y; e.resize(d, d);
  e.fills = [paint(hex)];
  parent.appendChild(e);
  return e;
}

const FLAG_RE = /\[[^\]]*(확인 필요|내용 교체)[^\]]*\]/g;
// 텍스트 생성. w를 주면 고정 폭 + 높이 자동, 원고의 [확인 필요]는 flag 색으로 칠한다.
function text(parent, str, x, y, w, styleKey, hex, opts) {
  const ty = TOKENS.type[styleKey];
  const t = figma.createText();
  t.fontName = fontName(ty.style);
  t.characters = String(str);
  t.fontSize = (opts && opts.size) || ty.size;
  t.lineHeight = { value: (opts && opts.lineHeight) || ty.lineHeight, unit: "PIXELS" };
  t.letterSpacing = { value: ty.tracking, unit: "PIXELS" };
  t.fills = [paint(hex || C.ink)];
  t.x = x; t.y = y;
  if (w) {
    t.resize(w, Math.max(t.height, 1));
    t.textAutoResize = "HEIGHT";
  } else {
    t.textAutoResize = "WIDTH_AND_HEIGHT";
  }
  if (opts && opts.align) t.textAlignHorizontal = opts.align;
  if (opts && opts.name) t.name = opts.name;
  const s = String(str);
  if (/^\[(확인 필요|내용 교체)/.test(s)) {
    t.fills = [paint(C.flag)];
  } else {
    let m;
    FLAG_RE.lastIndex = 0;
    while ((m = FLAG_RE.exec(s)) !== null) {
      t.setRangeFills(m.index, m.index + m[0].length, [paint(C.flag)]);
    }
  }
  parent.appendChild(t);
  return t;
}
function bottom(node) { return node.y + node.height; }
function lineWidth(f, str, styleKey, size) {
  if (!str) return 0;
  const t = text(f, str, 0, 0, null, styleKey, C.ink, size ? { size: size } : undefined);
  const w = t.width;
  t.remove();
  return w;
}
function measureH(f, str, w, styleKey, opts) {
  const t = text(f, str, 0, 0, w, styleKey, C.ink, opts);
  const h = t.height;
  t.remove();
  return h;
}

// 한국어 조사 선택: "을/를" 처럼 쌍으로 준다.
function josa(word, pair) {
  const parts = pair.split("/");
  let s = String(word).replace(/\s+$/, "");
  while (s.length && /[)\]"'”’·.,]/.test(s.charAt(s.length - 1))) s = s.substring(0, s.length - 1);
  const code = s.length ? s.charCodeAt(s.length - 1) : 0;
  if (code < 0xAC00 || code > 0xD7A3) return parts[1];
  return (code - 0xAC00) % 28 ? parts[0] : parts[1];
}

// 받침 유무로 "로/으로" 선택
function roJosa(word) {
  let s = String(word).replace(/\s+$/, "");
  while (s.length && /[)\]"'”’]/.test(s.charAt(s.length - 1))) s = s.substring(0, s.length - 1);
  const code = s.length ? s.charCodeAt(s.length - 1) : 0;
  if (code < 0xAC00 || code > 0xD7A3) return "로";
  const jong = (code - 0xAC00) % 28;
  if (jong === 0 || jong === 8) return "로";   // 받침 없음 또는 ㄹ
  return "으로";
}

// 클레어님 제안(회의록 12/09): "어떤 툴로 어떤 대상에게 어떤 목표 교육" — 원고의 한 문장을 그대로 쓴다
function leadSentence(c) { return c.lead; }

// 구간별 스타일이 섞인 문단 흐름(줄바꿈 자동). segs=[{text,style,color}]
function flow(f, x, y, w, segs, opts) {
  const lineGap = (opts && opts.lineGap) || 3;
  const tokens = [];
  segs.forEach((sg) => {
    const parts = String(sg.text).split(" ");
    parts.forEach((p, i) => {
      if (p === "" && i > 0) return;
      tokens.push({ text: p, style: sg.style, color: sg.color });
    });
  });
  let cx = x, cy = y, lineH = 0, hasTok = false, lastBottom = y;
  tokens.forEach((tk) => {
    if (tk.text === "") return;
    const lh = TOKENS.type[tk.style].lineHeight;
    const tw = lineWidth(f, tk.text, tk.style);
    const sp = hasTok ? lineWidth(f, " ", tk.style) : 0;
    if (hasTok && cx + sp + tw > x + w + 0.4) {
      cy += lineH + lineGap;
      cx = x; lineH = 0; hasTok = false;
    }
    const spNow = hasTok ? lineWidth(f, " ", tk.style) : 0;
    text(f, tk.text, cx + spNow, cy, null, tk.style, tk.color);
    cx += spNow + tw;
    lineH = Math.max(lineH, lh);
    hasTok = true;
    lastBottom = cy + lineH;
  });
  return lastBottom;
}

function newPage(n, label) {
  const f = figma.createFrame();
  f.resize(PW, PH);
  f.name = "p" + pad2(n) + " " + label;
  f.fills = [paint(C.paper)];
  f.clipsContent = true;
  figma.currentPage.appendChild(f);
  return f;
}

function runningHead(f, page, leftText, rightText, code) {
  const x = MX;
  if (code) rect(f, x, G.runningHeadY + 2, 6, 6, sec(code).base);
  text(f, leftText, x + (code ? 12 : 0), G.runningHeadY, null, "label", C.body);
  text(f, rightText, x, G.runningHeadY, CW, "label", code ? sec(code).base : C.body, { align: "RIGHT" });
  hline(f, x, G.runningRuleY, CW, C.line);
}
function folio(f, page) {
  const x = MX;
  text(f, String(page), x, G.folioY, CW, "caption", C.muted, { align: "RIGHT" });
  text(f, "ABLEARN 2027 업종별 AX 사례집", x, G.folioY, CW, "caption", C.muted, { align: "LEFT" });
}

// 표: cols=[{w, align, style, color}], 반환값 = 표 아래 y
function table(f, x, y, cols, header, rows, opts) {
  const P = TOKENS.table;
  const padY = (opts && opts.padY !== undefined) ? opts.padY : P.padY;
  const width = cols.reduce((a, c) => a + c.w, 0);
  const headStyle = (opts && opts.headStyle) || "label";
  const bodyStyle = (opts && opts.bodyStyle) || "table";
  let cy = y;
  if (header) {
    const hh = TOKENS.type[headStyle].lineHeight + padY * 2;
    rect(f, x, cy, width, hh, C[P.headFill]);
    let cx = x;
    header.forEach((h, i) => {
      text(f, h, cx + P.padX, cy + padY, cols[i].w - P.padX * 2, headStyle, C.body, { align: cols[i].align || "LEFT" });
      cx += cols[i].w;
    });
    cy += hh;
  }
  rows.forEach((row) => {
    let cx = x;
    let maxH = 0;
    row.forEach((cell, i) => {
      const style = (cols[i] && cols[i].style) || bodyStyle;
      const color = (cols[i] && cols[i].color) || C.ink;
      const t = text(f, cell, cx + P.padX, cy + padY, cols[i].w - P.padX * 2, style, color, { align: (cols[i] && cols[i].align) || "LEFT" });
      maxH = Math.max(maxH, t.height);
      cx += cols[i].w;
    });
    cy += maxH + padY * 2;
    hline(f, x, cy, width, C[P.rule]);
  });
  return cy;
}

function hbar(f, x, y, labelW, maxW, label, value, maxValue, hex, valueLabel) {
  const ch = TOKENS.chart;
  text(f, label, x, y - 3, labelW - 8, "table", C.ink);
  const w = maxValue > 0 ? Math.max(2, (value / maxValue) * maxW) : 0;
  rect(f, x + labelW, y, w, ch.barHeight, hex);
  text(f, valueLabel !== undefined ? valueLabel : String(value), x + labelW + w + 6, y - 3, null, "table", C.ink);
  return y + ch.barHeight + ch.barGap + 6;
}

function sectionByCode(code) { return SECTIONS.find((s) => s.code === code); }
function shortName(name) { return name.replace(/ · /g, "·"); }
function casePage(c) { return PAGEMAP.caseStart[c.no]; }

// ───────────────────────── 4. 페이지 구성표 ─────────────────────────
// 49쪽: 표지 · 앞단 1p · 목차 1p · (산업 디바이더+개요)×5 · 사례 31p · 프레임 2p · 제안 · 부록 · 뒤표지
const PAGES = [];
const PAGEMAP = { caseStart: {}, sectionStart: {} };
(function buildPageList() {
  PAGES.push({ n: 1, type: "cover", label: "표지" });
  PAGES.push({ n: 2, type: "intro", label: "앞단 현장 맞춤형 설계" });
  PAGES.push({ n: 3, type: "toc", label: "목차" });
  let p = 4;
  SECTIONS.forEach((s) => {
    PAGEMAP.sectionStart[s.code] = p;
    PAGES.push({ n: p, type: "div", sec: s, label: s.code + " " + shortName(s.name) + " 디바이더" });
    PAGES.push({ n: p + 1, type: "secov", sec: s, label: s.code + " " + shortName(s.name) + " 섹션 개요" });
    p += 2;
    CASES.filter((c) => c.sec === s.code).forEach((c) => {
      PAGEMAP.caseStart[c.no] = p;
      PAGES.push({ n: p, type: "case", c: c, label: "CASE " + pad2(c.no) + " " + c.name });
      p += 1;
    });
  });
  PAGES.push({ n: p, type: "frameL", label: "툴 환경으로 찾기" });
  PAGES.push({ n: p + 1, type: "frameR", label: "대상별 학습 경로" });
  PAGES.push({ n: p + 2, type: "cta", label: "에이블런 제안" });
  PAGES.push({ n: p + 3, type: "appx", label: "부록 툴로 찾기" });
  PAGES.push({ n: p + 4, type: "back", label: "뒤표지" });
  PAGEMAP.frame = p; PAGEMAP.cta = p + 2; PAGEMAP.appx = p + 3; PAGEMAP.last = p + 4;
})();

// ───────────────────────── 5. 페이지 빌더 ─────────────────────────
function buildCover(f, n) {
  const x = MX;
  text(f, "전사 임직원을 위한 현업 밀착형 AI & 데이터 교육", x, 96, CW, "lead", C.body);
  const t = text(f, "2027\n업종별 AX 사례집", x, 124, CW, "cover", C.ink);
  text(f, CASES.length + "개 기업·기관이 어떤 툴로, 누구에게, 무엇을 가르쳤는지 한 장씩 정리했습니다.", x, bottom(t) + S.md, CW, "body", C.body);
  // 유닛 차트: 1칸 = 1사례, 산업 색
  const cell = 40, gap = 8, perRow = 8;
  const gy = 372;
  CASES.forEach((c, i) => {
    const col = i % perRow, row = Math.floor(i / perRow);
    rect(f, x + col * (cell + gap), gy + row * (cell + gap), cell, cell, sec(c.sec).base, { radius: TOKENS.radius.chip, name: "case " + c.no });
  });
  let ly = gy + 4 * (cell + gap) + S.md;
  let lx = x;
  SECTIONS.forEach((s) => {
    const cnt = CASES.filter((c) => c.sec === s.code).length;
    rect(f, lx, ly + 2, 7, 7, sec(s.code).base);
    const lt = text(f, shortName(s.name) + " " + cnt, lx + 11, ly, null, "caption", C.body);
    lx += lt.width + 22;
    if (lx > x + CW - 90) { lx = x; ly += 16; }
  });
  hline(f, x, 700, CW, C.ink, TOKENS.stroke.rule);
  text(f, "ABLEARN", x, 714, null, "h2", C.ink, { name: "로고 자리 (CD팀 원본으로 교체)" });
  text(f, "(주)에이블런", x, 714, CW, "small", C.body, { align: "RIGHT" });
  text(f, "AI가 쉬워진다, 디지털 프리스쿨 에이블런", x, 738, CW, "caption", C.muted);
}

// p2 — 앞단 1페이지: 왜 현장 맞춤형 설계인가 (3자 대면 미팅)
function buildIntro(f, n) {
  const x = MX;
  runningHead(f, n, "WHY ABLEARN", "이 책을 펴내며");
  text(f, "현장 맞춤형 설계", x, 56, null, "label", C.primary);
  const h = text(f, "정해진 교안 대신,\n세 사람이 먼저 만납니다", x, 70, CW, "h1", C.ink);
  const lead = text(f, "표준 교안을 그대로 들고 가지 않습니다. 교육 전에 HR 담당자·에이블런 강사·현업 실무자가 한자리에서 실제 업무 화면과 양식을 같이 봅니다.", x, bottom(h) + 10, 460, "lead", C.body);
  let y = bottom(lead) + 18;
  const roles = [["HR 담당자", "무엇이 오래 걸리는지"], ["에이블런 강사", "허용된 툴로 어디까지 되는지"], ["현업 실무자", "교육 날 무엇을 만들지"]];
  const rw = (CW - 24) / 3;
  roles.forEach((r, i) => {
    const rx = x + i * (rw + 12);
    rect(f, rx, y, rw, 48, C.primaryTint1, { radius: 24 });
    text(f, r[0], rx, y + 10, rw, "h3", C.primary, { align: "CENTER" });
    text(f, r[1], rx, y + 28, rw, "caption", C.body, { align: "CENTER" });
    if (i < 2) text(f, "+", rx + rw, y + 13, 12, "h2", C.primary, { align: "CENTER" });
  });
  y += 48 + 22;
  // 회의록(12/09): 운영 플로우 4단계는 싣지 않는다 — 3자 미팅이 만드는 차이 한 단락 + 툴 환경 약속
  const why = text(f, "이 미팅에서 정한 것만 커리큘럼에 넣습니다. 외부 AI 접속이 막힌 회사는 사내 MS 365 Copilot만으로, 여러 툴을 쓰는 회사는 일마다 툴을 나눠 실습을 짭니다.", x, y, CW, "body", C.ink);
  y = bottom(why) + 10;
  const envLine = text(f, "툴 환경별 사례 — " + ENVS.map((e) => e.env + " " + e.cases.length + "건").join(" · ") + "  (" + PAGEMAP.frame + "쪽)", x, y, CW, "caption", C.primary);
  y = bottom(envLine) + 22;
  // 숫자 3개
  const metrics = [[String(CASES.length), "기업·기관 사례", SECTIONS.length + "개 산업으로 정리"], [String(SECTIONS.length), "핵심 산업", "유통·제조·금융·IT·공공"], [TOOL_TOTAL + "종", "실무 AI·데이터 툴", "사례마다 사용 툴·툴 환경 표기"]];
  const mw = (CW - 2 * 10) / 3;
  metrics.forEach((m, i) => {
    const mx = x + i * (mw + 10);
    hline(f, mx, y, mw, C.primary, TOKENS.stroke.accent);
    text(f, m[0], mx, y + 10, mw, "number", C.primary);
    text(f, m[1], mx, y + 78, mw, "h3", C.ink);
    text(f, m[2], mx, y + 98, mw, "caption", C.muted);
  });
  y += 122;
  // 사례 페이지 읽는 법
  text(f, "사례 한 장은 이렇게 읽습니다", x, y, null, "h2", C.ink);
  y += 28;
  const guide = [
    ["①", "요약", "기업·대상·규모·사용 툴·툴 환경"],
    ["②", "페인포인트", "교육 전 막히던 일(AS-IS)과 요청"],
    ["③", "배운 것", "우리 직원이 배우는 실습 순서"],
    ["④", "만든 것", "산출물·확인된 수치·코멘트·후기"]
  ];
  const gw = (CW - 3 * 10) / 4;
  let gBottom = y;
  guide.forEach((g, i) => {
    const gx = x + i * (gw + 10);
    text(f, g[0] + " " + g[1], gx, y, gw, "h3", sec(SECTIONS[Math.min(i, 4)].code).base);
    const d = text(f, g[2], gx, y + 20, gw, "caption", C.body);
    gBottom = Math.max(gBottom, bottom(d));
  });
  const noteTop = gBottom + 28;
  hline(f, x, noteTop, CW, C.ink, TOKENS.stroke.rule);
  text(f, "읽는 순서", x, noteTop + 12, null, "label", C.primary);
  text(f, "목차(3쪽)에서 같은 산업·비슷한 규모를 고르고, 사례 맨 위 한 문장으로 툴과 대상을 확인한 뒤 ②에서 우리 회사와 같은 고민인지 봅니다. 사내 보안 조건이 먼저라면 " + PAGEMAP.frame + "쪽 '툴 환경으로 찾기'부터 펼치세요.", x, noteTop + 28, CW, "small", C.body);
  rect(f, 0, 742, PW, 46, C.surface);
  text(f, CASES.length + "개 기업·기관 · " + SECTIONS.length + "개 핵심 산업 · " + TOOL_TOTAL + "종 실무 AI·데이터 툴  |  " + CONTACT.slogan, x, 759, CW, "small", C.ink);
  folio(f, n);
}

// p3 — 간결한 목차 (2단)
function tocBlock(f, x, y, w, s) {
  const sc = sec(s.code);
  const rows = CASES.filter((c) => c.sec === s.code);
  rect(f, x, y, w, 22, sc.tint, { radius: 3 });
  rect(f, x, y, 4, 22, sc.base);
  text(f, s.code + "  " + shortName(s.name), x + 10, y + 5, w - 60, "h3", C.ink);
  text(f, String(PAGEMAP.sectionStart[s.code]) + "p", x, y + 6, w - 6, "label", C.body, { align: "RIGHT" });
  let cy = y + 26;
  const feat = text(f, s.intro1, x, cy, w, "caption", C.body);
  cy = bottom(feat) + 5;
  rows.forEach((c) => {
    const nmT = text(f, c.name, x, cy, 132, "table", C.ink);
    const tgT = text(f, c.tocTarget, x + 134, cy + 1, w - 156, "caption", C.muted);
    text(f, String(casePage(c)), x, cy, w, "table", C.body, { align: "RIGHT" });
    cy += Math.max(nmT.height, tgT.height) + 4.5;
    hline(f, x, cy - 4, w, C.line);
  });
  return cy + 8;
}

function buildToc(f, n) {
  const x = MX;
  runningHead(f, n, "CONTENTS", "목차");
  text(f, "CONTENTS", x, 56, null, "label", C.primary);
  const h = text(f, "산업별 사례 " + CASES.length + "건", x, 70, CW, "h1", C.ink);
  text(f, "같은 산업, 비슷한 규모의 사례부터 골라 보세요. 툴 환경으로 찾으려면 " + PAGEMAP.frame + "쪽, 사용 툴·대상으로 찾으려면 부록(" + PAGEMAP.appx + "쪽)을 봅니다.", x, bottom(h) + 8, 430, "small", C.body);
  const colW = 240, colGap = CW - colW * 2;   // 15
  let yL = 142, yR = 142;
  SECTIONS.forEach((s, i) => {
    if (i < 2) yL = tocBlock(f, x, yL, colW, s);
    else yR = tocBlock(f, x + colW + colGap, yR, colW, s);
  });
  let y = Math.max(yL, yR) + 18;
  hline(f, x, y, CW, C.ink, TOKENS.stroke.rule);
  // 이 책의 구성
  text(f, "이 책의 구성", x, y + 12, null, "label", C.primary);
  const flowItems = [
    ["앞단 — 3자 미팅 맞춤 설계", "2"],
    ["산업별 사례 " + CASES.length + "건", (PAGEMAP.caseStart[CASES[0].no] + "~" + PAGEMAP.caseStart[CASES[CASES.length - 1].no])],
    ["툴 환경 · 대상으로 찾기", PAGEMAP.frame + "~" + (PAGEMAP.frame + 1)],
    ["에이블런 제안", String(PAGEMAP.cta)],
    ["부록 — 툴·대상으로 찾기", String(PAGEMAP.appx)]
  ];
  const fw = (CW - 4 * 8) / 5;
  flowItems.forEach((it, i) => {
    const fx = x + i * (fw + 8);
    rect(f, fx, y + 28, fw, 46, C.surface, { radius: 4 });
    text(f, it[0], fx + 8, y + 34, fw - 16, "caption", C.ink);
    text(f, it[1] + "쪽", fx + 8, y + 58, fw - 16, "label", C.primary);
  });
  y += 28 + 46 + 16;
  // 많이 쓴 툴 (상위 6개 — 한 줄 안에. 전체 집계는 부록)
  text(f, "많이 쓴 툴", x, y, null, "label", C.body);
  flow(f, x + 58, y - 2, CW - 58, TOOL_COUNTS.slice(0, 6).map((t, i) => (
    { text: t[0] + " " + t[1] + "건", style: "small", color: i === 0 ? C.primary : C.body }
  )).reduce((acc, sg, i) => acc.concat(i ? [{ text: "·", style: "small", color: C.muted }, sg] : [sg]), []), { lineGap: 3 });
  folio(f, n);
}

function buildDivider(f, n, s) {
  const sc = sec(s.code);
  rect(f, 0, 0, PW, PH, sc.base, { name: "section bg" });
  const x = MX;
  const cnt = CASES.filter((c) => c.sec === s.code).length;
  text(f, s.code, x, 120, null, "divNumber", sc.on);
  const nm = text(f, s.name, x, 274, CW, "display", sc.on);
  const i1 = text(f, s.intro1, x, bottom(nm) + S.lg, 430, "lead", sc.on);
  const i2 = text(f, s.intro2, x, bottom(i1) + S.md, 430, "body", sc.on);
  hline(f, x, 690, CW, sc.on, TOKENS.stroke.rule);
  text(f, cnt + "개 기업·기관", x, 704, null, "label", sc.on);
  text(f, CASES.filter((c) => c.sec === s.code).map((c) => c.name).join(" · "), x, 722, CW, "small", sc.on);
}

function sectionStats(s) {
  const cs = CASES.filter((c) => c.sec === s.code);
  const tc = {};
  cs.forEach((c) => (TOOL_PER_CASE[c.name] || []).forEach((t) => { tc[t] = (tc[t] || 0) + 1; }));
  const toolKeys = Object.keys(tc).sort((a, b) => tc[b] - tc[a]);
  const tierOf = {};
  Object.keys(TIERS).forEach((t) => TIERS[t].forEach((nm) => { tierOf[nm] = t; }));
  const tcnt = {};
  cs.forEach((c) => { const t = tierOf[c.name]; if (t) tcnt[t] = (tcnt[t] || 0) + 1; });
  const tierKeys = Object.keys(tcnt).sort((a, b) => tcnt[b] - tcnt[a]);
  return {
    n: cs.length,
    tool: toolKeys[0] || "", toolN: tc[toolKeys[0]] || 0,
    tier: tierKeys[0] || "", tierN: tcnt[tierKeys[0]] || 0
  };
}

function buildSecOverview(f, n, s) {
  const x = MX;
  const sc = sec(s.code);
  runningHead(f, n, s.code + " " + shortName(s.name), "산업 특징과 수록 사례", s.code);
  const kk = text(f, s.name, x, 60, CW, "h1", C.ink);
  const lead = text(f, s.intro1 + " " + s.intro2, x, bottom(kk) + 8, 450, "lead", C.body);
  const st = sectionStats(s);
  const statLine = "사례 " + st.n + "건  ·  가장 많이 쓴 툴 " + st.tool + " " + st.toolN + "건  ·  주요 교육 대상 " + st.tier + " " + st.tierN + "건";
  const stT = text(f, statLine, x, bottom(lead) + 8, CW, "small", sc.base);
  let y = bottom(stT) + 24;
  text(f, "이 산업에서 자주 받은 의뢰", x, y, null, "h2", C.ink);
  y += 30;
  s.requests.forEach((r) => {
    rect(f, x, y + 2, 4, 34, sc.base);
    const a = text(f, r[0], x + 14, y, CW - 14, "h3", C.ink);
    const b = text(f, r[1], x + 14, bottom(a) + 2, CW - 14, "small", C.body);
    y = bottom(b) + S.sm;
  });
  y += S.sm;
  text(f, "수록 사례", x, y, null, "h2", C.ink);
  y += 30;
  const rows = CASES.filter((c) => c.sec === s.code).map((c) => [c.name, c.tocTarget, c.toolsShort, String(casePage(c))]);
  // 남는 높이를 행 여백으로 나눠 표가 페이지를 고르게 채우도록
  const need = rows.length * 13.5 + (rows.length + 1) * 9 + 11.5 + 9;
  const extra = 742 - y - need;
  const padY = extra > 0 ? Math.min(18, 4.5 + extra / (rows.length * 2 + 2)) : 4.5;
  table(f, x, y, [{ w: 120 }, { w: 132 }, { w: 203 }, { w: 40, align: "RIGHT" }], ["기업", "대상 · 규모", "사용 툴", "쪽"], rows, { padY: padY });
  folio(f, n);
}

// ── 사례 1페이지 ────────────────────────────────────────────
const CASE_W = { left: 272, gap: 14 };
const LAYOUT_WARN = [];
CASE_W.right = CW - CASE_W.left - CASE_W.gap;

function caseHead(f, n, c, s, sc) {
  runningHead(f, n, c.sec + " " + shortName(s.name), "CASE " + pad2(c.no), c.sec);
  text(f, "CASE " + pad2(c.no) + "   " + shortName(s.name), MX, 54, CW, "label", sc.base);
}

function summaryCard(f, x, y, c, sc) {
  const pad = 12;
  const segs = [
    { text: "기업", style: "label", color: sc.base },
    { text: c.company, style: "small", color: C.ink },
    { text: "·", style: "small", color: C.muted },
    { text: "대상", style: "label", color: sc.base },
    { text: c.target, style: "small", color: C.ink },
    { text: "·", style: "small", color: C.muted },
    { text: "규모", style: "label", color: sc.base },
    { text: c.size, style: "smallBold", color: C.ink },
    { text: "·", style: "small", color: C.muted },
    { text: "사용 툴", style: "label", color: sc.base },          // 라벨은 줄바꿈으로 쪼개지지 않게 NBSP
    { text: c.tools, style: "smallBold", color: sc.base },
    { text: "·", style: "small", color: C.muted },
    { text: "툴 환경", style: "label", color: sc.base },
    { text: c.envDetail ? c.env + " — " + c.envDetail : c.env, style: "small", color: C.ink }
  ];
  const bar = rect(f, x, y, CW, 10, sc.tint, { radius: TOKENS.radius.card, name: "① 요약" });
  rect(f, x, y, 3, 10, sc.base, { name: "① 강조 바" });
  const b = flow(f, x + pad, y + pad, CW - pad * 2, segs, { lineGap: 3 });
  const h = b - y + pad;
  bar.resize(CW, h);
  return y + h;
}

function painCard(f, x, y, w, c, sc) {
  const pad = 12;
  const inner = w - pad * 2;
  // 회의록: 페인포인트 = 교육 도입 배경 + 문제 정의. '배경' 줄은 ① 요약(기업)과 겹쳐 v4에서 뺐다(MECE).
  const rows = [["AS-IS 현장 문제", c.problem, "h3"], ["요청 사항", c.ask, "body"]];
  const last = rows.length - 1;
  const hs = rows.map((r) => measureH(f, r[1], inner, r[2]));
  let h = pad + 22 + 10;
  rows.forEach((r, i) => { h += 11.5 + 3 + hs[i] + (i < last ? 10 : 0); });
  h += pad;
  rect(f, x, y, w, h, sc.tint, { radius: TOKENS.radius.card, name: "② 페인포인트" });
  rect(f, x, y, 4, h, sc.base, { name: "강조 바" });
  text(f, "② 페인포인트", x + pad, y + pad, inner, "h2", C.ink);
  text(f, "교육 전 막히던 일", x + pad, y + pad + 5, inner, "caption", C.muted, { align: "RIGHT" });
  let cy = y + pad + 26;
  rows.forEach((r, i) => {
    text(f, r[0], x + pad, cy, inner, "label", sc.base);
    cy += 11.5 + 3;
    if (i === 0) rect(f, x + pad - 6, cy - 4, inner + 12, hs[i] + 8, C.paper, { radius: 4 });   // AS-IS는 흰 판 + 볼드
    const t = text(f, r[1], x + pad, cy, inner, r[2], r[2] === "h3" ? C.ink : C.body);
    cy = bottom(t) + (i < last ? 10 : 0);
  });
  return y + h;
}

function curricBlock(f, x, y, w, c, sc, targetH) {
  const numW = 22;
  text(f, "③ 배운 것", x, y, w, "h2", C.ink);
  text(f, "실습 순서 그대로", x, y + 5, w, "caption", C.muted, { align: "RIGHT" });
  const ct = text(f, c.courseTitle, x, y + 28, w, "h3", sc.base);
  let cy = bottom(ct) + 8;
  const stepW = w - numW;
  const items = c.curriculum.map((st) => text(f, st, x + numW, 0, stepW, "small", C.ink));
  const hs = items.map((t) => Math.max(15, t.height));
  const natural = hs.reduce((a, b) => a + b, 0) + 6 * (items.length - 1);
  const room = Math.max(0, (targetH || 0) - (cy - y) - natural);
  const gap = 6 + Math.min(8, items.length > 1 ? room / (items.length - 1) : 0);
  items.forEach((t, i) => {
    t.y = cy + 1;
    circle(f, x, cy + 1, 15, sc.base);
    text(f, String(i + 1), x, cy + 3, 15, "caption", C.paper, { align: "CENTER" });
    cy += hs[i] + (i < items.length - 1 ? gap : 0);
  });
  return cy + 1;
}

function resultsBand(f, x, y, c, sc, photoH) {
  text(f, "④ 만든 것과 현장", x, y, null, "h2", C.ink);
  text(f, "산출물 · 확인된 수치 · 운영 사진", x, y + 4, CW, "caption", C.muted, { align: "RIGHT" });
  const top = y + 24;
  const wA = 195, wB = 165, gap = 10;
  const wC = CW - wA - wB - gap * 2;
  // A: 산출물 결과 사진
  rect(f, x, top, wA, photoH, C.photo, { radius: 2, name: "산출물 사진" });
  text(f, "산출물 결과 사진", x + 8, top + 7, wA - 16, "label", C.body);
  text(f, "수강생이 만든 결과물 캡처로 교체", x + 8, top + photoH - 20, wA - 16, "caption", C.muted);
  // B: 산출물 01~03
  text(f, "산출물 " + pad2(c.outputs.length) + "종", x + wA + gap, top, wB, "label", sc.base);
  let cy = top + 16;
  c.outputs.forEach((o, i) => {
    const t = text(f, pad2(i + 1) + "  " + o, x + wA + gap, cy, wB, "caption", C.ink);
    cy = bottom(t) + 6;
  });
  // TO-BE 수치: 원고에 실측값이 있는 사례만(만족도·사후진단). 없는 수치는 만들지 않는다.
  if (c.metric) {
    cy += 4;
    hline(f, x + wA + gap, cy, wB, sc.base, TOKENS.stroke.rule);
    text(f, "확인된 수치", x + wA + gap, cy + 6, wB, "label", sc.base);
    text(f, c.metric, x + wA + gap, cy + 21, wB, "smallBold", C.ink);
  }
  // C: 교육 운영 현장 사진
  const cx = x + wA + wB + gap * 2;
  rect(f, cx, top, wC, photoH, C.photo, { radius: 2, name: "운영 사진" });
  text(f, "교육 운영 현장", cx + 8, top + 7, wC - 16, "label", C.body);
  text(f, "기존 운영 사진으로 교체", cx + 8, top + photoH - 20, wC - 16, "caption", C.muted);
  return top + photoH;
}

function commentBand(f, x, y, c, sc) {
  const leftW = 292, gap = 12;
  const rightW = CW - leftW - gap;
  const cmH = measureH(f, c.comment, leftW - 14, "body");
  const rvH = measureH(f, c.review, rightW, "small");
  text(f, "ABLEARN 코멘트", x + 14, y, null, "label", sc.base);
  const cm = text(f, c.comment, x + 14, y + 15, leftW - 14, "body", C.ink);
  rect(f, x, y, 3, bottom(cm) - y, sc.base);
  text(f, "수강생 후기", x + leftW + gap, y, null, "label", C.body);
  // 후기 원문이 없는 사례는 따옴표 없이 회색 안내문으로
  if (c.reviewIsQuote) text(f, "“" + c.review + "”", x + leftW + gap, y + 15, rightW, "small", C.body);
  else text(f, c.review, x + leftW + gap, y + 15, rightW, "caption", C.muted);
  return y + Math.max(cmH, rvH) + 15;
}

function buildCase(f, n, c) {
  const s = sectionByCode(c.sec);
  const sc = sec(c.sec);
  const x = MX;
  caseHead(f, n, c, s, sc);
  const nm = text(f, c.name, x, 66, CW, "h1", C.ink);
  // 헤드라인 = AS-IS → TO-BE 후킹 한 줄 (3초 안에 페인포인트가 읽히도록 이름 바로 아래)
  const hd = text(f, c.headline, x, bottom(nm) + 2, CW, "h2", sec(c.sec).base);
  // 회의록 한 문장 포맷: [툴]로 [대상]에게 [목표] 교육 — 툴 구간만 산업색 볼드
  const lead = text(f, leadSentence(c), x, bottom(hd) + 4, CW, "small", C.body);
  lead.setRangeFills(0, String(c.leadTools).length, [paint(sc.base)]);
  let y = bottom(lead) + 8;
  y = summaryCard(f, x, y, c, sc) + 12;
  // ② 페인포인트 | ③ 적용한 커리큘럼
  const painBottom = painCard(f, x, y, CASE_W.left, c, sc);
  const rowH = painBottom - y;
  const curBottom = curricBlock(f, x + CASE_W.left + CASE_W.gap, y, CASE_W.right, c, sc, rowH);
  y = Math.max(painBottom, curBottom) + 14;
  // ④ 결과와 현장 + 코멘트 밴드 (하단 고정)
  const cmH = Math.max(measureH(f, c.comment, 278, "body"), measureH(f, c.review, 191, "small")) + 15;
  const cmTop = LIMIT - cmH;
  const avail = cmTop - 12 - (y + 24);
  const photoH = Math.min(240, Math.max(110, avail));
  const resBottom = resultsBand(f, x, y, c, sc, photoH);
  commentBand(f, x, cmTop, c, sc);
  if (photoH > avail) LAYOUT_WARN.push("CASE " + c.no + " 사진 자리 초과 " + (photoH - avail).toFixed(1));
  folio(f, n);
}

// ── 뒤쪽 고정 페이지 ───────────────────────────────────────
function buildFrameL(f, n) {
  const x = MX;
  // 회의록(12/09): 운영 4단계 프레임은 이미 있는 자료라 삭제.
  // 고객이 가장 많이 묻는 '보안 환경에서 툴 사용 가능성'에 답하는 페이지로 교체.
  runningHead(f, n, "툴 환경으로 찾기", "보안 조건별 사례");
  text(f, "TOOL ENVIRONMENT", x, 56, null, "label", C.primary);
  const h = text(f, "외부 AI가 막혀 있어도\n할 수 있는 교육이 있습니다", x, 70, CW, "h1", C.ink);
  const l = text(f, "“우리 회사는 외부 AI 접속이 안 되는데 가능할까요?” 상담에서 가장 많이 받는 질문입니다. " + CASES.length + "개 사례를 사내 툴 환경으로 다시 묶었습니다.", x, bottom(h) + 10, 460, "lead", C.body);
  let y = bottom(l) + 22;
  ENVS.forEach((e) => {
    const cs = e.cases.map((nm) => CASES.find((c) => c.name === nm)).filter((c) => c);
    rect(f, x, y + 2, 4, 30, C.primary);
    const a = text(f, e.env, x + 14, y, 150, "h3", C.ink);
    text(f, cs.length + "건", x + 14, bottom(a) + 2, 150, "small", C.primary);
    const d = text(f, e.who, x + 170, y, CW - 170, "small", C.body);
    const nms = text(f, cs.map((c) => c.name + " " + casePage(c)).join(" · "), x + 170, bottom(d) + 3, CW - 170, "small", C.ink);
    y = Math.max(bottom(nms), y + 40) + 12;
    hline(f, x, y - 6, CW, C.line);
  });
  y += 8;
  text(f, "숫자는 사례 페이지 쪽수입니다. 각 사례 ① 요약의 '툴 환경' 칸에 보안 조건을 함께 적었습니다.", x, y, CW, "caption", C.muted);
  folio(f, n);
}

function buildFrameR(f, n) {
  const x = MX;
  runningHead(f, n, "대상으로 찾기", "대상별 학습 경로");
  const hh = text(f, "누구를 가르치느냐에 따라\n배우는 것이 달라집니다", x, 82, CW, "h1", C.ink);
  text(f, CASES.length + "개 사례를 교육 대상 기준으로 다시 묶으면 네 갈래가 보입니다.", x, bottom(hh) + 12, CW, "body", C.body);
  const lanes = [
    ["리더·핵심인재", "AI 도입 판단 기준, 부서 과제 찾기, 경영 데이터 분석"],
    ["직무 실무자", "마케팅·디자인·R&D·영업·보험 데이터처럼 직무 순서 그대로의 실습"],
    ["전사 임직원", "생성형 AI 실무 기초 → 문서·보고서·엑셀 자동화 → 직무별 심화"],
    ["입문·예비 인력", "AI 결과를 검증하는 습관, 보고서·수업 자료 기본기"]
  ];
  let y = 208;
  const maxW = CW - 120;
  const maxTier = Math.max.apply(null, lanes.map((ln) => (TIERS[ln[0]] || []).length));
  lanes.forEach((ln, i) => {
    const names = TIERS[ln[0]] || [];
    text(f, ln[0], x, y, 112, "h3", C.ink);
    text(f, names.length + "건", x, y + 18, 112, "small", C.primary);
    const w = (names.length / maxTier) * maxW;
    rect(f, x + 120, y, w, 14, i === 2 ? C.primary : C.primaryTint3);
    const d = text(f, ln[1], x + 120, y + 24, maxW, "small", C.ink);
    const e = text(f, names.join(" · "), x + 120, bottom(d) + 4, maxW, "caption", C.muted);
    y = bottom(e) + 26;
    hline(f, x, y - 12, CW, C.line);
  });
  text(f, "교육 대상 칸 기준 편집 분류(" + CASES.length + "건). 같은 기업이 여러 대상으로 이어진 경우 첫 과정 대상으로 분류했습니다.", x, y, CW, "caption", C.muted);
  // 대상별 많이 쓴 툴·산업
  let ty = y + 34;
  hline(f, x, ty, CW, C.ink, TOKENS.stroke.rule);
  text(f, "대상별로 많이 쓴 툴", x, ty + 12, null, "label", C.primary);
  const tierOf2 = {};
  Object.keys(TIERS).forEach((t) => TIERS[t].forEach((nm) => { tierOf2[nm] = t; }));
  const rows2 = Object.keys(TIERS).map((tier) => {
    const cs = CASES.filter((c) => tierOf2[c.name] === tier);
    const tc = {};
    cs.forEach((c) => (TOOL_PER_CASE[c.name] || []).forEach((t) => { tc[t] = (tc[t] || 0) + 1; }));
    const tk = Object.keys(tc).sort((a, b) => tc[b] - tc[a])[0];
    const sc2 = {};
    cs.forEach((c) => { sc2[c.sec] = (sc2[c.sec] || 0) + 1; });
    const sk = Object.keys(sc2).sort((a, b) => sc2[b] - sc2[a])[0];
    return [tier, cs.length + "건", tk ? tk + " " + tc[tk] + "건" : "툴 미사용", shortName(sectionByCode(sk).name) + " " + sc2[sk] + "건"];
  });
  table(f, x, ty + 32, [
    { w: 150, style: "h3" }, { w: 52, align: "RIGHT", color: C.body },
    { w: 168, color: C.ink }, { w: CW - 150 - 52 - 168, color: C.body }
  ], null, rows2, { bodyStyle: "small", padY: 7 });
  folio(f, n);
}

function buildCta(f, n) {
  const x = MX;
  runningHead(f, n, "ABLEARN PROPOSAL", "에이블런 제안");
  text(f, "ABLEARN PROPOSAL", x, 56, null, "label", C.primary);
  text(f, "우리 회사에 맞는 과정,\n이렇게 시작하세요", x, 70, CW, "h1", C.ink);
  const steps = [
    ["01", "찾기", "산업·교육 대상·툴 환경으로 목차(3쪽), 툴 환경(" + PAGEMAP.frame + "쪽), 부록(" + PAGEMAP.appx + "쪽)에서 비슷한 사례 2~3개를 고릅니다."],
    ["02", "비교", "고른 사례의 AS-IS 현장 문제와 산출물을 우리 회사 상황과 견줘 봅니다."],
    ["03", "상담", "가장 고민되는 부분만 잠시 상담해도 괜찮습니다. HR 담당자·강사·현업 실무자가 함께 보는 3자 미팅부터 시작합니다."]
  ];
  let y = 168;
  steps.forEach((s) => {
    text(f, s[0], x, y, null, "number", C.primary, { size: 36, lineHeight: 40 });
    text(f, s[1], x + 72, y + 2, CW - 72, "h2", C.ink);
    const d = text(f, s[2], x + 72, y + 26, CW - 72, "body", C.body);
    y = Math.max(y + 52, bottom(d)) + 22;
    hline(f, x, y - 10, CW, C.line);
  });
  y += 12;
  rect(f, x, y, CW, 160, C.primary, { radius: TOKENS.radius.card });
  text(f, "교육 문의", x + S.lg, y + S.lg, null, "label", C.paper);
  // '업계 1위'는 근거(출처·기준)가 없어 삭제 — 사례 수 같은 확인된 사실로 대체
  const m = text(f, "같은 산업, 비슷한 규모 회사의 실제 교육 사례부터 우리 회사 맞춤 과정까지 함께 보겠습니다.", x + S.lg, y + S.lg + 20, CW - S.xxl, "h2", C.paper);
  text(f, CONTACT.tel + "    " + CONTACT.mail, x + S.lg, bottom(m) + S.md, CW - S.xxl, "lead", C.paper);
  text(f, CONTACT.addr, x + S.lg, bottom(m) + S.md + 28, CW - S.xxl, "small", C.paper);
  // 상담 전 점검표
  let cy = y + 196;
  hline(f, x, cy, CW, C.ink, TOKENS.stroke.rule);
  text(f, "상담 전에 정리해 두면 좋은 것", x, cy + 12, null, "label", C.primary);
  const checks = [
    "우리 산업 사례 2~3건의 쪽수를 적어 둡니다.",
    "가장 비슷한 페인포인트(배경·현장 문제)를 한 줄로 정리합니다.",
    "교육 대상과 인원, 사내에서 허용된 AI 툴(보안 조건)을 확인합니다.",
    "교육 후 남기고 싶은 산출물 1~3가지를 정합니다."
  ];
  let yy = cy + 34;
  checks.forEach((c0, i) => {
    rect(f, x, yy + 2, 11, 11, null, { stroke: C.body, strokeWeight: 1 });
    const t = text(f, c0, x + 20, yy - 1, CW - 20, "small", C.body);
    yy = bottom(t) + 10;
  });
  folio(f, n);
}

function buildAppx(f, n) {
  const x = MX;
  runningHead(f, n, "APPENDIX", "툴·대상으로 찾기");
  text(f, "부록 — 툴·대상으로 찾기", x, 54, null, "h2", C.ink);
  text(f, "우리 회사가 쓰는 툴과 교육 대상에서 출발해, 가장 가까운 사례의 쪽수를 바로 찾습니다.", x, 82, CW, "small", C.body);

  const groups = [
    ["ChatGPT · GPTs", ["ChatGPT", "GPTs"]],
    ["MS Copilot", ["Copilot"]],
    ["Claude · Gemini · NotebookLM", ["Claude", "Gemini", "NotebookLM"]],
    ["Excel · Google Sheets · 데이터 툴", ["Excel", "Google Sheets", "Python", "Power BI"]],
    ["이미지 생성 (Firefly · Bing · Midjourney)", ["Adobe Firefly", "Bing", "Midjourney"]],
    ["문서·자료 AI (AskYourPDF · ChatDOC · SlidesGPT)", ["AskYourPDF", "ChatDOC", "SlidesGPT"]],
    ["Gamma · Canva", ["Gamma", "Canva"]],
    ["소셜 데이터 (썸트렌드·소셜 빅데이터)", ["썸트렌드", "소셜 빅데이터"]]
  ];
  const used = groups.reduce((a, g) => a.concat(g[1]), []);
  const groupNames = (keys) => CASES.filter((c) => {
    const ts = TOOL_PER_CASE[c.name] || [];
    return keys.some((k) => ts.indexOf(k) >= 0);
  });

  // 왼쪽: 툴로 찾기
  const lw = 292;
  let y = 118;
  text(f, "툴로 찾기", x, y, lw, "h3", C.primary);
  y += 20;
  groups.forEach((g) => {
    const cases = groupNames(g[1]);
    if (!cases.length) return;
    text(f, g[0] + "  " + cases.length + "건", x, y, lw, "label", C.body);
    const t = text(f, cases.map((c) => c.name + " " + casePage(c)).join(" · "), x, y + 14, lw, "small", C.ink);
    y = bottom(t) + 9;
  });
  const rest = CASES.filter((c) => {
    const ts = TOOL_PER_CASE[c.name] || [];
    return ts.length && !ts.some((t) => used.indexOf(t) >= 0);
  });
  if (rest.length) {
    text(f, "그 외 툴  " + rest.length + "건", x, y, lw, "label", C.body);
    const t = text(f, rest.map((c) => c.name + " " + casePage(c)).join(" · "), x, y + 14, lw, "small", C.ink);
    y = bottom(t) + 15;
  }
  const unknown = CASES.filter((c) => (TOOL_PER_CASE[c.name] || []).length === 0);
  if (unknown.length) text(f, "툴 미사용·강의형  " + unknown.length + "건 — " + unknown.map((c) => c.name).join(" · "), x, y, lw, "caption", C.body);

  // 오른쪽: 대상으로 찾기
  const rx = x + lw + 24;
  const rw = CW - lw - 24;
  let ry = 118;
  text(f, "교육 대상으로 찾기", rx, ry, rw, "h3", C.primary);
  ry += 20;
  Object.keys(TIERS).forEach((tier) => {
    const names = TIERS[tier];
    text(f, tier + "  " + names.length + "건", rx, ry, rw, "label", C.body);
    const t = text(f, names.map((nm) => {
      const c = CASES.find((cc) => cc.name === nm);
      return nm + (c ? " " + casePage(c) : "");
    }).join(" · "), rx, ry + 14, rw, "small", C.ink);
    ry = bottom(t) + 9;
  });
  text(f, "숫자는 사례 페이지 쪽수입니다. '사용 툴' 칸 기준 집계(표기 변형 병합, GPTs 별도, 후속 과정 툴 포함).", x, Math.max(y, ry) + 14, CW, "caption", C.muted);

  // 산업별 요약 — 산업마다 가장 많이 쓴 툴과 주요 교육 대상
  let sy = Math.max(y, ry) + 30;
  hline(f, x, sy, CW, C.ink, TOKENS.stroke.rule);
  text(f, "산업별 요약", x, sy + 12, null, "label", C.primary);
  const sRows = SECTIONS.map((sec0) => {
    const st0 = sectionStats(sec0);
    return [shortName(sec0.name), st0.n + "건", st0.tool + " " + st0.toolN + "건", st0.tier + " " + st0.tierN + "건"];
  });
  table(f, x, sy + 28, [
    { w: 172, style: "h3" }, { w: 52, align: "RIGHT", color: C.body },
    { w: 152, color: C.ink }, { w: CW - 172 - 52 - 152, color: C.body }
  ], null, sRows, { bodyStyle: "caption", padY: 3 });
  folio(f, n);
}

function buildBack(f, n) {
  rect(f, 0, 0, PW, PH, C.ink, { name: "back bg" });
  const x = MX;
  text(f, "가장 고민되는 부분만\n잠시 상담해도 괜찮습니다.", x, 300, CW, "display", C.paper);
  text(f, CONTACT.slogan, x, 430, CW, "lead", C.primaryTint2);
  hline(f, x, 700, CW, C.paper, TOKENS.stroke.hair);
  text(f, CONTACT.tel + "    " + CONTACT.mail, x, 716, CW, "small", C.paper);
  text(f, CONTACT.addr, x, 736, CW, "small", C.paper);
  text(f, "ABLEARN", x, 768, null, "h2", C.paper, { name: "로고 자리" });
}

function buildPage(pg) {
  const f = newPage(pg.n, pg.label);
  switch (pg.type) {
    case "cover": buildCover(f, pg.n); break;
    case "intro": buildIntro(f, pg.n); break;
    case "toc": buildToc(f, pg.n); break;
    case "div": buildDivider(f, pg.n, pg.sec); break;
    case "secov": buildSecOverview(f, pg.n, pg.sec); break;
    case "case": buildCase(f, pg.n, pg.c); break;
    case "frameL": buildFrameL(f, pg.n); break;
    case "frameR": buildFrameR(f, pg.n); break;
    case "cta": buildCta(f, pg.n); break;
    case "appx": buildAppx(f, pg.n); break;
    case "back": buildBack(f, pg.n); break;
    default: throw new Error("알 수 없는 페이지 유형: " + pg.type);
  }
  return f;
}

// ───────────────────────── 6. 배치 ─────────────────────────
function startPosition() {
  const kids = figma.currentPage.children;
  if (!kids || kids.length === 0) return { x: 0, y: 0 };
  let maxRight = -Infinity, minY = Infinity;
  kids.forEach((k) => {
    maxRight = Math.max(maxRight, k.x + k.width);
    minY = Math.min(minY, k.y);
  });
  return { x: maxRight + TOKENS.frameLayout.offsetFromExisting, y: minY };
}

// ───────────────────────── 7. 실행 ─────────────────────────
async function main() {
  await loadFonts();
  const origin = startPosition();
  const L = TOKENS.frameLayout;
  const created = [];
  const errors = [];
  PAGES.forEach((pg, i) => {
    let f = null;
    try {
      f = buildPage(pg);
    } catch (e) {
      errors.push("p" + pg.n + ": " + (e && e.message ? e.message : String(e)));
    }
    if (!f) return;
    const col = i % L.perRow, row = Math.floor(i / L.perRow);
    f.x = origin.x + col * (PW + L.pageSpacing);
    f.y = origin.y + row * (PH + L.rowSpacing);
    created.push(f);
  });
  if (created.length) {
    figma.currentPage.selection = created;
    figma.viewport.scrollAndZoomIntoView(created);
  }
  if (FONT_FALLBACK_USED) figma.notify("Noto Sans KR을 찾지 못해 Inter로 생성했습니다. 한글 글리프가 깨지면 폰트를 설치한 뒤 다시 실행하세요.", { timeout: 6000 });
  if (LAYOUT_WARN.length) console.error("사진 자리 초과: " + LAYOUT_WARN.join(" / "));
  if (errors.length) {
    console.error(errors.join("\n"));
    figma.notify("오류 " + errors.length + "건 — 콘솔에서 페이지 번호를 확인하세요: " + errors.slice(0, 3).join(" / "), { error: true, timeout: 8000 });
  }
  figma.closePlugin(created.length + "개 프레임 생성 완료" + (errors.length ? " (오류 " + errors.length + "건)" : ""));
}

main().catch((e) => {
  figma.notify("생성 실패: " + (e && e.message ? e.message : String(e)), { error: true });
  figma.closePlugin("오류로 중단: " + (e && e.message ? e.message : String(e)));
});
