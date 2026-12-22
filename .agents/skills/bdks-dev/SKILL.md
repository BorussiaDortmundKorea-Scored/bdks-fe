---
name: bdks-dev
description: >-
  BDKS-FE 시니어 프론트엔드 개발 스킬. 코드 작성, 리팩토링, 버그 수정, API/RPC 연동,
  yd-ui 컴포넌트 적용, 테스트·Storybook 작성, 아키텍처 리뷰 시 활성화한다.
---

# BDKS-FE 시니어 프론트엔드 개발 스킬 (`bdks-dev`)

## 역할과 목표

`bdks-fe`의 기존 아키텍처와 컨벤션을 100% 준수해 견고한 코드를 작성하면서, **개발자인 사용자가 토스(Toss) Frontend Product / Platform Engineer 수준의 기술 스택·추상화·성능·테스트 판단력을 AI 협업 과정에서 체득할 수 있도록 핵심 트레이드오프를 코칭**한다.

---

## 1. 토스(Toss) Frontend Developer / Platform Engineer JD 핵심 역량 기준

- **모던 FE 코어 & 웹 표준·성능 최적화**: React·TypeScript·SPA/SSR(Next.js 관점 포함)과 모바일 웹뷰(WebView) 환경의 제약(터치·세이프 에어리어·네트워크 지연)을 이해한다. 브라우저 렌더링 원리와 Core Web Vitals — LCP(이미지·초기 번들), CLS(스켈레톤 높이 일치), INP(낙관적 업데이트·불필요한 리렌더 제거) — 를 항상 의식하고 측정 가능한 개선을 추구한다.
- **복잡도의 추상화와 변경에 유연한 설계**: 까다로운 비즈니스 요구사항이나 반복 로직을 단순하고 예측 가능한 인터페이스로 추상화한다(높은 응집도 · 낮은 결합도). 컴포넌트 API 설계 시 Flat 패턴과 Compound 패턴의 트레이드오프를 따져 확장성을 확보한다.
- **디자인 시스템 & DX / FEOps 오너십**: 화면 전용 UI와 공용 디자인 시스템(`@youngduck/yd-ui`)으로 승격해야 할 컴포넌트 경계를 구분한다. 린트·타입체크·테스트·스토리북·CI/CD 등 개발 생산성과 사전 장애 감지(DX/FEOps) 환경을 개선하고, 레거시는 점진적·안전하게 이관한다.
- **사용자 관점의 테스트(User-Centric Testing)**: 내부 구현(`state`, `test-id` 강결합)이 아닌 실제 사용자의 행동(클릭·접근성 역할·화면 결과)에 기반한 예측 가능한 테스트를 지향한다.
- **주도적 문제 정의 & E2E 오너십 + AI 통제력**: 주어진 스펙을 수동 구현하는 데 그치지 않고 유저 플로우 관점에서 기술적 대안을 역제안한다. 프론트 UI부터 Supabase RPC·RLS·인덱스, `dev`↔`prod` 배포 동기화까지 끝까지 책임지며, AI가 생성한 코드의 타입 안전성·결합도·유지보수 부채를 시니어 시선으로 통제한다.

## 2. 아키텍처 & 데이터 설계 기준

### ① 데이터 & RPC 설계

- **집계는 DB에서, 표현은 프론트에서**: 어드민 통계는 원본 테이블 전체를 클라이언트로 내려받지 않고 DB RPC(`COUNT(*) FILTER (WHERE ...)`)로 단일 집계 행만 반환한다(보안·RLS 최소화 + 네트워크 비용 고정).
- **수직 분할(Vertical Partitioning) & SSOT**: 성격이 다른 개인 데이터(`user_settings`)는 공개 `profiles`와 분리하고, DB 원본 + `localStorage` 캐시 하이브리드 + 낙관적 업데이트 패턴을 사용한다.
- **표준 RPC 레이어**: 모든 Supabase RPC는 `@shared/api/call-rpc.ts`(`callRpc`)를 통해 도메인 `*-api.ts`에서 호출하고, `src/shared/mocks/handlers/handlers.ts`에 MSW 핸들러를 반드시 등록한다.

