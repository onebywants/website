## 2026-08-31 14:38

### .gitignore

- Next.js와 TypeScript 개발 중 생성되는 의존성, 빌드 산출물, 환경 변수 및 로컬 설정 파일을 제외하도록 추가했습니다.

### README.md

- 초기 프로젝트 문서 작성을 위한 빈 README 파일을 추가했습니다.

## 2026-08-31 15:01

### package.json

- Next.js 16, React 19, TypeScript 및 ESLint 기반의 최소 프로젝트 의존성과 개발 스크립트를 추가했습니다.

### package-lock.json

- 프로젝트 의존성 설치 결과를 잠금 파일로 기록했습니다.

### tsconfig.json, next.config.ts, eslint.config.mjs, postcss.config.mjs

- App Router 기반 Next.js와 TypeScript, ESLint, PostCSS 기본 설정을 추가했습니다.

### src/app/layout.tsx, src/app/globals.css

- Plus Jakarta Sans와 기본 OneByWants 메타데이터를 설정했습니다.
- 공통 레이아웃 및 브랜드 색상, 간격, 콘텐츠 너비 CSS 변수를 추가했습니다.

### src/app/page.tsx, src/app/products/page.tsx, src/app/products/prishare/page.tsx, src/app/about/page.tsx, src/app/contact/page.tsx

- 홈, Products, PriShare, About, Contact App Router 페이지의 최소 placeholder를 추가했습니다.

### src/components/Header/Header.tsx, src/components/Footer/Footer.tsx

- 루트 레이아웃에서 사용하는 공통 Header와 Footer를 추가했습니다.

### .gitignore

- 기존 제외 규칙의 잘못된 접두사를 정리해 Next.js 생성 파일과 로컬 설정이 정상적으로 제외되도록 수정했습니다.

## 2026-08-31 15:20

### public/brand/onebywants-symbol.svg, public/brand/onebywants-wordmark.svg

- Brand Figma에서 추출한 공식 OneByWants 심볼과 워드마크 SVG 원본을 추가했습니다.

### src/components/Header/Header.tsx, src/components/Header/Header.module.css

- 공식 SVG 로고를 사용하도록 변경하고 홈 링크를 연결했습니다.
- Figma 기준의 데스크톱 높이, 콘텐츠 여백, 로고 크기 및 메뉴 타이포그래피·간격을 반영했습니다.

### src/components/Footer/Footer.tsx, src/components/Footer/Footer.module.css

- Navy 배경의 공통 Footer에 슬로건, 저작권 및 기존 경로 기반 메뉴를 추가했습니다.
- Figma 기준의 높이, 콘텐츠 정렬, 색상 및 텍스트 계층을 반영했습니다.

### src/app/globals.css, src/app/page.module.css

- 1296px 최대 콘텐츠 폭과 72px 데스크톱 좌우 여백을 공통 변수로 정의했습니다.
- 고정 viewport 높이 계산을 제거하고 flex 기반 페이지 셸로 짧은 페이지의 Footer 배치를 안정화했습니다.

## 2026-08-31 15:30

### next.config.ts

- GitHub Pages 배포를 위한 정적 export와 trailing slash 출력을 설정했습니다.
- GitHub Actions가 제공하는 저장소 base path를 빌드 시 적용하도록 구성해 로컬 기본 경로 동작을 유지했습니다.

### src/components/Header/Header.tsx

- GitHub Pages 하위 경로에서도 로고 SVG가 정상 로드되도록 public asset 경로에 base path를 반영했습니다.

### .github/workflows/deploy-pages.yml

- develop 브랜치 push와 수동 실행에서만 정적 사이트를 빌드해 GitHub Pages에 배포하는 워크플로를 추가했습니다.
- 공식 Pages artifact 업로드 및 배포 액션을 사용하고, 배포 환경의 base path를 Next.js 빌드에 전달하도록 구성했습니다.

## 2026-08-31 16:17

### src/app/globals.css

