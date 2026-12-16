import {
  formatShortDate,
  getBadgeRadius,
  getMatchResult,
  getPointRadius,
  getYAxisMin,
  resolveMatchIndex,
} from "@players/players-stats/players-stats-trend/utils/players-stats-trend-utils";

describe("선수 평점 추이 유틸", () => {
  it("y축 하한은 최저 평점 내림값보다 1 낮고, 0 아래로 내려가지 않는다", () => {
    expect(getYAxisMin([6.2, null, 8.1])).toBe(5);
    expect(getYAxisMin([0.5])).toBe(0);
    expect(getYAxisMin([null])).toBe(0);
  });

  it("값이 하나뿐인 계열만 마커를 켠다", () => {
    expect(getPointRadius([null, 7, null])).toBe(4);
    expect(getPointRadius([6, 7])).toBe(0);
  });

  it("배지 반지름은 경기 칸 폭에 맞추되 6~11px 사이로 둔다", () => {
    expect(getBadgeRadius(300, 5)).toBe(11);
    expect(getBadgeRadius(300, 14)).toBeCloseTo(300 / 14 / 2 - 2);
    expect(getBadgeRadius(300, 34)).toBe(6);
  });

  it("누른 가로 위치를 경기 순서로 바꾸고, 범위 밖은 양 끝 경기로 붙인다", () => {
    expect(resolveMatchIndex(2.4, 5)).toBe(2);
    expect(resolveMatchIndex(-0.6, 5)).toBe(0);
    expect(resolveMatchIndex(7, 5)).toBe(4);
    expect(resolveMatchIndex(undefined, 5)).toBeNull();
    expect(resolveMatchIndex(1, 0)).toBeNull();
  });

  it("날짜와 경기 결과를 표시용으로 바꾼다", () => {
    expect(formatShortDate("2026-08-30")).toBe("08.30");
    expect(getMatchResult(4, 2)).toBe("승");
    expect(getMatchResult(1, 1)).toBe("무");
    expect(getMatchResult(1, 2)).toBe("패");
  });
});
