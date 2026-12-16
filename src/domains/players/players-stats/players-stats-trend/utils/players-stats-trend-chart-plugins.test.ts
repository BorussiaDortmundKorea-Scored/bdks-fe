import { type Chart, type ChartEvent } from "chart.js";
import { describe, expect, it, vi } from "vitest";

import { matchBadgesPlugin } from "@players/players-stats/players-stats-trend/utils/players-stats-trend-chart-plugins";

const createChart = () => {
  const onClick = vi.fn();
  const chart = {
    chartArea: { left: 20, right: 320, top: 32, bottom: 200, width: 300 },
    options: { onClick },
  } as unknown as Chart<"line">;
  return { chart, onClick };
};

const OPTIONS = {
  badges: Array.from({ length: 10 }, () => ({ logoUrl: null, fallbackText: "A" })),
  selectedIndex: null,
};

const fireEvent = (chart: Chart<"line">, event: Partial<ChartEvent>, inChartArea: boolean) => {
  // 테스트에서는 afterEvent 에 필요한 값만 넘긴다
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  (matchBadgesPlugin.afterEvent as any)(chart, { event, inChartArea, replay: false, cancelable: false }, OPTIONS);
};

describe("matchBadgesPlugin 배지 줄 클릭", () => {
  it("그래프 영역 위 배지 줄을 누르면 차트 onClick 으로 넘긴다", () => {
    const { chart, onClick } = createChart();
    const event = { type: "click", x: 100, y: 16 } as ChartEvent;
    fireEvent(chart, event, false);
    expect(onClick).toHaveBeenCalledWith(event, [], chart);
  });

  it("양 끝 배지(그래프 영역 좌우로 반쯤 나간 부분)도 넘긴다", () => {
    const { chart, onClick } = createChart();
    fireEvent(chart, { type: "click", x: 15, y: 16 }, false);
    fireEvent(chart, { type: "click", x: 325, y: 16 }, false);
    expect(onClick).toHaveBeenCalledTimes(2);
  });

  it("그래프 영역 안 클릭은 Chart.js 가 이미 처리하므로 다시 부르지 않는다", () => {
    const { chart, onClick } = createChart();
    fireEvent(chart, { type: "click", x: 100, y: 100 }, true);
    expect(onClick).not.toHaveBeenCalled();
  });

  it("범례처럼 그래프 아래쪽 클릭이나 클릭이 아닌 이벤트는 무시한다", () => {
    const { chart, onClick } = createChart();
    fireEvent(chart, { type: "click", x: 100, y: 230 }, false);
    fireEvent(chart, { type: "mousemove", x: 100, y: 16 }, false);
    expect(onClick).not.toHaveBeenCalled();
  });
});