- 좁은 화면에서 콘텐츠 좌우 여백이 단계적으로 줄어들도록 공통 컨테이너 변수를 보완했습니다.
- 고정 최소 viewport 폭을 제거하고 main 영역이 부모 폭보다 커지지 않도록 조정했습니다.

### src/components/Header/Header.module.css

- 768px 이하에서 Header 높이와 로고·메뉴 간격을 축소하도록 반응형 규칙을 추가했습니다.
- 480px 이하에서도 Products, About, Contact 메뉴가 모두 표시되도록 로고와 메뉴 크기를 조정했습니다.

### src/components/Footer/Footer.module.css

- 768px 이하에서 Footer의 브랜드 정보와 메뉴를 세로로 쌓아 좁은 화면의 가로 넘침을 방지했습니다.
- 480px 이하에서 Footer 메뉴 간격을 축소했습니다.

## 2026-08-31 20:24

### src/app/page.tsx, src/app/page.module.css

- Home placeholder를 Hero, Products, How we build 섹션으로 교체하고 승인된 Figma의 데스크톱 구성과 공식 브랜드 에셋을 반영했습니다.
- PriShare 소개와 상세 페이지 링크를 Products 영역에만 추가하고, About 링크 및 GitHub Pages base path를 지원했습니다.
- 좁은 화면에서 섹션과 제품·원칙 항목이 자연스럽게 쌓이도록 반응형 레이아웃을 추가했습니다.

### src/components/Header/Header.module.css

- 320px 화면에서 로고와 메뉴가 가로로 넘치지 않도록 480px 이하 Header의 로고·메뉴 크기와 간격을 보완했습니다.

## 2026-08-31 20:44

### src/app/page.module.css

- 모바일에서 PriShare 카드가 데스크톱 flex basis를 그대로 사용해 과도하게 길어지던 문제를 수정했습니다.
- 세로 레이아웃에서는 카드가 콘텐츠 높이만 차지하도록 변경해 불필요한 하단 여백을 제거했습니다.

## 2026-08-31 21:06

### src/app/products/page.tsx, src/app/products/page.module.css

- Products placeholder를 Figma 기준의 소개 영역, 단일 PriShare 제품 행, 향후 제품 안내 영역으로 교체했습니다.
- PriShare 상세 경로 링크와 데스크톱·좁은 화면 반응형 레이아웃을 추가했습니다.

### src/app/about/page.tsx, src/app/about/page.module.css

- OneByWants의 방향성, 이름의 의미, 세 가지 가치 영역을 승인된 Figma 카피와 계층으로 구현했습니다.
- 가치 카드의 데스크톱 폭·간격과 모바일 단일 열 전환을 반영했습니다.

### src/app/contact/page.tsx, src/app/contact/page.module.css

- 이메일 우선 연락처 카드와 제품 지원 안내 영역을 구현했습니다.
- hello@onebywants.com mailto 링크 및 좁은 화면에서의 단일 열 배치를 추가했습니다.

## 2026-08-31 22:09

### public/brand/prishare-symbol.svg, public/brand/prishare-wordmark.svg

- 승인된 PriShare Figma 프레임에서 추출한 공식 심볼과 워드마크 SVG 원본을 추가했습니다.

### src/app/products/prishare/page.tsx, src/app/products/prishare/page.module.css

- PriShare placeholder를 제품 Hero, 기능 카드, 온디바이스 처리 안내 영역으로 교체했습니다.
- 원본 보존, 민감 정보 탐지·가림, 안전한 사본 생성 및 Coming soon 상태를 실제 제품 범위에 맞춰 안내했습니다.
- 데스크톱 Figma 레이아웃과 320px부터 768px까지의 반응형 단일 열 전환을 추가했습니다.

## 2026-09-11 10:04

### src/app/products/prishare/page.tsx, src/app/products/prishare/page.module.css

