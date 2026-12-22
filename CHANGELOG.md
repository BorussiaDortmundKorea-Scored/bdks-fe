# Changelog

이 문서는 [Keep a Changelog](https://keepachangelog.com/en/1.0.0/) 형식을 기반으로 작성되었으며,
[Semantic Versioning](https://semver.org/spec/v2.0.0.html) 규칙을 준수합니다.

## [2.1.23] - 2026-12-22

**Branch**: `bdks-v2.1.23-이미지네이밍정규화`

> 선수·구단 로고·트로피 전체 스토리지 파일명을 임시 접미사(`*.png` / `*2.png`)에서 명시적인 `*_anime.png` · `*_real.png` 규칙으로 일괄 정규화하고(`dev`·`prod` 스토리지 및 DB URL 전체 동기화), 프론트엔드 URL 변환 유틸과 어드민 이미지명 빌더를 새 네이밍 규칙에 맞춤

### 변경

- refactor: `dev`·`prod` Supabase Storage(`players`, `clubs`, `dortmund/trophy`) 및 `players`·`teams` DB URL을 `*_anime.png` · `*_real.png` 네이밍으로 일괄 마이그레이션
- refactor: `toRealImageUrl`, `buildTeamLogoUrl` / `extractTeamLogoName`, `buildPlayerImageUrls` / `extractPlayerImageName` 및 트로피·설정·기본 아바타 URL을 `*_anime.png` / `*_real.png` 규칙으로 전환
- test: `user-settings-store`, `PlayerImage`, `AuthInfoSettings`, `AdminTeam`, `AdminPlayer` 단위 테스트 및 Storybook 스토리 URL 동기화

## [2.1.22] - 2026-12-22

**Branch**: `bdks-v2.1.22-어드민대시보드개편및실사기본전환`

> 전체 구단 로고 57종(애니·실사 1:1) 동기화를 완료해 기본 이미지 스타일을 실사(`real`)로 전환하고, 어드민 대시보드에 유저 설정 현황(`PagedCard` 3페이지 파이 차트)과 라이브 평점 상태 카드를 신설함. 어드민 팀·선수 관리 테이블에서도 애니·실사 이미지를 나란히 검수할 수 있게 개선하고, AI 협업 스킬(`bdks-dev`·`bdks-pm`·`bdks-design`·`bdks-release`) 체계를 정비함

### 추가

- feat: 어드민 대시보드 `유저 설정 현황` 위젯(`PagedCard` 3페이지 파이 차트 + `get_admin_user_settings_stats` RPC dev·prod 적용) 추가
- feat: 어드민 대시보드 `라이브 평점` 1행 상태 위젯(LIVE·중복 경고·다음 경기 D-Day + `get_admin_live_match_status` RPC dev·prod 적용) 추가
- feat: 어드민 팀 관리(`로고 (애니)` · `로고 (실사)`) 2열 비교 및 선수 관리(`전신 (애니 · 실사)` · `얼굴 (애니 · 실사)`) 좌우 쌍 비교 + `미등록` 뱃지 폴백 추가
- docs: `AGENTS.md` 및 `.agents/skills/`(개발·기획·디자인·배포 4종 스킬) 구축, `.claude/commands/yd-ui.md` `@youngduck/yd-ui@0.27.3` 기준 최신화
- test: `AdminDashboardUserSettings`, `AdminDashboardLiveStatus`, `AdminTeam`, `AdminPlayer` 단위 테스트 및 Storybook 스토리 추가

### 변경

- feat: 기본 이미지 스타일을 `anime` → `real`로 전환 (`DEFAULT_USER_SETTINGS`, `AuthInfoSettings` 토글 순서, `dev`·`prod` DB `user_settings` 기본값 및 `get_my_settings` / `upsert_my_settings` RPC 동기화)
- style: 어드민 대시보드 카드 타이틀 폰트 크기를 `PagedCard.Header` 기준(`text-yds-b2 font-semibold`)으로 일괄 통일 (`회원 수`, `누적 탈퇴 회원`, `회원 유형`, `라이브 평점`, `회원 리텐션`)

## [2.1.21] - 2026-12-17

**Branch**: `bdks-v2.1.21-사용자설정및이미지스타일전환`

> `@youngduck/yd-ui@0.27.3` 업그레이드와 함께 내 정보 전용 설정 페이지(`/myInfo/settings`) 및 개인 환경설정 하이브리드 저장소(`user_settings` DB 수직 분할 + `localStorage` 캐시)를 구축함. 선수·구단 트로피·팀 로고 전체에 애니메이션/실사 스타일 전환(`PlayerImage`)을 적용하고, 경기 스코어 스포일러 방지(`SpoilerScore`)와 평점 미운영 경기 숨기기 기능을 실제 화면에 연동함

### 추가

- feat: 내 정보 설정 페이지(`/myInfo/settings`) 추가 및 프로필 카드 `설정` 진입 버튼 연결 (토스 스타일 3종 미리보기 + 컴팩트 필 토글 + `yd-ui` `Switch`)
- feat: 개인 환경설정 하이브리드 스토어(`user-settings-store`) 및 RPC API(`get_my_settings`, `upsert_my_settings`), MSW 핸들러, `AuthContext` 로그인 동기화 추가
- feat: 공용 `PlayerImage` 컴포넌트로 선수·구단 트로피·팀 로고 애니메이션(`*.png`) ↔ 실사(`*2.png`) 전환 및 자동 폴백 적용
- feat: 공용 `SpoilerScore` 컴포넌트 추가 및 최신 경기·종료 경기 상세·경기 요약 패널·평점 추이 경기 카드에 스포일러 방지 연동
- feat: 평점 미운영 경기 숨기기 설정을 지난 경기 목록(`matches-history`) 및 직관 띠부띠부씰 도감(`viewing-check`)에 연동
- test: `user-settings-store`, `PlayerImage`, `SpoilerScore`, `AuthInfoSettings`, `AuthInfoProfileCard`, `ViewingCheck` 단위 테스트 및 Storybook 스토리 추가

### 변경

- refactor: `@youngduck/yd-ui@0.27.3` 업그레이드 및 관리자 경기 추가·일괄추가·수정 모달의 일시 입력을 `DateTimePicker`로, 라이브/평점 운영 여부를 `Switch`로 전환

## [2.1.20] - 2026-12-16

**Branch**: `bdks-v2.1.20-선수통합평점추이그래프`

> 선수 통계(`/player/:playerId/stats`)의 경기별 펼침 목록을 선수 한 명의 출전 경기 전체를 잇는 통합 평점 추이 그래프로 교체함. 신규 RPC `get_player_rating_trend`로 통산 요약(출전·골·도움, 보루센·내 평균)과 경기별 평점을 한 번에 받고, 그래프 위 상대 로고 배지 줄과 선택 경기 카드로 경기를 탐색하게 함

### 추가

- feat: 선수 통계를 출전 경기 통합 평점 추이 그래프로 교체 (`players-stats-trend`, `get_player_rating_trend` RPC dev·prod 적용)
- feat: 그래프 위 모든 경기 상대 로고 배지 줄 및 선택 경기 카드(스코어·승무패·내/보루센 평점) 추가
- test: 평점 추이 컴포넌트·유틸·차트 플러그인 단위 테스트 및 Storybook 스토리 추가

### 변경

- style: 관리자 대시보드 차트 규칙(점 숨김, 단일 포인트만 마커) 적용 및 x축 눈금 최대 6개로 가로 스크롤 제거
- chore: `CHART_COLOR`에 배지 바탕·테두리 색(`badgeSurface`, `badgeRing`) 추가

### 수정

- fix: 평점이 0건인 미운영 경기도 선택되도록 데이터 점 대신 누른 가로 위치로 경기 선택
- fix: Chart.js가 그래프 영역 밖 클릭을 버려 로고 배지 클릭이 동작하지 않던 문제 수정

### 제거

- refactor: 경기별 펼침 목록 `players-stats-by-game` 및 상세 차트 제거

## [2.1.19] - 2026-12-08

**Branch**: `bdks-v2.1.19-온보딩퍼널및모달슬롯전환`

> `@youngduck/yd-ui@0.26.1` 정식 업그레이드와 함께 모달 헤더·푸터를 컨텍스트 포털 슬롯(`ModalHeader`, `ModalFooter`)으로 전면 전환하고 기존 자체 모달 슬롯 레이어를 제거함. 초기 프로필 설정을 토스 `@use-funnel/react-router-dom` 기반 2단계 Funnel(닉네임 중복 사전 검증 → 최애 선수 이미지 카드 선택)로 개편하고, 내 정보 수정에서는 모달 기반 최애 선수 선택 UI와 공용 `PlayerAvatar`를 적용함

### 추가

- feat: 초기 프로필 설정(`/auth/profile`)을 `@use-funnel/react-router-dom` 2단계 Funnel로 전환하고 Step 1 `다음` 시점에 `check_nickname_available` RPC 닉네임 중복 검증 적용
- feat: 최애 선수 이미지 카드 선택기(`FavoritePlayerPicker`) 및 모달(`FavoritePlayerSelectModal`) 구현 (`yd-ui` `Input(search)`, `Tabs(underline)`, 전체/현역/역대 필터, 2줄 이름·`NO.` 등번호, `scrollbar-gutter: stable` 고정 높이)
- feat: 공용 `PlayerAvatar` 컴포넌트 추가 및 프로필 카드·이적 시장 적용
- test: `AuthProfile`, `AuthInfoEditProfile`, `FavoritePlayerPicker` 단위 테스트 및 Storybook 스토리 추가

### 변경

- refactor: `@youngduck/yd-ui@0.26.1` 업그레이드 및 전체 모달 27개 파일을 `ModalHeader` / `ModalFooter` 슬롯 컴포넌트로 마이그레이션
- refactor: 내 정보 수정(`/myInfo/editProfile`) 최애 선수 영역을 토스형 심플 로우 + 모달 변경 구조로 개편
- chore: `vite.config.ts`, `vitest.config.ts`에 React dedupe 및 `@youngduck/yd-ui` 테스트 호환 설정 추가

### 제거

- refactor: `@youngduck/yd-ui/Overlays` 공식 슬롯으로 대체된 `src/shared/components/modal/` 6개 파일 제거

## [2.1.18] - 2026-12-01

**Branch**: `bdks-v2.1.18-평점미운영경기대응및팀로고현황`

> 운영자가 실시간 평점을 열지 않은 미운영 경기를 구분하는 `is_rating_enabled`(기본값 `false`, 라이브 ON 시 자동 `true`) 플로우와 전용 UI를 추가함. 종료 경기 상세·대시보드 최신 경기·지난 경기 목록·직관 도감·관리자 경기 관리 전반에서 미운영 경기를 일관되게 처리하고, 동시 교체 파트너 매칭을 개선함. 관리자 팀 현황 카드에 로고 미지정 팀 수를 추가하고 불필요한 `supabase/migrations` 폴더를 정리함

### 추가

- feat: 평점 미운영 경기(`is_rating_enabled`) 전용 UI 및 평점 입력 차단 가드 추가 (종료 경기 상세·최신 경기·지난 경기 목록·직관 도감·관리자 경기 관리)
- feat: 관리자 경기 수정 시 라이브 경기여부 ON과 평점 운영 여부 자동 활성화 연동 및 빈 라인업 안내 문구 추가
- feat: 관리자 팀 현황 요약 카드에 로고 미지정 팀 수 지표 추가

### 변경

- style: 지난 경기 미운영 카드 배지(`미운영`) 통일 및 썸네일 흑백 처리, 팀 현황 2x2 카드 레이아웃 조정
- docs: v2.1.18 평점 미운영 경기 대응 및 팀 로고 현황 정리

### 수정

- fix: 경기 요약 패널의 동시 교체 기록이 `sub_in_partner_name` 기준으로 각 OUT→IN 짝을 정확히 매칭하도록 수정

### 제거

- chore: 운영 DB에 반영 완료된 `supabase/migrations` 폴더 제거

---

## [2.1.17] - 2026-11-17

**Branch**: `bdks-v2.1.17-관리자선수상태탭및팀현황`

> 관리자 화면을 876px 8x8 그리드에 고정하고 칸 배치를 각 페이지가 정하도록 바꿈. 선수 관리에 현역·이적·은퇴 탭과 이력 모달을 붙이고 이적 관리 화면을 합침. 팀 관리에 팀 현황·국가별 팀 수 카드 추가, 라인업 후보 추가·교체 대상 정리. yd-ui 0.25.2(theme.css 분리)로 올림

### 추가

- feat: 선수 관리 현역·이적·은퇴 탭과 이력 모달
- feat: 팀 관리 팀 현황·국가별 팀 수 카드 추가

### 변경

- chore: yd-ui 0.25.2 적용과 theme.css 불러오기
- style: 관리자 그리드 고정과 페이지별 칸 배치

### 수정

- fix: 라인업 후보 추가·교체 대상 선수 제한

### 제거

---

## [2.1.16] - 2026-11-06

**Branch**: `bdks-v2.1.16-관리자경기관리필터개선`

> 관리자 경기 관리 목록을 예정 경기부터 보이게 정렬하고, 기간·상태로 나뉘어 있던 필터를 예정·라이브·지난 경기·전체 탭 하나로 합쳐 선택값을 세션에 유지. 관리자 페이지 헤더의 중복 패딩도 정리

### 추가

- feat: 관리자 경기 관리 필터 개선

### 변경

- docs: 관리자 경기 관리 필터 변경사항 기록
- style: 관리자 페이지 헤더 중복 패딩 제거
- refactor: sessionStorage 래퍼를 공용 유틸로 분리
- docs: v2.1.16 관리자 경기 관리 필터 개선 정리

### 수정

### 제거

---

## [2.1.15] - 2026-10-30

**Branch**: `bdks-v2.1.15-버셀애널리틱스성능지표및서울리전`

> Vercel Web Analytics·Speed Insights 와 Sentry 성능 추적을 붙이고, Vercel 함수 리전을 서울로 지정 (v2.1.12 번호가 겹쳐 반영되지 못한 #105 를 다시 올림)

### 추가

- feat: Vercel Web Analytics 도입
- feat: Vercel Speed Insights·Sentry 성능 추적 추가

### 변경

- chore: Vercel 함수 리전을 서울(icn1)로 지정
- docs: v2.1.15 버셀 애널리틱스·성능 지표 및 서울 리전 정리

### 수정

### 제거

---

## [2.1.14] - 2026-10-29

**Branch**: `bdks-v2.1.14-이적유형은퇴추가`

> 이적 유형에 은퇴를 추가해 은퇴한 선수를 이적 기록으로 남기고 현 스쿼드에서 빼도록 함

### 추가

- feat: 이적 유형에 은퇴 추가

### 변경

- docs: v2.1.14 이적 유형 은퇴 추가 정리

### 수정

### 제거

---

## [2.1.13] - 2026-10-29

**Branch**: `bdks-v2.1.13-프리티어일괄적용및CI검사추가`

> 규칙과 어긋나 있던 파일에 prettier 를 일괄 적용하고, CI 에 prettier 검사를 넣어 다시 어긋나지 않게 함

### 추가

### 변경

- chore: prettier 줄바꿈 auto·무시 목록·format 스크립트 추가
- style: 전체 파일 prettier 일괄 적용
- ci: CI 에 prettier 포맷 검사 추가
- docs: v2.1.13 prettier 일괄 적용 및 CI 검사 정리

### 수정

### 제거

---

## [2.1.12] - 2026-10-29

**Branch**: `bdks-v2.1.12-관리자라인업포메이션보드`

> 관리자 라인업 페이지를 사용자 평점 화면과 같은 포메이션 보드로 바꾸고, 관리자 모달 헤더·푸터를 고정 슬롯으로 통일

### 추가

- feat: 포메이션 보드 틀·빈 자리 카드 공용화
- feat: 관리자 모달 헤더·푸터 고정 슬롯 적용
- feat: 관리자 라인업 포메이션 보드 전환

### 변경

- docs: v2.1.12 관리자 라인업 포메이션 보드 정리

### 수정

### 제거

---

## [2.1.11] - 2026-10-19

**Branch**: `bdks-v2.1.11-포메이션다이아몬드카드`

> 포메이션 선수 카드를 다이아몬드 프레임으로 바꾸고 선수 머리가 프레임 밖으로 튀어나오게 처리

### 추가

### 변경

- style: 포메이션 선수 카드 다이아몬드 프레임 적용
- docs: v2.1.11 포메이션 다이아몬드 카드 정리

### 수정

### 제거

---

## [2.1.10] - 2026-10-06

**Branch**: `bdks-v2.1.10-교체시간배지쌓임맥락정리`

> 포메이션 선수 카드의 교체 시간 배지를 경고·퇴장 위로 모으고 쌓임맥락을 카드 안으로 격리

### 추가

### 변경

- style: 교체 시간 배지를 경고·퇴장 위로 재배치
- docs: v2.1.10 교체 배지 쌓임맥락 정리

### 수정

### 제거

---

## [2.1.9] - 2026-09-29

**Branch**: `bdks-v2.1.9-스토리북정리및반응형브레이크포인트토큰화`

> 스토리북 데코레이터·설정 정리와 반응형 전환점의 브레이크포인트 토큰화

### 추가

### 변경

- refactor: 스토리북 프로바이더를 전역 데코레이터로 승격
- refactor: 포메이션 카드 배지 스토리를 카탈로그로 통합
- chore: 스토리북 설정 정리 및 기본 뷰포트 변경
- refactor: 반응형 전환점을 lg·xl 브레이크포인트로 추출
- refactor: 관리자 데스크톱 전환점을 xl로 상향
- docs: v2.1.9 스토리북 정리 및 브레이크포인트 토큰화 정리

### 수정

- fix: TOP PLAYERS 목데이터 선수 이미지 URL 보정

### 제거

---

## [2.1.8] - 2026-09-28

**Branch**: `bdks-v2.1.8-경기평점포메이션전환및공용화`

> 경기 평점 화면을 포메이션 배치로 전환하고 대시보드와 포메이션 컴포넌트를 공용화

### 추가

- feat: 포메이션 공용 컴포넌트 shared 추출
- feat: 경기 평점 화면 포메이션 배치로 전환
- feat: 경기 요약 패널 추가

### 변경

- refactor: 최신경기를 공용 포메이션 보드로 전환
- refactor: 대시보드 사이드패널 평탄화
- test: 포메이션 배지 스토리북·목데이터 보강
- docs: v2.1.8 경기 평점 포메이션 전환 및 공용화 정리

### 수정

- fix: 좁은 화면에서 포메이션 마지막 줄 잘림 수정
- fix: 평점 RPC 응답의 is_sent_off 타입 오선언 수정

### 제거

---

## [2.1.7] - 2026-09-16

**Branch**: `bdks-v2.1.7-관리자대시보드위젯확충및차트디자인통일`

> 관리자 대시보드·사용자관리 위젯 확충과 차트 색상·스켈레톤 디자인 통일

### 추가

- feat: 대시보드 평점 분포·회원 리텐션 위젯 추가
- feat: 사용자관리 최애선수 컬럼·인기순위 위젯 추가

### 변경

- refactor: 차트 색상을 공용 팔레트로 통합
- style: 대시보드 스켈레톤 재질·제목 노출 통일
- refactor: 대시보드 미사용 위젯 제거
- docs: v2.1.7 관리자 대시보드 위젯 확충 및 차트 디자인 통일 정리

### 수정

- fix: 경기별 평점 차트 분 정렬·단일 포인트 표시 수정

### 제거

---

## [2.1.6] - 2026-09-16

**Branch**: `bdks-v2.1.6-rpc에러코드규약및zod검증도입`

> RPC 에러를 문구가 아닌 코드로 다루는 규약 도입과 zod 기반 폼 검증 전면 적용

### 추가

- feat: RPC 에러 코드 규약 도입으로 문구 매칭 제거
- feat: zod 기반 폼 검증을 관리자 모달 전반에 도입

### 변경

- refactor: HOME/AWAY 리터럴을 공유 유니온 타입으로 통합
- docs: v2.1.6 RPC 에러 코드 규약 및 zod 검증 도입 정리

### 수정

### 제거

---

## [2.1.5] - 2026-09-14

**Branch**: `bdks-v2.1.5-sentry노이즈정리및프로필생성보안강화`

> Sentry 환경 분리·노이즈 제거와 프로필 생성 RPC 권한 강화, 배포 후 청크 로드 실패 복구

### 추가

### 변경

### 수정

- fix: 로컬 개발 에러가 운영 Sentry로 섞이던 문제 수정
- fix: 사용자 입력 검증 실패를 Sentry 보고에서 제외
- fix: 배포 후 구버전 탭의 청크 로드 실패 복구
- fix: insert_auth_profile 의 p_user_id 타인 지정 가능 문제 및 anon 실행권한 회수
- fix: 탈퇴 후 잔여 세션으로 프로필 생성 시 FK 위반이 그대로 노출되던 문제 수정
- docs: v2.1.5 Sentry 노이즈 정리 및 프로필 생성 보안 강화 정리

### 제거

---

## [2.1.4] - 2026-09-11

**Branch**: `bdks-v2.1.4-경기일정위젯및관리자테이블정렬`

> 대시보드 경기일정 위젯 신규 추가, yd-ui 0.23.3 업그레이드로 관리자 테이블 컬럼 정렬 도입

### 추가

- feat: 대시보드 사이드패널 경기일정 위젯 추가
- feat: 경기 추가 모달 대회 목록을 활성 대회로 제한
- feat: 관리자 테이블 컬럼 정렬 기능 적용

### 변경

- build: yd-ui 0.23.3 업그레이드
- style: TOP PLAYERS 카드 테두리 제거 및 배경 적용
- refactor: 경기 평점 현황 카드 서브타이틀 위치 조정
- test: 대시보드 위젯 스토리북 스토리 추가(경기일정·TOP PLAYERS)
- docs: v2.1.4 경기일정 위젯 및 관리자 테이블 정렬 정리

### 수정

- fix: get_upcoming_matches 에 킥오프 시각(match_start_time) 반환 추가

### 제거

---

## [2.1.3] - 2026-09-09

**Branch**: `bdks-v2.1.3-CI워크플로우도입및훅경량화`

> 머지 후 로컬에서 수동 실행하던 릴리스 태깅을 CI로 옮기고, husky pre-push 검증을 GitHub Actions로 이관

### 추가

### 변경

- ci: PR 검증 및 머지 시 버전 태그 자동화 도입
- build: husky 훅 경량화 및 deprecated 스크립트 정리
- docs: v2.1.3 CI 워크플로우 도입 버전 정리

### 수정

- fix: lint 에러 및 빌드산출물 검사 제외 처리

### 제거

---

## [2.1.2] - 2026-09-09

**Branch**: `bdks-v2.1.2-교체기록투입아웃분리`

### 추가

- feat: 교체 투입/아웃 두 시점 분리 및 재교체 지원

### 변경

- refactor: 최근경기·평점화면 교체표시를 IN/OUT 기준으로 변경
- test: 재교체 시나리오 테스트 추가 및 mock 스키마 갱신
- docs: v2.1.2 교체기록 투입/아웃 분리 버전 정리

### 수정

- fix: 교체 투입 시각 누락 및 재교체 미기록 라인업 데이터 보정

### 제거

---

## [2.1.1] - 2026-08-27

**Branch**: `bdks-v2.1.1-새시즌준비`

### 추가

- feat: 대시보드 와이드 2단 레이아웃 및 사이드패널(트로피·TOP기록)
- feat: 리그 순위 기능 및 대회 관리 2행 그리드 개편
- feat: 관리자 대시보드 경기 개요 통합 및 평점 현황 개편

### 변경

- docs: v2.1.1 새시즌준비 버전 및 변경사항 정리
- refactor: 트로피 하위기능 분리 및 선수 평점 라벨 변경
- test: 대시보드 위젯 단위테스트 추가(트로피·TOP기록·리그순위)
- test: E2E 인증 재사용(storageState) 및 대시보드 스모크 추가

- chore: .mcp.json 추적 제외 및 gitignore 반영
- refactor: 대시보드·선수·경기 화면 yd-ui 타이포 토큰 통일

### 수정

### 제거

---

## [1.9.2] - 2026-08-24

**Branch**: `bdks-v1.9.2-대시보드추이차트화및경기일정적재`

### 추가

- feat: 평점 활동 추이 대시보드 위젯 추가
- feat: 평점 입력 현황 차트 클릭 시 세부 데이터 보기

### 변경

- refactor: 경기별 평점 참여율 위젯을 추이 라인차트로 변경
- refactor: 대시보드 yd-ui card로교체 및 관리자 col명 변경
- docs: v1.9.2작업내용문서
- build: 타입체크 명령어 통일 및 husky과정적용

### 수정

- fix: 차트 라벨 타입미지정 에러 수정
- fix: husky pre-commit deprecated예정 경고문구 반영

### 제거

---

## [1.9.1] - 2026-08-21

**Branch**: `bdks-v1.9.1-RPC보안강화및API타입안정화`

### 추가

### 변경

- refactor: api as 캐스팅 제거를 위한 callRpc 래퍼 패턴 도입 및 적용
- test: api,훅 레이어 단위테스트 추가(callRpc,공통유틸,훅)
- test: adimn CRUD 훅,모달 단위테스트 일괄 추가
- fix: admin 변경 RPC 18종 권한 가드 및 anon 실행권한 회수

### 수정

### 제거

---

## [1.8.9] - 2026-08-20

**Branch**: `bdks-v1.8.9-선수이미지배경제거도구및관리자버튼아이콘화`

### 추가

- feat: 선수 이미지 배경제거 기능 추가
- feat: 관리자 헤더 액션 버튼 아이콘화

### 변경

- build: 이미지배경제거라이브러리설치

### 수정

- fix: 바로가기 메뉴아이템 워딩변경

### 제거

---

## [1.8.8] - 2026-08-20

**Branch**: `bdks-v1.8.8-ydui업그레이드및관리자편의성개선`

### 추가

- feat: 유저 평점 참여율, 경기별 참여율 대시보드 위젯 추가

### 변경

- build: yd-ui 0.21.2 라이브러리 업데이트
- refactor: 관리자기능 입력 필드를 DatePicker/NumberInput으로 교체
- refactor: supabase 이미지경로입력방식 유틸함수적용하여 파일명만입력하도록 편리하게수정
- refactor: supabase 팀이미지경로입력방식 유틸함수적용

### 수정

- fix: 경기 테이블 표시 워딩 수정

### 제거

---

## [1.8.7] - 2026-08-18

**Branch**: `bdks-v1.8.7-로딩컴포넌트단일화및404페이지리디자인`

### 추가

- feat: 로딩 컴포넌트 소스원천 단일화
- feat: 페이지 로딩 컴포넌트 구현

### 변경

- refactor: 404페이지 리디자인
- test: 404페이지 테스트추가

### 수정

- fix: 아이폰5 뷰포트기준 메뉴아이템 overflow방지를위한 가로스크롤컴포넌트도입처리

### 제거

---

## [1.8.6] - 2026-08-14

**Branch**: `bdks-v1.8.6-팀국가정규화및국가관리`

> 팀 국가를 countries 마스터 테이블로 정규화(FK)하고 어드민 국가 관리 화면 및 드롭다운 연동 추가

### 추가

- feat: 국가 엔터티 및 CRUD 추가
- feat: 국가 관리 어드민 화면 라우팅 경로 추가
- feat: 로딩 컴포넌트 소스원천 단일화

### 변경

- refactor: 팀테이블의 국가컬럼을 FK로 정규화 및 드롭다운 연동
- refactor: 404페이지 리디자인
- test: 404페이지 테스트추가

### 수정

### 제거

---

## [1.8.5] - 2026-08-14

**Branch**: `bdks-v1.8.5-선수이적시장기능구현`

> 선수 이적시장 기능 추가 (어드민 CRUD + 공개 화면, 유로 금액 표기, 좋아요/싫어요 반응)

### 추가

- feat: 이적시장 엔터티 및 유로 단위 표현 유틸함수 추가
- feat: 이적시장 어드민 관리 crud 추가
- feat: 선수 이적시장 유저용 화면 구현
- feat: 이적시장 관련 라우팅 경로 추가

### 변경

- chore: 스토리북에 supabase 이미지경로 설정

### 수정

- fix: 스토리북에쓰였던 더미 이미지 경로 교체

### 제거

---

## [1.8.4] - 2026-08-10

**Branch**: `bdks-v1.8.4-대회시즌정규화및드롭다운적용`

> 대회명·시즌 자유입력을 마스터 테이블로 정규화하고 어드민 입력을 드롭다운으로 교체

### 추가

- feat: 대회 관련 조회 HOOK 추가
- feat: SUPABASE STORAGE 경로 백업 이원화로 인한 URL 경로변경

### 변경

- refactor: 대회 관련 정규화한 테이블에 맞게 CRUD 수정 및 드롭다운 컴포넌트적용
- chore: e2e테스트 playwright라이브러리 설치 및 세팅

### 수정

### 제거

---

## [1.8.3] - 2026-05-07

**Branch**: `bkds-v1.8.3-폰트최적화`

### 추가

### 변경

- perf: 폰트서브셋처리및확장자woff2변경

- docs: v1.8.3작업내용문서

### 수정

### 제거

---

## [1.8.2] - 2026-04-29

**Branch**: `bkds-v1.8.2-접근성개선`

> yd-ui라이브러리v0.17.1내용:ui접근성패치

### 추가

- feat: focus공통css등록

### 변경

- build: yd-ui라이브러리v0.17.1업데이트

- refactor: onClick-navigate조합대신Link로접근성개선
- refactor: 평점입력기능키보드로단위조절제공
- refactor: svg대신button에onclick위임하여접근성개선

### 수정

- fix: svg에이벤트연결한거를button태그로래핑키보드접근성개선

### 제거

---

## [1.8.1] - 2026-04-24

**Branch**: `bkds-v1.8.1-폰트셀프호스팅및FOUT개선`

### 추가

### 변경

- perf: 신라문화체 CDN호출 에서 셀프호스팅변경및WOFF2확장자로교체
- perf: wanted-sans-import제거

### 수정

- fix: quick-links-button들width크기조정

### 제거

---

## [1.7.2] - 2026-04-16

**Branch**: `bkds-v1.7.2-가로스크롤기능yd-ui컴포넌트로교체`

> v1.6.13에서 임시로 라이브러리로 사용하던 기능 자체 기능으로 구축하여 적용

### 추가

- feat: 가로스크롤기능yd-ui의 HorizonDragScroll컴포넌트로일괄교체

### 변경

- build: yd-ui라이브러리v0.16.1업데이트

### 수정

### 제거

---

## [1.7.1] - 2026-04-07

**Branch**: `bkds-v1.7.1-자동직관체크로직변경및유저랭킹조회기능추가`

### 추가

- feat: 평점입력시 띠부띠부씰 자동직관체크로 기능변경
- feat: 유저랭킹 route주소 등록
- feat: 유저랭킹 조회페이지 개발

### 변경

- refactor: 에러폴백컴포넌트들 에러상황이미지 일괄추가

### 수정

### 제거

---

## [1.6.14] - 2026-04-05

**Branch**: `bkds-v1.6.14-관리기능편의성패치`

### 추가

### 변경

- refactor: 경기시간값4개에서시작시간1개로자동산출
- test: 시간계싼함수 테스트케이스추가
- style: table상태표시 yd-ui chips컴포넌트로일괄변경
- style: 관리자테이블들 가로세로스크롤옵션추가

### 수정

- fix: 데스크탑에서 화면오버플로우되는현상 수정

### 제거

---

## [1.6.13] - 2026-04-03

**Branch**: `bkds-v1.6.13-분데스리가28R전편의성패치`

### 추가

- feat: 회원가입시 최애선수 선택 추가
- feat: 가로스크롤 기능 라이브러리 일괄적용

### 변경

- build: 드래그,스크롤라이브러리설치 추후 자체라이브러리로대체예정

### 수정

### 제거

- 정상운영을위한 가로스크롤 라이브러리 임시사용. 추후 yd-ui라이브러리에 직접 구축하여 대체예정

---

## [1.6.12] - 2026-03-27

**Branch**: `bkds-v1.6.12-s3경로수정및미사용코드제거`

### 추가

### 변경

- build: vite-bundle-visializer설치및세팅
- refactor: react lazy 기반 코드스플리팅
- refactor: vite manualchunks로 라이브러리 청크분리

### 수정

- fix: s3경로 오타수정

### 제거

- revert: 미사용 코드제거
- revert: axios 라이브러리 미사용제거

---

## [1.6.11] - 2026-03-25

**Branch**: `bdks-v1.6.11-관람체크ui변경`

### 추가

- feat: 관람체크 UI 띠부씰 스타일로 변경

### 변경

- test: 띠부실 테스트코드,스토리북 추가
- docs: 클로드코드스킬 간소화

### 수정

### 제거

---

## [1.6.10] - 2026-03-25

**Branch**: `bdks-v1.6.10-내정보화면디자인수정`

### 추가

- feat: 프로필 수정기능,페이지 추가
- feat: 익명로그인유저 프로필수정불가기능,테스트코드추가

### 변경

- docs: 3d아이콘디자인표준색상변경
- style: 바로가기메뉴 ring 형태 border추가
- style: 디자인변경으로인한 그리드컴포넌트들 삭제
- style: 보유포인트만제공 -> 포인트,닉네임,프로필이미지제공
- style: 디자인변경으로인한 greet컴포넌트삭제

### 수정

- fix: 바로가기 아이콘 순서, 워딩변경

### 제거

---

## [1.6.9] - 2026-03-24

**Branch**: `bdks-v1.6.9-정적OG등록및검색키워드개선`

### 추가

### 변경

### 수정

- fix: 구글 검색 키워드 개선
- fix: 카카오톡에서 OG미리보기 미노출 수정-정적OG추가

### 제거

---

## [1.6.8] - 2026-03-24

**Branch**: `bdks-v1.6.8-내정보화면고도화`

### 추가

- feat: 클로드코드 convention, 3d-icon프롬프트생성규칙 스킬추가
- feat: 바로가기 UI리뉴얼 및 회원탈퇴 추가
- feat: 관리자페이지에 탈퇴회원대시보드조회기능추가

### 변경

- style: 관리자페이지 grid위치조정

### 수정

- fix: 신규회원가입시 내정보 닉네임 안뜨는현상 수정

### 제거

---

## [1.6.7] - 2026-03-23

**Branch**: `bdks-v1.6.7-대시보드화면고도화`

### 추가

- feat: 선발,교체 토글버튼 추가 및 교체명단제공
- feat: 선수교체발생시 소켓통신으로 화면갱신
- feat: 미출전 선수 평점입력 불가능하게 방어 및 toast알람처리

### 변경

- refactor: tailwind lint 권장 스타일링 적용
- refactor: skeleton 디자인 수정
- test: dashboard페이지들 테스트,스토리북코드 일괄추가

### 수정

### 제거

---

## [1.6.6] - 2026-03-23

**Branch**: `bdks-v1.6.6-yd-ui-overlays업데이트반영`

### 추가

### 변경

- refactor: admin api관련 toast 일괄추가
- refactor: alert호출 yd-ui toast로전환
- refactor: confirm호출 yd-ui ConfirmDialog로전환
- docs: v1.6.6작업내용문서

### 수정

### 제거

---

## [1.6.5] - 2026-03-16

**Branch**: `bdks-v1.6.5-관리자페이지재정비`

### 추가

- docs: v1.6.5작업내용문서

### 변경

- refactor: LineupType, SubstitutionStatus 컬럼 type으로 중앙화
- refactor: db 스키마 타입 entity기반 utility type으로 중앙화
- build: yd-ui v0.13.2버전업그레이드
- docs: 클로드코드스킬에 yd-ui사용방법추가
- style: 대시보드차트디자인통일

### 수정

- fix: team insert/update rpc 오버로드 모호성 에러 수정
- fix: player update rpc 파라미터 통일
- fix: 토큰노출로인한파기후새토큰환경변수등록
- fix: yd-ui-0.13.2버전업그레이드 반영
- fix: lint-staged추가를 통한 안티패턴제재강화및적용

### 제거

---

## [1.6.4] - 2026-03-13

**Branch**: `bdks-v1.6.4-emailjs를통한메일전송기능추가`

### 추가

- feat: 문의화면 route주소 등록
- feat: emailjs전송컴포넌트기능제작
- docs: v1.6.4작업내용문서

### 변경

- build: emailjs/browser라이브러리설치(nodemailer는 node환경의 서버가필요)
- test: emailjs전송컴포넌트기능테스트코드추가
- style: 최근경기,선수DB 하단네비게이션바추가

### 수정

- fix: 미사용 링크들 제거
- fix: 익명로그인시 닉네임설정화면에서 로그아웃 미작동오류수정
- fix: 이전에사용하던토큰파기및마스킹처리
- fix: pr_template수정

### 제거

---

## [1.6.3] - 2026-03-12

**Branch**: `bdks-v1.6.3-내정보화면관람체크기능고도화`

### 추가

- docs: v1.6.3작업내용문서
- feat: 경기관리자테이블에라이브컬럼보이도록추가
- feat: 경기관람체크,알람신청,미관람상태렌더링
- feat: 관람체크클릭시포인트지급기능RPC+트리거기능활용하여추가

### 변경

- test: 관람체크,미관람,알람신청상태 테스트코드추가

### 수정

- fix: 출석체크->관람체크에맞는네이밍수정
- fix: 평점입력시 대쉬보드화면 평점갱신을 위하여 쿼리키 invalidate화

### 제거

---

## [1.6.2] - 2026-02-26

**Branch**: `bdks-v1.6.2-내정보화면관람체크기능추가`

### 추가

- feat: 관람체크용경기리스트조회화면제작
- feat: 관람체크용 주소 중앙집중경로에등록
- feat: 팀 db스키마 이미지url 컬럼 추가
- docs: v1.6.2작업내용문서

### 변경

- refactor: 바로가기 아이콘 중복되는 래퍼classname 제거
- style: 아래네비게이션바label추가및바로가기워딩수정
- test: 관람체크용화면 get prc 테스트코드작성
- refactor: 코드리뷰반영-테스트코드에서console출력제거
- refactor: 코드리뷰반영-onclick단이후에 pointer-cursor추가하도록

### 수정

- fix: navigation item 라벨 타입 옵셔널로 타입지정된 부분 필수로 수정

### 제거

---

## [1.6.1] - 2026-02-24

**Branch**: `bdks-v1.6.1-GA4를통한지표산출기능세팅`

### 추가

- feat: ga4 페이지뷰조회기능추가
- feat: ga4 이벤트등록용 공통훅 제작
- feat: ga4를통한로그인유형지표등록
- docs: v1.6.1작업내용문서

### 변경

- build: react-ga4라이브러리설치

### 수정

### 제거

---

## [1.5.9] - 2026-02-19

**Branch**: `bdks-v1.5.9-선수경기별평점조회기능수정`

### 추가

- feat: 차트null데이터부분연결하는옵션추가

### 변경

- style: 차트불필요한여백제거
- style: 경기별평점토글컴포넌트텍스트배치수정
- docs: v1.5.9작업내용문서

### 수정

### 제거

---

## [1.5.8] - 2026-02-13

**Branch**: `bdks-v1.5.8-선수경기별평점조회기능추가`

### 추가

- feat: 선수경기별평점조회기능추가

### 변경

- refactor: 경기시간표시초까지포함및리렌더링최적화
- docs: v1.5.8작업내용문서

### 수정

### 제거

- revert: 선수경기별평점조회더미차트제거

---

## [1.5.7] - 2026-02-12

**Branch**: `bdks-v1.5.7-관리기능재정비`

### 추가

- feat: 시즌경기 대량으로 일괄추가하는기능추가
- feat: 라인업관리 뒤로가기버튼 추가

### 변경

### 수정

### 제거

---

## [1.5.6] - 2026-02-11

**Branch**: `bdks-v1.5.6-관리자대시보드리팩토링`

### 추가

- docs: v1.5.6작업내용문서
- feat: git tag release 자동화기능 추가

### 변경

- refactor: 사이트모음 중앙집중화

### 수정

### 제거

---

## [1.5.5] - 2026-02-11

**Branch**: `bdks-v1.5.5-관리자대시보드유저유형분석기능추가`

### 추가

- feat: 유저유형분석대시보드추가
- docs: v1.5.5작업내용문서

### 변경

- style: 파이차트 라벨 크기조정

### 수정

### 제거

---

## [1.5.4] - 2026-02-06

**Branch**: `bdks-v1.5.4-내정보페이지기능개발`

### 추가

- feat: 내정보페이지 기능 추가
- feat: 내정보 페이지 추가
- feat: 네비게이터 메뉴이동 팩토리패턴으로 제작
- feat: dashboard페이지 아래네비게이션바추가

### 변경

- refactor: 불필요한console제거

### 수정

### 제거

---

## [1.5.3] - 2026-01-12

**Branch**: `bdks-v1.5.3-관리자기능편의성개선`

### 추가

- feat: 커밋시 pr 자동 changelog 등록기능 추가
- feat: 관리자페이지 스타팅명단 일괄추가기능

### 변경

- chore: 자동화스크립트추가
- test: 관리자페이지 테스트코드추가

### 수정

- fix: yd-ui table미반영화면적용

### 제거

---

## [1.5.2] - 2026-01-05

**Branch**: `bdks-v1.5.2-관리자기능수정`

### 추가

- feat: 개발관련 관리사이트 바로가기 컴포넌트 추가
- feat: YD-UI Overlays 컴포넌트 사용을위한 APP에 provider감싸기

### 변경

- chore: YD-UI v0.11.1 버전업그레이드
- refactor: 관리자에서사용한기존모달YD-UI모달로전수교체
- refactor: 관리자에서사용하는스켈레톤YD-UI테이블로전수교체

### 수정

- fix: 경기시간 한국시간으로 유틸함수 만들어서 수정
- refactor: React.FC대신 props를 사용하도록 개선
- fix: 관리자 리팩토링후 모달사이즈조정

### 제거

---

## [1.5.1] - 2025-12-23 ~ 2025-12-26

**Branch**: `bdks-v1.5.1-선수DB기능추가`

### 추가

- feat: 선수 DB 조회화면 기초 작업 (도메인 폴더 세팅, 선수정보RPC연결)
- feat: 선수 DB 선수별 경기정보리스트 조회 RPC연결 및 와이어프레임작업

### 변경

- refactor: 로그아웃버튼 터치범위 개선
- refactor: navigate함수 모듈화된 소스코드 미적용 되어있는 화면들 적용

### 수정

- style: 라이브경기 선수이미지 height,width 220px -> 300px

### 제거

---

## [1.4.5] - 2025-12-23

**Branch**: `bdks-v1.4.5-css수정사항적용`

### 추가

### 변경

### 수정

- fix: 뒤로가기버튼 absolute 속성 제거 -> v1.4.2에서 메뉴버튼 relative 속성추가해주면서 생긴 이슈
- fix: 관리자페이지 차트 대시보드 모바일 height길이 지정 -> 모바일에서 차트가 너무작아서 안보임

### 제거

---

## [1.4.4] - 2025-12-19

**Branch**: `bdks-v1.4.4-yd-ui테이블컴포넌트일괄적용`

### 추가

### 변경

- refactor: 테이블 사용컴포넌트들 일괄 yd-ui의 테이블컴포넌트로 교체

### 수정

- fix: yd-ui 0.9.1버전 토큰값 변경으로인한 게이지 컴포넌트 css수정

### 제거

---

## [1.4.3] - 2025-12-18

**Branch**: `bdks-v1.4.3-관리자페이지선수교체한방쿼리제작`

### 추가

- feat: 경기중 선수교체발생시 API두번 일일히 호출해주던것 한방에호출하는방식으로 개선

### 변경

### 수정

### 제거

---

## [1.4.2] - 2025-12-18

**Branch**: `bdks-v1.4.2-관리자페이지이동권한및이동방식추가`

### 추가

- feat: 대시보드페이지 헤더 단일로그아웃버튼에서 메뉴버튼으로 전환
- feat: 관리자페이지들 admin-route 프로바이더를 통한 검증절차 추가

### 변경

### 수정

### 제거

---

## [1.4.1] - 2025-12-17

**Branch**: `bdks-v1.4.1-관리자페이지반응형제작`

### 추가

### 변경

### 수정

- refactor: 관리자페이지 반응형 처리

### 제거

---

## [1.3.2] - 2025-12-11

**Branch**: `bdks-v1.3.2-수파베이스MCP연결`

### 추가

- feat: supabase mcp연결

### 변경

### 수정

### 제거

- refactor: db스키마를 수기로 적어놓은 cursor rule 제거 (mcp를 활용하면됨)

---

## [1.3.1] - 2025-11-19

**Branch**: `bdks-v1.3.1-크로마틱연결`

### 추가

- 크로마틱 라이브러리 설치 및 연동작업

### 변경

- vercel 배포 파이프라인에 node_modules, pnpm-lock.yaml 삭제후 재설치 과정 추가

### 수정

### 제거

---

## [1.2.4] - 2025-11-18

**Branch**: `bdks-v1.2.4-YD-UI-토큰재설계변경사항적용`

### 추가

### 변경

- 버튼 컴포넌트 디자인 토큰 값 수정

### 수정

- 어드민 페이지 text-yds-xx와 font신라체 스타일 충돌 이슈 해결

### 제거

- axios api통신 관련코드들 제거 -> supabase rpc기반으로 통신하므로
- animal(테스트도메인) 관련 코드들 제거

---

## [1.2.3] - 2025-11-06

**Branch**: `bdks-v1.2.3-Sentry-고도화`

### 추가

- supabase rpc 에러 응답시 400번대 에러 Sentry에 안잡혀서 인위적으로 capture후 전송하는 util함수`handleSupabaseApiResponse`제작

### 변경

- 세션리플레이 기능 마스킹처리 해제
- api호출 부분 일괄적으로 `handleSupabaseApiResponse` 함수 등록

### 수정

- vercel 배포시 [vite-plugin-sitemap] ENOENT: no such file or directory, open '/vercel/path0/dist/robots.txt' 에러가 발생하여 vite.config에 robot.txt generate값 false로 수정 및 robot.txt파일 public폴더에 추가제공

### 제거

- axios api통신 관련코드들 제거 -> supabase rpc기반으로 통신하므로
- animal(테스트도메인) 관련 코드들 제거

---

## [1.2.2] - 2025-10-25

### ✅ 작업 내용

- [x] **Chore**: 차트 라이브러리 chart.js 설치
- [x] **Feat**: 관리자페이지 경기별 참여 유저수, 평점 입력갯수 집계 지표 차트 추가
- [x] **Test**: vitest,storybook 테스트코드 추가

## [1.2.1] - 2025-10-20

### ✅ 작업 내용

- [x] **Chore**: 커밋,푸시전 규칙 강화 코드 husky에 추가
- [x] **Test**: 평점입력컴포넌트 스토리북 케이스 추가
- [x] **Chore**: 평점입력 페이지 선수이미지 크기 축소
- [x] **Test**: 로그인페이지 테스트코드에 react-helmet 컨텍스트 추가
- [x] **Refactor**: 로그인 accessToken 획일화

## [1.1.1] - 2025-10-19

### ✅ 작업 내용

- [x] **Chore**: Sentry 기본세팅

## [1.0.2] - 2025-10-19

### ✅ 작업 내용

- [x] **Fix**: 평점 게이지 조절시 게이지 영역 밖에서 마우스포인터가 멈출시 게이지 값이 원래값으로 돌아가는 현상 수정
- [x] **Fix**: dashboard 페이지 최근경기, 선수DB 가로스크롤 + 클릭 기능 혼용으로 인한 오작동 현상 수정

## [1.0.1] - 2025-10-04

### ✅ 작업 내용

- [x] **Feature**: 분 단위 평점입력기능 추가
  - ratings 테이블 전,후반 시작종료 컬럼추가
  - minute 컬럼 integer -> text형 컬럼 변경
- [x] **Refactor**: 배포전 미사용 코드,컴포넌트 정리

### 🎯 요약

베타 테스트 성격 런칭 시작

## [0.14.1] - 2025-10-04

### ✅ 작업 내용

- [x] **Feature**: SEO등록하기
  - react-helmet-async 라이브러리 활용하여 custom-helmet 공통컴포넌트 제작
  - og,title등등 메타태그 설정
  - vite-plugin-sitemap 라이브러리 활용하여 sitemap, robot.txt 자동 컨피그 등록
  - 구글서치콘솔등록용 메타태그 추가

## [0.13.2] - 2025-10-02

### ✅ 작업 내용

- [x] **Feature**: 회원탈퇴 기능
  - 회원이 직접 회원탈퇴하는 기능 추가
  - 관리자가 회원탈퇴 시키는 기능 추가

## [0.13.1] - 2025-10-02

### ✅ 작업 내용

- [x] **Feature**: 경기별 평점 리스트 시스템 구현
  - 경기 정보와 선수 평점 데이터 병렬 조회 (`useSuspenseQueries`)
  - 골, 어시스트, 옐로카드, 레드카드, 교체 상태 표시 기능
  - BOTM(Best of the Match) 표시 및 평점 순위 정렬
  - Supabase S3 이미지를 활용한 통계 배지 시스템

- [x] **Testing**: MSW를 활용한 API 모킹 시스템
  - 스토리북 데코레이터 모듈화 (QueryClient 분리)
  - 로딩/에러 상태 시뮬레이션을 위한 MSW 핸들러 구현
  - 테스트 코드 러프하게 구현

### 🔧 기술요약

- **RPC 확장**: `get_matches_player_ratings` 함수에 선수 통계 필드 추가
- **정렬 로직**: BOTM 우선, 라인업 타입(스타팅/벤치), 라인(축구용어: 1선,2선,3선) 번호 순으로 정렬
- **상태 관리**: React Query의 `useSuspenseQueries`로 병렬 데이터 페칭
- **스토리북 데코레이터 제거**: Storybook msw적용을 위한 preview.ts상 queryclient 데코레이터 제거. 개별 스토리북에서 queryclient주입하도록 처리. 추후 별도 모듈을 만들어 주입시 공통 모듈을 삽입하는 방식 검토?

### 🎯 요약

경기별 평점 리스트 기능 완성. 선수의 상세 통계 표시와 직관적인 UI로 경기 분석 기능 제공.

## [0.12.3] - 2025-09-26

### ✅ 작업 내용

- [x] **관리자 페이지 그리드 레이아웃 통일**: 모든 admin 페이지에 AdminGridWrapper 적용
  - admin-player, admin-match, admin-competition, admin-team, admin-match-lineup 페이지 그리드 레이아웃 적용

### 🎯 요약

- AdminGridWrapper를 통한 8x8 그리드 레이아웃으로 잡음

## [0.12.2] - 2025-09-22

### ✅ 작업 내용

- [x] **UI 통합**: admin-match, admin-match-lineup에 YD-UI 적용
  - 테이블/모달 스타일을 `bg-background-*`, `border-primary-100`, `text-yds-b1` 기준으로 통일
  - 액션 아이콘 버튼 hover/색상 일관화
  - 모달 푸터 버튼을 YD-UI `Button`으로 교체
- [x] **SelectBox 통합**
  - 라인업 생성/수정 모달에 `SelectBox + useSelectBox` 도입 (선수/포지션/라인업 타입/교체 상태)
  - 검색 옵션 활성화 및 기본값 세팅
  - 교체 상태를 `NONE | SUBSTITUTED_IN | SUBSTITUTED_OUT`으로 변경
  - 교체 상태에 따라 교체 시간, 교체 대상 선수 입력/선택 UI 조건부 표기
- [x] **관리 화면 개선**
  - admin-match 목록 헤더 버튼을 YD-UI `Button`으로 교체
  - 테이블 외곽 `border-2`와 행 hover 효과로 가독성 향상

### 🔧 기술요약

- YD-UI SelectBox 훅 패턴 사용 (`filteredOptions`, `selectedText` 등 파생값 기반 렌더)
- 생성/수정 시 훅의 `label/value`를 API 파라미터로 매핑하여 폼 로직 단순화

### 🎯 요약

관리자 경기/라인업 화면에 YD-UI를 일관 적용하여 디자인 통일성과 폼 사용성을 개선. 라인업 교체 로직 표기를 도메인 용어(`SUBSTITUTED_IN/OUT`)로 명확화.

## [0.12.1] - 2025-09-18

### ✅ 작업 내용

- [x] **Feature**: 사용자 프로필 설정 시스템 RPC 기반으로 리팩토링
  - `insert_auth_profile` RPC 함수 구현 (nickname, favorite_player 지원)
  - `auth.uid()` 기본값 활용으로 사용자 인증 자동 처리
  - 프로필 중복 생성 방지 및 닉네임 중복 검증 로직 추가

### 개선, 작업 예정

- 사용자 프로필 설정시 퍼널형태로 닉네임, 좋아하는선수 등 하나의 한 데이터를 저장할 예정
- yd-ui의 select box를 compound 컴포넌트 패턴으로 구현함에따라 이에 맞게 컴포넌트 수정예정

## [0.11.4] - 2025-09-15

### ✅ 작업 내용

- [x] **Refactor**: 닉네임설정도메인 유저정보설정도메인으로 이름변경

## [0.11.2] - 2025-09-08

### ✅ 작업 내용

- [x] **Feature**: 드래그 가능한 평점 입력 게이지 컴포넌트 구현 (0.0~10.0, 0.1 단위)
- [x] **Feature**: 실시간 평점 시스템 멀티 브로드캐스트 구현 (개별 선수 + 전체 목록)
- [x] **Feature**: 전체 선수 목록 화면 실시간 평점 업데이트 기능
- [x] **Enhancement**: PostgreSQL 함수 필드 확장 (round_name, league_name, season, opponent_team_name, goals, assists)
- [x] **Optimization**: 상태 분리 패턴으로 드래그 중 리렌더링 최적화
- [x] **Refactor**: useGetLatestMatchDatas에 실시간 소켓통신 통합으로 훅 간소화

### 🔧 기술요약

- **드래그 게이지**: useRef로 실시간 드래그 입력 (useEffect 최소화)
- **멀티 브로드캐스트**: 평점 입력시 두 개 채널 동시 전송으로 개인화면, 전체화면 실시간 갱신
- **성능 최적화**: 상태 분리로 부모 컴포넌트 리렌더링 최소화
- **아키텍처 개선**: 별도 실시간 훅 제거하고 데이터 조회 훅에 통합

### 🎯 요약

실시간 평점 시스템 고도화 및 사용자 경험 개선. 전체 선수 목록에서도 실시간 평점 변화 확인 가능

## [0.11.1] - 2025-09-03

### ✅ 작업 내용

- [x] **Feature**: Supabase Realtime 실시간 평점 시스템 Broadcast 방식 실시간 통신 (베타테스트용) 구현
- [x] **Feature**: useEffect 최소화한 실시간 구독 훅 구현

### 🔧 기술요약

- **실시간 통신**: realtime에서 제공하는 broadcast 방식으로 구현
- 시간대별로 다중 평점 입력 가능 (minute 기반)
- **성능 최적화**: React Query invalidateQueries를 통한 캐시 관리
- **가독성, 최적화**: useEffect 하나만 사용해서 실시간 구독 훅 구현

### 🎯 요약

실시간 평점 시스템 테스트를 위한 기능 작업완료. 테스트 해보면서 실제기능으로 작업할 예정

## [0.11.0] - 2025-09-02

### ✅ 작업 내용

- [x] **Feature**: 평점입력 화면 초안 제작
- [x] **Refactor**: api 응답 타입 interfaqce 공통모듈화
- [x] **Feature**: 평점입력 컴포넌트 조회부분 제작작

## [0.8.0] - 2025-08-21

### ✅ 작업 내용

- [x] **Feature**: 최신경기 컴포넌트 선언적 호출
- [x] **Feature**: rpc api 두개 호출 suspenseQueries를 통해 병렬호출 처리
- [x] **Feature**: 선수카드 렌더링

### 진행 예정

- 선수카드 골,어시스트,옐로 카드, 교체등 다양한 상황 반영

### �� 요약

최신경기 컴포넌트 러프하게 제작

## [0.7.2] - 2025-08-20

### ✅ 작업 내용

- [x] **Fix**: 스토리북에서 쿼리클라이언트 경로 오류 수정
- [x] **Feature**: 웹뷰 화면 스크롤 방식 2가지 Provider 제작
  - `LayoutWithHeader`: Header만 있는 레이아웃 (내부 스크롤)
  - `LayoutWithHeaderFooter`: Header와 Footer가 있는 레이아웃 (가운데 스크롤)
- [x] **Refactor**: 레이아웃 높이 상수를 Tailwind CSS `@theme`에서 중앙 관리
- [x] **Refactor**: Dashboard 페이지를 새로운 레이아웃 Provider로 모듈화

### �� 요약

레이아웃 시스템 모듈화 및 Provider 패턴 도입

## [0.7.1] - 2025-08-19

### ✅ 작업 내용

- [x] **Fix**: 최근 경기, 선수DB 컴포넌트 브라우저환경 가로스크롤 이슈 Ref로 dom 건드리는 방식으로 해결
- [] **추후 고려사항**: 스크롤 모듈화?

### 🎯 요약

- 브라우저환경 가로 스크롤 오류 수정

## [0.7.0] - 2025-08-19

### ✅ 작업 내용

- [x] **Feature**: 최근 경기(`matches-history`) 컴포넌트 구현 (가로 스크롤 카드 리스트)
- [x] **Feature**: `MatchesHistoryWrapper` 추가 및 섹션 헤더 "최근 경기" 표시
- [x] **Feature**: 카드 썸네일 스토리지 이미지 `CARD_SECTION_IMAGE` 적용
- [x] **Feature**: 카드 클릭 시 `/match/:matchId/ratings`로 네비게이션 연결
- [x] **Skeleton/Error**: 최근 경기 스켈레톤·에러 폴백 컴포넌트 구현
- [] **Test**: 테스트코드 시간임박으로인한 추후 구현예정

### 🎯 요약

- 최근 경기 도메인 제작

### 📋 버전 관리 정책 (v0.6.1부터 적용)

- **Major**: 메이저 버전 (1.0.0 → 2.0.0) - 실제 서비스 격변
- **Feature**: 마이너 버전 (0.6.0 → 0.7.0)
- **Refactor/Fix**: 패치 버전 (0.6.1 → 0.6.2)

## [0.6.2] - 2025-08-19

### ✅ 작업 내용

- [x] **Refactor**: React.FC 타입 제거 및 명시적 props 타입 정의로 변경
- [x] **Fix**: 불필요한 children props 제거
- [x] **라이브러리 추가**: import 순서 정리 플러그인 설치
- [x] **Refactor**: 매직 넘버 상수화 작업 : user mock 데이터
- [x] **Fix**: 컴포넌트 네이밍 컨벤션 통일 : player -> players

### 🎯 요약

코드 품질 개선

## [0.6.1] - 2025-08-14

### ✅ 작업 내용

- [x] **문서화**: 0.0.6 버전 작업내용 문서 업데이트
- [x] **Fix**: Storybook 폴더 경로명 수정
- [x] **Refactor**: 시간단위 상수 모듈화
- [x] **Refactor**: 쿼리클라이언트 모듈화
- [x] **Fix**: 로그아웃 시 캐싱 초기화

### 🎯 요약

코드 품질 개선 및 버그 수정

## [0.0.6] - 2025-08-14

### ✅ 작업 내용

- [x] **대시보드 페이지** 개방
- [x] **선수 DB 컴포넌트** 구현 (가로 스크롤 형태의 선수 카드 목록)
- [x] **Player DB API** 구현 (Supabase RPC 연동)
- [x] **React Query 훅** 구현 (`useGetPlayerDBWithMyRatings`)
- [x] **에러 처리 및 스켈레톤** 컴포넌트 구현
- [x] **lucide-react** 아이콘 라이브러리 추가
- [x] **@testing-library/user-event** 테스팅 라이브러리 추가
- [x] **Storybook 경로 매핑** 추가 (`@dashboard/*`)

### 🎯 요약

대시보드 기능 구현 및 선수 데이터 표시 기능 완성

## [0.0.4] - 2025-07-25

- [x] **strict mode** 제거
- [x] **선수단, 포지션** 테이블 제작, 정책 부여
- [x] **선수단** 이미지 storage 등록
- [x] **profile** 테이블 제작: supabase에서 제공하는 auth.users을 fk로 엮어서 제작
- [x] **닉네임설정페이지** 초안 제작

## [0.0.1] - 2025-07-10

### ✅ 작업 내용

- [x] **Tailwind V4** 설치
- [x] **Zustand** 설치
- [x] **React Query V5** 설치
- [x] **Favicon 적용**, **title 태그** 변경
- [x] **Vercel 배포** 설정
- [x] **Husky** 설치
- [x] **Storybook V9** 설치
- [x] **Vitest** 설치
- [x] **MSW V2** 설치
- [x] **Prettier, ESLint** 설정
- [x] **README.md** 수정
- [x] **React Router DOM** 라우터 세팅
- [x] **Changelog.md** 생성
- [x] **Cursor Rules** 추가

### 🎯 요약

프로젝트 초기 환경 구성 및 개발 도구 설정 완료
