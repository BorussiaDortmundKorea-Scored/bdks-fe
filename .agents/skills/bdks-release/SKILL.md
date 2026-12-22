---
name: bdks-release
description: >-
  BDKS-FE 릴리즈·배포 자동화 스킬. 사용자가 "배포해줘", "릴리즈해줘", "feature 파서 squash merge" 등
  배포 워크플로우를 요청할 때 활성화한다.
---

# BDKS-FE 릴리즈 · 배포 스킬 (`bdks-release`)

사용자가 **"배포해줘"** 한 마디만 해도 매번 동일한 품질로 `feature 브랜치 → CHANGELOG → 검증 → PR → Squash Merge → 운영 DB 동기화 → 로컬 main 최신화`까지 한 번에 완료하는 표준 절차(SOP)입니다.

## 표준 7단계 배포 체크리스트

1. **운영 DB·RPC·스토리지 선행 동기화 (`supabase-prod`)**
   - `main` 머지 = 실서버 자동 배포이므로, 이번 작업에서 `supabase-dev`에 추가·수정한 테이블, 컬럼 기본값, RPC, Storage 에셋이 `supabase-prod`에도 100% 반영되었는지 SQL로 검증한다.
2. **버전 업 & `CHANGELOG.md` 작성**
   - `package.json` 버전을 SemVer 기준(`patch` 기본, 큰 기능은 `minor`)으로 올린다.
   - `CHANGELOG.md` 최상단에 Keep a Changelog 형식(`## [x.y.z] - YYYY-MM-DD`, `**Branch**: \`bdks-vx.y.z-<한글요약>\``, 1~2문장 요약 인용구, `### 추가 / 변경 / 수정 / 제거`)을 작성한다.
3. **개인 설정 파일 제외 확인**
   - `.claude/settings.local.json` 등 로컬 개인 설정 파일은 **절대 `git add` / 커밋하지 않는다.**
4. **전체 품질 검증**
   - 변경 파일 기준 `prettier --check`, `eslint`, `tsc -b`, 관련 `vitest run`, `pnpm.cmd run build:dev`가 모두 에러 없이 통과하는지 확인한다.
5. **Feature 브랜치 생성 · 커밋 · 푸시**
   - 브랜치명 규칙: `bdks-v<버전>-<한글요약>` (예: `bdks-v2.1.22-어드민대시보드개편및실사기본전환`).
   - Conventional Commits 형식(`feat: ...`, `fix: ...`)으로 커밋하고 `git push -u origin <branch>` 한다.
6. **PR 생성 & Squash Merge**
   - `gh pr create --base main --head <branch> --title "..." --body "..."` 로 PR을 생성한다.
   - `gh pr merge <pr-number> --squash --delete-branch` 로 `main`에 Squash Merge하고 원격 feature 브랜치를 정리한다.
7. **로컬 `main` 최신화**
   - `git checkout main` → `git pull origin main` → 로컬 feature 브랜치 삭제(`git branch -D <branch>`).
   - `git status --short`로 워킹 트리가 깔끔한지(`.claude/settings.local.json` 제외) 확인 후, PR 링크·버전·운영 DB 동기화 결과를 간결하게 보고한다.