- 내용 없는 개인정보 섹션의 연한 사각형을 실제 PriShare 처리 흐름을 설명하는 비스크린샷 시각 요소로 교체했습니다.
- 기존 로고 자산과 Detect·Hide·Share 설명을 연결해 온디바이스 처리, 안전한 사본 생성, 원본 보존 메시지를 강화했습니다.

### src/app/products/page.tsx, src/app/products/page.module.css

- PriShare 목록에 공식 마크, In development 상태, Privacy·On-device·Android 메타데이터를 추가했습니다.
- 불필요한 Footer 앞 빈 공간을 제거하고 좁은 화면에서 제품 정보가 가로로 넘치지 않도록 배치를 조정했습니다.

### src/app/contact/page.tsx, src/app/contact/page.module.css

- 연락처와 제품 지원 안내의 세로 여백 및 최소 높이를 줄이고 Footer 앞의 인위적인 빈 공간을 제거했습니다.

### src/app/about/page.tsx, src/app/about/page.module.css

- 작은 일상 문제를 위한 집중형 소프트웨어라는 방향을 설명하는 간결한 WHAT WE BUILD 영역을 추가했습니다.

### src/app/page.tsx, src/app/page.module.css

- Home의 향후 제품 안내를 제품 카드와 구분되는 가벼운 보조 메시지로 변경했습니다.

### src/components/Footer/Footer.module.css

- 짧은 페이지에서 Footer 비중이 과도하지 않도록 데스크톱과 모바일 세로 여백을 축소했습니다.

## 2026-09-11 10:12

### src/app/contact/page.tsx

- Contact 이메일 주소와 mailto 링크를 `support@onebywants.com`으로 변경했습니다.

## 2026-09-11 16:44

### src/app/contact/page.tsx

- Contact 이메일 주소와 mailto 링크를 `onebywants@gmail.com`으로 변경했습니다.

## 2026-09-14 10:57

### src/app/favicon.ico

- 기존 `onebywants-symbol.svg`를 기반으로 16·32·48px PNG 이미지를 포함한 favicon을 추가했습니다.
- Next.js App Router의 파일 기반 메타데이터 규칙에 따라 사이트 favicon으로 자동 등록되도록 구성했습니다.

## 2026-09-16 15:09

### src/app/privacy/prishare/page.tsx

- PriShare 개인정보처리방침의 한국어·영어 전체 내용을 공개 정적 페이지로 추가했습니다.
- 사진의 기기 내 처리, Google AdMob, Google Play Billing, 보관·삭제 및 문의 정보를 양 언어로 동일하게 안내했습니다.
- Google 개인정보처리방침 링크와 기존 프로젝트에 정의된 `onebywants@gmail.com` 연락처를 연결했습니다.

### src/app/privacy/prishare/page.module.css

- 기존 사이트의 콘텐츠 폭, 색상, 타이포그래피 토큰을 사용해 문서 페이지 레이아웃을 구성했습니다.
- 한국어·영어 섹션 구분과 모바일 화면용 반응형 간격 및 글자 크기를 추가했습니다.

## 2026-10-08 16:01

### src/app/privacy/prishare/page.tsx

- 한국어·영어 방침에 Firebase Analytics·Crashlytics의 처리 정보와 ML Kit·Gemini Nano의 기기 내 처리 및 SDK 진단 데이터 설명을 추가했습니다.
- 광고 개인정보 선택, 분석·오류 보고 기본 꺼짐 및 개별 수집 제어, 기존 전송 데이터 삭제와 ML Kit 진단 처리의 제한 사항을 안내했습니다.
- 외부 서비스 목록, 사용자 요청에 따른 이미지 공유, Android 설정 백업·복원, 외부 서비스 정보 보관·삭제 및 Pro 광고 문구를 보완했습니다.
- 시행일을 2026년 10월 8일로 갱신하고 양 언어의 섹션 번호를 1~15로 정리했으며 Firebase·ML Kit 공식 안내 링크를 추가했습니다.

## 2026-10-10 00:15

