# OneByWants 홈페이지

Next.js 정적 내보내기를 사용한다. `npm ci`, `npm run lint`, `npm run build` 순서로 검증한다. 산출물은 `out/`이다. 기존 GitHub Pages 미리보기용 `NEXT_PUBLIC_BASE_PATH`를 유지한다.

## API 목록

빌드 시작 시 `https://api.onebywants.com/v1/services`에서 공개 목록을 한 번 읽는다. `active` 서비스의 이름, 설명, 버전과 공식 문서 주소를 홈의 독립된 API 영역, JSON-LD와 `/llms.txt`에 반영한다. Web Table Query가 활성 상태이면 맨 앞에 표시한다. 새 API도 기본 아이콘과 함께 자동으로 추가된다. Products 영역과 `/products/` 본문에는 소프트웨어 제품만 표시한다. 메뉴의 API와 홈의 All APIs는 별도 페이지 없이 `https://api.onebywants.com/`으로 이동한다. API 카드에서는 개별 문서를 열고, `/llms.txt`에서는 각 API의 HTML·Markdown·OpenAPI를 안내한다. 홈페이지 사이트맵은 홈페이지의 여섯 페이지를 가리킨다. 개별 API 소개 페이지는 API 호스트의 사이트맵이 관리한다.

목록을 가져올 수 없거나, ID가 중복되거나, 공개 메타데이터가 잘못되거나, 활성 서비스가 하나도 없으면 빌드를 중단한다. `PUBLIC_API_SNAPSHOT`은 빌드 프로세스 사이에서만 쓰는 임시 값이므로 운영 환경이나 .env에 등록하지 않는다. 홈페이지 방문 시 API를 호출하지 않는다.

## 로컬 통합 검증

1. API 저장소에서 로컬 D1을 준비하고 `pnpm dev`를 실행한다.
2. 홈페이지 저장소에서 `LOCAL_API_ORIGIN=http://127.0.0.1:8787 npm run build`를 실행한다. 포트는 해당 API 워크트리의 실제 포트로 교체한다. 문서 링크는 항상 공식 API 호스트를 가리킨다.
3. 같은 API 워크트리에서 `pnpm check:discovery --local <홈페이지-out-절대경로>`를 실행한다. 목록 변경 후 캐시 삭제 없이 2~3단계를 다시 실행해 링크와 메타데이터가 갱신되는지 확인한다.

## 운영 연결

2026-12-16에 확인한 Cloudflare Pages 프로젝트는 `website`, 운영 브랜치는 `develop`이다. 기존 Git 자동 배포를 유지한다. 운영 연결 승인 후 API 릴리스에서 이 브랜치 전용 Deploy Hook으로 목록 변경을 반영한다. 훅은 해당 브랜치의 최신 코드를 다시 빌드하므로 운영 대상 커밋을 먼저 확인한다. 훅 URL은 API 저장소의 production 환경 secret에서만 관리한다. 최초 연결과 실패 복구 절차는 API 저장소의 `docs/DEPLOYMENT.md`를 따른다.
