/**
 * 작성자: KYD
 * 기능: 선수 평점 추이 차트 전용 Chart.js 플러그인
 * 프로세스 설명: 플러그인은 모듈에 한 번만 만들고, 그릴 값(선택 위치·배지)은 options.plugins.<id> 로 넘긴다.
 *              react-chartjs-2 는 plugins prop 을 최초 생성 때만 반영하지만 options 는 바뀔 때마다 update 하므로,
 *              값을 options 로 흘려야 선택이 바뀔 때 다시 그려진다.
 */
import { type Chart, type ChartType, type Plugin } from "chart.js";

import { getBadgeRadius } from "@players/players-stats/players-stats-trend/utils/players-stats-trend-utils";

import { CHART_COLOR } from "@shared/constants/chart-palette";

export interface ISelectionGuideOptions {
  /** 선택된 경기 위치. null 이면 그리지 않는다 */
  index: number | null;
}

export interface IMatchBadge {
  logoUrl: string | null;
  /** 로고가 없을 때 대신 쓸 글자 (팀 이름 첫 글자) */
  fallbackText: string;
}

export interface IMatchBadgesOptions {
  /** x축 경기 순서와 같은 순서 */
  badges: IMatchBadge[];
  selectedIndex: number | null;
}

declare module "chart.js" {
  // 원본 선언과 타입 매개변수 이름이 같아야 병합되므로 쓰지 않아도 TType 을 둔다
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  interface PluginOptionsByType<TType extends ChartType> {
    selectionGuide?: ISelectionGuideOptions;
    matchBadges?: IMatchBadgesOptions;
  }
}

/** 선택 경기 세로 가이드선 + 각 선 위의 선택 점 */
export const selectionGuidePlugin: Plugin<"line", ISelectionGuideOptions> = {
  id: "selectionGuide",
  afterDatasetsDraw(chart, _args, options) {
    const { index } = options;
    if (index == null) return;

    const { ctx, chartArea } = chart;
    const x = chart.scales.x.getPixelForValue(index);

    ctx.save();
    ctx.setLineDash([4, 4]);
    ctx.strokeStyle = "rgba(255, 255, 255, 0.5)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(x, chartArea.top);
    ctx.lineTo(x, chartArea.bottom);
    ctx.stroke();
    ctx.setLineDash([]);

    chart.data.datasets.forEach((dataset, datasetIndex) => {
      if (dataset.data[index] == null) return;
      const point = chart.getDatasetMeta(datasetIndex).data[index];
      if (!point) return;
      ctx.beginPath();
      ctx.arc(point.x, point.y, 4, 0, Math.PI * 2);
      ctx.fillStyle = (dataset.borderColor as string) ?? CHART_COLOR.text;
      ctx.strokeStyle = CHART_COLOR.text;
      ctx.lineWidth = 1.5;
      ctx.fill();
      ctx.stroke();
    });
    ctx.restore();
  },
};

/** 로고는 차트가 다시 그려질 때마다 새로 받지 않도록 URL 단위로 들고 있는다 */
const logoCache = new Map<string, HTMLImageElement>();

const getLogo = (url: string, chart: Chart): HTMLImageElement => {
  const cached = logoCache.get(url);
  if (cached) return cached;
  const image = new Image();
  image.onload = () => chart.draw();
  image.src = url;
  logoCache.set(url, image);
  return image;
};

/** 배지 줄의 세로 중심 = 그래프 영역 위쪽 여백(layout.padding.top)의 가운데 */
const BADGE_ROW_OFFSET = 16;

/**
 * 모든 경기 위에 상대 로고 배지를 한 줄로 단다.
 * 평점 선 위가 아니라 그래프 위쪽 고정 줄에 두는 이유: 미운영 경기처럼 평점이 없는 경기도 로고는 보여야 하고,
 * 선과 겹치지 않아야 흐름이 읽힌다. 선택된 경기는 테두리를 노랗게 칠한다.
 */
export const matchBadgesPlugin: Plugin<"line", IMatchBadgesOptions> = {
  id: "matchBadges",
  afterDraw(chart, _args, options) {
    const { ctx, chartArea } = chart;
    const { badges, selectedIndex } = options;
    const radius = getBadgeRadius(chartArea.width, badges.length);
    const centerY = chartArea.top - BADGE_ROW_OFFSET;

    badges.forEach((badge, index) => {
      const centerX = chart.scales.x.getPixelForValue(index);
      const isSelected = index === selectedIndex;

      ctx.save();
      ctx.beginPath();
      ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
      ctx.fillStyle = CHART_COLOR.badgeSurface;
      ctx.fill();
      ctx.lineWidth = isSelected ? 2 : 1;
      ctx.strokeStyle = isSelected ? CHART_COLOR.primaryLine : CHART_COLOR.badgeRing;
      ctx.stroke();
      ctx.clip();

      const logo = badge.logoUrl ? getLogo(badge.logoUrl, chart) : null;
      if (logo?.complete && logo.naturalWidth > 0) {
        const size = radius * 1.5;
        ctx.drawImage(logo, centerX - size / 2, centerY - size / 2, size, size);
      } else {
        ctx.fillStyle = CHART_COLOR.text;
        ctx.font = `bold ${Math.round(radius)}px sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(badge.fallbackText, centerX, centerY);
      }
      ctx.restore();
    });
  },
  /**
   * Chart.js 는 그래프 영역(chartArea) 안의 클릭에만 options.onClick 을 부른다.
   * 배지 줄은 그 위쪽 여백에 있어 클릭이 버려지므로, 배지 줄 클릭을 같은 onClick 으로 넘겨 준다.
   * 그래프 영역 안 클릭은 Chart.js 가 이미 부르므로 여기서는 건너뛴다(두 번 불리지 않게).
   */
  afterEvent(chart, args, options) {
    const { event, inChartArea } = args;
    if (inChartArea || event.type !== "click" || event.x == null || event.y == null) return;

    const { chartArea } = chart;
    // 양 끝 배지는 반쯤 그래프 영역 밖으로 나가므로 배지 반지름만큼 좌우를 넓힌다
    const radius = getBadgeRadius(chartArea.width, options.badges.length);
    const isInBadgeRow =
      event.y < chartArea.top && event.x >= chartArea.left - radius && event.x <= chartArea.right + radius;
    if (!isInBadgeRow) return;

    chart.options.onClick?.call(chart, event, [], chart);
  },
};