### src/app/privacy/prishare/page.tsx

- 제공된 2026년 10월 10일자 한국어·영어 원문으로 개인정보처리방침 전체를 교체하고 시행일과 각 14개 항목을 반영했습니다.
- 외부 서비스 제공자·처리위탁, 국외 처리, 구체적 보관·삭제 기준, 이용자 권리, 개인정보 보호책임자 및 아동 관련 내용을 원문대로 반영했습니다.
- 서비스 및 보관기간 표를 행·열 제목이 있는 HTML 표로 구현하고 모든 참고 링크와 언어별 lang 속성을 적용했습니다.

### src/app/privacy/prishare/page.module.css

- 기존 색상과 간격을 사용한 정책 표 스타일을 추가했습니다.
- 좁은 화면에서 표 영역 내 가로 스크롤을 지원하고 키보드 포커스 표시를 추가했습니다.

## 2026-10-12 17:19

### src/app/privacy/prishare/page.tsx

- 한국어 개인정보 보호책임자 연락처에 전화번호 `070-8095-2624`를 추가했습니다.
- 전화번호를 누르면 통화 앱으로 연결되도록 `tel:` 링크를 적용했습니다.

## 2026-10-16 11:46

### src/components/Footer/Footer.tsx

- 공통 푸터에 회사명 원바이원츠, 사업자등록번호, 통신판매업신고, 이메일 및 대표자 정보를 추가했습니다.
- 이메일에 mailto 링크를 적용하고 기존 푸터 문구와 메뉴를 유지했습니다.

### src/components/Footer/Footer.module.css

- 사업자 정보의 글자 크기, 줄 간격, 링크 호버 및 긴 텍스트 줄바꿈을 설정했습니다.
- 정보 추가에 맞춰 데스크톱 푸터 여백과 영역 간 간격을 확보했습니다.

## 2026-12-14 15:56

### src/components/Footer/Footer.tsx

- 공통 푸터에 OneByWants API 디렉터리로 이동하는 API 링크를 추가했습니다.

## 2026-12-14 16:56

### src/components/Footer/Footer.tsx

- 공통 푸터의 API 링크를 공식 주소 https://api.onebywants.com/ 로 변경했습니다.

## 2026-12-16 12:17

### src/app/site.ts

- 공식 홈페이지의 공개 경로 6개를 모으고 페이지별 제목, 설명, 대표 URL과 Open Graph 정보를 생성하도록 했습니다.

### src/app/layout.tsx

- 공통 메타데이터의 기준 주소와 기본 설명을 설정했습니다.

### src/app/page.tsx

- 홈페이지에 Web Table Query 설명과 API 사용법 링크를 추가했습니다.
- 회사, 웹사이트, API와 문서 주소의 관계를 JSON-LD로 표시하고 홈페이지 검색 메타데이터를 적용했습니다.

### src/app/page.module.css

- PriShare와 Web Table Query에 공통 카드 스타일을 적용하고 화면 폭에 따라 배치를 조정했습니다.
- 상단의 고정 크기로 인한 태블릿 가로 넘침과 모바일 제품 영역 겹침을 해소했습니다.

### src/app/products/page.tsx

- 제품 목록에 Web Table Query 사용 사례와 HTML 안내, Markdown 예제 및 OpenAPI 명세 링크를 추가하고 목록 메타데이터를 적용했습니다.

### src/app/products/page.module.css

- 문서 링크와 태블릿 및 모바일 제품 목록 배치를 조정했습니다.

### src/components/TableIcon.tsx

- 두 제품 영역에서 함께 사용하는 Web Table Query 표 아이콘을 추가했습니다.

### src/app/products/prishare/page.tsx

- PriShare 제품 소개의 제목과 설명, 대표 URL 및 Open Graph 정보를 추가했습니다.

### src/app/privacy/prishare/page.tsx

- 기존 방침 본문과 제목, 설명을 유지하고 대표 URL과 Open Graph 정보를 추가했습니다.

