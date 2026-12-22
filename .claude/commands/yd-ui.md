# yd-ui 디자인 시스템 참고 (`@youngduck/yd-ui@0.27.3`)

`bdks-fe`는 `@youngduck/yd-ui` 디자인 시스템 라이브러리를 사용합니다.
새 UI를 만들거나 기존 UI를 개편할 때 아래 subpath와 컴포넌트 목록을 우선 검토하고, 상세 props는 `node_modules/@youngduck/yd-ui/dist/*.d.ts` 또는 공식 문서 사이트에서 확인하세요.

## 문서 사이트

- 베이스 URL: `https://yds-yd-ui.vercel.app`
- 디자인 토큰:
  - 개요: `https://yds-yd-ui.vercel.app/tokens/overview.html`
  - Color: `https://yds-yd-ui.vercel.app/tokens/color.html`
  - Typography: `https://yds-yd-ui.vercel.app/tokens/typography.html`
  - Spacing & Border: `https://yds-yd-ui.vercel.app/tokens/spacing.html`

## Subpath별 전체 Exports (`v0.27.3`)

### 1. `@youngduck/yd-ui` (기본)
| 분류 | 컴포넌트 / 훅 | 주요 용도 |
| --- | --- | --- |
| 액션·선택 | `Button`, `Chips`, `Tabs` (`segmented` / `underline`) | CTA 버튼, 태그/배지, 탭·세그먼트 선택 |
| 토글 | `CheckBox`, `Switch` | 다중 체크 vs 즉시 반영 ON/OFF 스위치 |
| 텍스트·숫자 입력 | `Input` (`input` / `search`), `NumberInput` | 일반/검색 입력, 콤마·증감 숫자 입력 |
| 드롭다운 | `SelectBox`, `useSelectBox` | 단일 선택 드롭다운 (검색 지원) |
| 날짜·시간 | `DatePicker`, `DateTimePicker`, `MonthPicker`, `YearPicker` | 날짜/일시(`YYYY-MM-DDTHH:mm`)/월/연 선택 |
| 폼·레이아웃·표시 | `Field`, `Stack`, `Inline`, `Accordion` | 라벨+에러 연결 폼 필드, 수직/수평 스택, 아코디언 |

### 2. `@youngduck/yd-ui/Overlays`
- `OverlayProvider`, `useOverlay` (`toast`, `modalOpen`, `confirmDialog`), `ModalHeader`, `ModalFooter`

### 3. `@youngduck/yd-ui/Table`
- `Table`, `THead`, `TBody`, `Tr`, `Th`, `Td`, `ColGroup`, `Col`

### 4. `@youngduck/yd-ui/Cards`
- `Card`, `PagedCard`

### 5. `@youngduck/yd-ui/HorizonDragScroll`
- `HorizonDragScroll` (모바일/데스크톱 가로 드래그 스크롤 컨테이너)

## 실전 사용 & 테스트 주의사항 (`v0.27.3`)

1. **디자인 토큰 우선**: 색상·타이포그래피는 `bg-background-*`, `text-primary-*`, `text-yds-*` 등 토큰 클래스를 우선 사용합니다.
2. **모달 슬롯 규칙**: 모든 모달은 `ModalHeader` / `ModalFooter` 슬롯 컴포넌트를 사용합니다(자체 헤더/푸터 래퍼 금지).
3. **TypeScript 콜백 타입 명시**: `Switch`의 `onCheckedChange={(checked: boolean) => ...}`, `DateTimePicker`의 `onValueChange={(value: string) => ...}`는 `strict` 모드에서 파라미터 타입을 명시합니다.
4. **Testing Library 접근성 역할**:
   - `Switch`: `getByRole("switch", { name: ... })`
   - `Tabs` (`variant="segmented"`): `getByRole("radiogroup")` / `getByRole("radio", { name: ... })` (`tab` 아님)
   - `DateTimePicker`: 트리거 버튼(`placeholder` 텍스트) 클릭 → 날짜 버튼 `name: /15일$/` → 시간 `name: "14시"` / `name: "30분"` → `name: "확인"`
5. **스타일 커스터마이징**: 문서에 없는 세밀한 배치는 `className` prop의 Tailwind 클래스로 처리합니다.
