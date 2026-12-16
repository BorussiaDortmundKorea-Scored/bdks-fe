/**
 * 작성자: KYD
 * 기능: 선수 통합 평점 추이 그래프 계산·표시 유틸리티
 * 프로세스 설명: y축 하한·점 크기·배지 크기·클릭 위치→경기 순서 계산과 날짜/평점/승무패 표시 형식을 담당한다
 */

/** y축 하한을 최저 평점보다 이만큼 아래로 둔다. 0부터 그리면 6~8점대 변화가 납작해져 읽기 어렵다 */
const Y_MIN_PADDING = 1;

export const getYAxisMin = (values: (number | null)[]): number => {
  const rated = values.filter((value): value is number => value !== null);
  if (rated.length === 0) return 0;
  return Math.max(0, Math.floor(Math.min(...rated)) - Y_MIN_PADDING);
};

/**
 * 점이 하나뿐인 계열은 이을 상대가 없어 선이 그려지지 않는다.
 * 대시보드 규칙대로 점은 숨기되, 이 경우에만 마커를 켜서 화면에서 사라지지 않게 한다.
 */
export const getPointRadius = (values: (number | null)[]): number =>
  values.filter((value) => value !== null).length === 1 ? 4 : 0;

/** "2026-08-30" → "08.30" */
export const formatShortDate = (date: string): string => date.slice(5).replace("-", ".");

export const formatRating = (value: number | null): string => (value == null ? "-" : value.toFixed(1));

export const getMatchResult = (ourScore: number, opponentScore: number): "승" | "무" | "패" => {
  if (ourScore > opponentScore) return "승";
  if (ourScore < opponentScore) return "패";
  return "무";
};

/**
 * x축 위치 값(category 스케일의 getValueForPixel 결과)을 경기 순서로 바꾼다.
 * 그래프 양 끝 바깥을 눌러도 가장 가까운 첫·마지막 경기가 잡히도록 범위 안으로 붙인다.
 */
export const resolveMatchIndex = (value: number | undefined, matchCount: number): number | null => {
  if (value == null || Number.isNaN(value) || matchCount === 0) return null;
  return Math.min(matchCount - 1, Math.max(0, Math.round(value)));
};

/** 로고 배지 반지름. 경기 한 칸 폭에 맞춰 줄이되, 너무 작아지면 로고를 알아볼 수 없어 하한을 둔다 */
const BADGE_RADIUS_MAX = 11;
const BADGE_RADIUS_MIN = 6;
const BADGE_GAP = 2;

export const getBadgeRadius = (plotWidth: number, matchCount: number): number => {
  if (matchCount === 0) return BADGE_RADIUS_MAX;
  const slotRadius = plotWidth / matchCount / 2 - BADGE_GAP;
  return Math.min(BADGE_RADIUS_MAX, Math.max(BADGE_RADIUS_MIN, slotRadius));
};