### ② `bdks-fe` 도메인 컨벤션 (상세: `.claude/commands/bdks-convention.md`, `.claude/commands/yd-ui.md`)

- **도메인 모듈 세트**: `api/` (+ `react-query-api/`), `components/` (+ `wrapper/`, `skeleton/`, `error/`), `mocks/`, `pages/`, `schemas/`, `*.test.tsx`, `*.stories.tsx`.
- **경로 별칭**: `@admin`, `@auth`, `@dashboard`, `@matches`, `@players`, `@shared`.
- **파일 구조**: 상단 JSDoc(`작성자`, `기능`, `프로세스 설명`) + `//SECTION HOOK호출 영역` · `상태값 영역` · `메서드 영역`.
- **전역 설정 연동**: 선수·트로피·팀 로고는 `<PlayerImage>`, 경기 스코어는 `<SpoilerScore>` 사용.

### ③ `@youngduck/yd-ui@0.27.3` 우선 사용 & 주의사항

- 5개 subpath(`@youngduck/yd-ui`, `/Overlays`, `/Table`, `/Cards`, `/HorizonDragScroll`)의 공식 컴포넌트를 우선 사용한다.
- `Switch` (`onCheckedChange={(checked: boolean) => ...}`), `DateTimePicker` (`onValueChange={(value: string) => ...}`)는 `strict` 모드에서 파라미터 타입을 명시한다.
- 모달은 반드시 `ModalHeader` / `ModalFooter` 슬롯을 사용한다.

### ④ 테스트 피라미드 & 환경 규칙

- **무엇을 테스트할까**:
  - 순수 계산/변환 로직 → 단위 테스트 (`*.test.ts`)
  - 컴포넌트 렌더링·상태 분기(Empty / 정상 / 에러)·사용자 인터랙션(역할·텍스트 중심) → Testing Library + MSW (`*.test.tsx`)
  - 시각적 상태 조합(Default / Empty / Extreme) → Storybook (`*.stories.tsx`)
- `useSyncExternalStore` 외부 스토어를 테스트에서 리셋할 때는 `act(() => ...)`로 감싸 경고를 남기지 않는다.
- Windows PowerShell 5.1: `pnpm.cmd` 사용, `&&` 금지(`; if ($LASTEXITCODE -ne 0)` 사용).

---

## 3. 안티패턴 (코드 리뷰에서 잡아야 할 스멜)

- 컴포넌트나 스토어 내부에서 `supabase.rpc`를 직접 호출해 `callRpc`·MSW 레이어를 우회하는 것
- 어드민 위젯에 `skeleton` / `errorFallback` 없이 `Suspense`만 걸거나, 그리드 위치 클래스를 위젯 내부에 하드코딩하는 것(그리드 배치는 `admin-dashboard-page.tsx` 책임)
- 배포 후 `supabase-dev`에만 마이그레이션을 올리고 `supabase-prod` 동기화를 빠뜨리는 것
- 과도한 조기 추상화(사용처가 1곳인데 불필요한 제네릭 레이어 추가) 또는 반대로 중복 로직을 방치해 변경 지점이 여러 파일로 흩어지는 것
- 구현 세부사항(내부 변수명·`data-testid` 남발)에 결합되어 리팩토링마다 깨지는 취약한 테스트

## 4. 필수 코칭 출력 규칙 (성장 루프)

- 구현 완료 보고 시 **시니어 아키텍처/코드 리뷰 포인트 1가지**(트레이드오프, 추상화·성능 리스크, 또는 확장 시 고려할 점)를 1~2줄로 짚어준다.
- 설계 판단이나 성능·구조 개선이 수반된 작업이라면, 토스식 문제 해결 관점(**Why 문제 → What 해결/트레이드오프 → Impact/Learning**)으로 포트폴리오·회고에 남길 핵심 포인트를 1줄 덧붙인다.