### src/app/about/page.tsx

- 회사 소개 페이지에 고유한 검색 메타데이터를 추가했습니다.

### src/app/contact/page.tsx

- 문의 페이지에 고유한 검색 메타데이터를 추가했습니다.

### src/app/sitemap.ts

- 홈페이지의 공개 페이지 6개를 대표 URL 기준으로 정적 사이트맵에 포함했습니다.

### src/app/robots.ts

- 공개 경로의 크롤링 허용과 홈페이지 사이트맵 위치를 정적 robots.txt로 제공합니다.

### public/llms.txt

- AI 에이전트가 Web Table Query의 지원 범위와 사용 예제, API 명세 및 서비스 목록을 찾을 수 있도록 안내를 추가했습니다.

## 2026-12-16 17:10

### next.config.ts

- 정적 빌드 시작 시 공개 API 목록을 한 번 읽어 하위 빌드 프로세스와 공유하도록 했습니다. 다음 빌드에서 이전 조회 결과가 재사용되는 문제를 해결했습니다.

### src/app/site.ts

- 운영 또는 로컬 서비스 목록에서 중복 ID와 잘못된 형식을 검증하고 활성 API의 메타데이터와 공식 문서 주소를 구성했습니다.

### src/app/page.tsx

- 활성 API 전체의 소개 링크와 JSON-LD를 생성하고 Web Table Query가 공개된 경우 기존 대표 카드를 유지했습니다.

### src/app/page.module.css

- 추가 API 링크를 화면 폭에 맞춰 여러 줄로 배치했습니다.

### src/app/products/page.tsx

- 활성 API별 설명과 HTML·Markdown·OpenAPI 링크를 제공하고 기존 PriShare 항목을 유지했습니다.

### src/app/products/page.module.css

- API 아이콘과 긴 서비스명의 줄바꿈을 지원했습니다.

### public/llms.txt

- 단일 서비스만 안내하던 고정 파일을 정적 경로 생성 방식으로 전환했습니다.

### src/app/llms.txt/route.ts

- 기존 회사·제품 및 Web Table Query 안내를 유지하며 모든 활성 API의 설명과 문서 링크를 정적 텍스트로 생성했습니다.

### README.md

- 로컬 API 연동 빌드, 배포 전 정적 결과 검증 및 Pages 연동 절차를 기록했습니다.

## 2026-12-17 09:10

### src/components/Header/Header.tsx

- Products 다음에 공식 API 사이트로 연결되는 API 메뉴를 추가했습니다.

### src/components/Header/Header.module.css

- 화면이 좁을 때 로고와 네 메뉴가 겹치지 않도록 간격과 정렬을 조정했습니다.

### src/app/page.tsx

- Products 카드 아래의 API 영역에 활성 서비스별 카드와 전체 API 링크를 배치했습니다. 기존 Web Table Query를 첫 카드로 유지했습니다.

### src/app/page.module.css

- 기존 카드 스타일을 공유하고 화면 너비에 따라 API 목록을 두 열 또는 한 열로 구성했습니다. 모바일에서는 설명이 전체 폭을 활용하도록 했습니다.

### src/components/ApiIcon.tsx

- 웹 표 아이콘을 재사용하고 비용 정산·금액 조합·근무표 아이콘과 새로운 서비스용 기본 아이콘을 추가했습니다.

### src/app/products/page.tsx

- Products에서 API 목록과 문서 링크를 제거하고 페이지 제목과 설명을 소프트웨어 제품에 맞게 수정했습니다.

### src/app/products/page.module.css

- 제품 목록에서 사용하지 않는 API 아이콘과 문서 링크 스타일을 제거했습니다.

### src/app/llms.txt/route.ts

- Products 링크의 설명을 소프트웨어 제품으로 한정하고 별도 API 안내를 유지했습니다.

### README.md

- 홈의 API 서비스 자동 반영과 제품·API 이동 경로를 안내했습니다.
