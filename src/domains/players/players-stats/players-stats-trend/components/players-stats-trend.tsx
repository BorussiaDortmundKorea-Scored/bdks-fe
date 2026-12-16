/**
 * 작성자: KYD
 * 기능: 선수 통합 평점 추이 컴포넌트
 * 프로세스 설명: 이 선수가 출전한 모든 경기를 한 그래프로 잇는다 (내 평점 vs 보루센 평점).
 *              - 통산 요약(출전·골·도움 / 평균 평점)
 *              - 항상 전체 경기를 한 화면에 보여준다 (가로 스크롤 없음)
 *              - 그래프 위쪽 줄에 모든 경기의 상대 로고 배지를 단다 (선택한 경기는 노란 테두리)
 *              - 그래프나 로고 배지를 누르면 그 경기를 선택해 아래 카드에 상대 로고·스코어·평점을 보여준다 (기본: 가장 최근 경기)
 *              차트 외형은 관리자 대시보드 라인 차트 규칙(점 숨김 + hover 영역만 확보)을 따른다.
 */
import { useState } from "react";
import { Line } from "react-chartjs-2";

import {
  type ActiveElement,
  CategoryScale,
  type ChartEvent,
  Chart as ChartJS,
  Filler,
  Legend,
  LineElement,
  LinearScale,
  PointElement,
  Title,
  Tooltip,
} from "chart.js";

import { useAuth } from "@auth/contexts/AuthContext";

import { useGetPlayerRatingTrend } from "@players/players-stats/players-stats-trend/api/react-query-api/use-get-player-rating-trend";
import PlayersStatsTrendMatchCard from "@players/players-stats/players-stats-trend/components/players-stats-trend-match-card";
import PlayersStatsTrendWrapper from "@players/players-stats/players-stats-trend/components/wrapper/players-stats-trend-wrapper";
import {
  type IMatchBadge,
  matchBadgesPlugin,
  selectionGuidePlugin,
} from "@players/players-stats/players-stats-trend/utils/players-stats-trend-chart-plugins";
import {
  formatRating,
  formatShortDate,
  getPointRadius,
  getYAxisMin,
  resolveMatchIndex,
} from "@players/players-stats/players-stats-trend/utils/players-stats-trend-utils";

import { CHART_COLOR } from "@shared/constants/chart-palette";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Filler, Title, Tooltip, Legend);

//SECTION 리렌더링이 불필요한영역: 매직넘버, 문자열, 상수
const RATING_MAX = 10;
/** 모바일(320px)에서도 "08.30" 라벨이 겹치지 않는 눈금 수 */
const X_TICK_LIMIT = 6;
/** 그래프 위쪽에 로고 배지 한 줄이 들어갈 여백 (범례는 아래로 내린다) */
const CHART_TOP_PADDING = 32;
const CHART_PLUGINS = [selectionGuidePlugin, matchBadgesPlugin];
//!SECTION 리렌더링이 불필요한영역: 매직넘버, 문자열, 상수

interface IPlayersStatsTrendProps {
  playerId: string;
}

const PlayersStatsTrend = ({ playerId }: IPlayersStatsTrendProps) => {
  //SECTION HOOK호출 영역
  const { user } = useAuth();
  const { data } = useGetPlayerRatingTrend({ player_id: playerId, user_id: user!.id });
  const [selectedMatchId, setSelectedMatchId] = useState<string | null>(null);
  //!SECTION HOOK호출 영역

  //SECTION 상태값 영역
  const { summary, matches } = data;

  // 선택이 없으면 가장 최근 경기를 보여준다
  const foundIndex = matches.findIndex((match) => match.match_id === selectedMatchId);
  const selectedIndex = foundIndex === -1 ? matches.length - 1 : foundIndex;
  const selectedMatch = matches[selectedIndex] ?? null;

  const recordTiles = [
    { label: "출전", value: `${summary.appearances}경기` },
    { label: "골", value: `${summary.goals}` },
    { label: "도움", value: `${summary.assists}` },
  ];
  const ratingTiles = [
    { label: "보루센 평균", value: formatRating(summary.avg_rating), highlight: false },
    { label: "내 평균", value: formatRating(summary.my_avg_rating), highlight: true },
  ];

  const labels = matches.map((match) => formatShortDate(match.match_date));
  const myValues = matches.map((match) => match.my_rating);
  const allValues = matches.map((match) => match.avg_rating);

  const matchBadges: IMatchBadge[] = matches.map((match) => ({
    logoUrl: match.opponent_logo_url,
    fallbackText: match.opponent_name.charAt(0),
  }));

  const chartData = {
    labels,
    datasets: [
      {
        label: "내 평점",
        data: myValues,
        borderColor: CHART_COLOR.primaryLine,
        backgroundColor: CHART_COLOR.primaryFill,
        borderWidth: 2,
        fill: true,
        tension: 0.4,
        // 평가 안 한 경기는 건너뛰고 앞뒤 경기를 이어준다
        spanGaps: true,
        pointRadius: getPointRadius(myValues),
        pointHoverRadius: getPointRadius(myValues),
        pointHitRadius: 12,
      },
      {
        label: "보루센 평점",
        data: allValues,
        borderColor: CHART_COLOR.secondaryLine,
        backgroundColor: CHART_COLOR.secondaryFill,
        borderWidth: 2,
        fill: true,
        tension: 0.4,
        spanGaps: true,
        pointRadius: getPointRadius(allValues),
        pointHoverRadius: getPointRadius(allValues),
        pointHitRadius: 12,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    layout: { padding: { top: CHART_TOP_PADDING } },
    interaction: {
      mode: "index" as const,
      intersect: false,
    },
    // 데이터 점이 아니라 누른 가로 위치로 경기를 고른다.
    // 점 기준(elements)으로 고르면 평점이 0건인 경기(미운영 등)는 두 선 모두 점이 없어 선택할 수 없었다.
    onClick: (event: ChartEvent, _elements: ActiveElement[], chart: ChartJS) => {
      if (event.x == null) return;
      const index = resolveMatchIndex(chart.scales.x.getValueForPixel(event.x), matches.length);
      if (index == null) return;
      setSelectedMatchId(matches[index].match_id);
    },
    onHover: (event: ChartEvent) => {
      const target = event.native?.target as HTMLElement | undefined;
      if (target) target.style.cursor = "pointer";
    },
    plugins: {
      legend: {
        display: true,
        position: "bottom" as const,
        labels: {
          color: CHART_COLOR.text,
          font: { size: 12 },
          boxWidth: 10,
          boxHeight: 10,
          padding: 12,
          usePointStyle: true,
          pointStyle: "rect",
        },
      },
      title: { display: false },
      // 경기 정보는 아래 카드가 보여주므로 툴팁은 끈다 (모바일에서 손가락에 가려 읽기 어렵다)
      tooltip: { enabled: false },
      selectionGuide: { index: selectedMatch ? selectedIndex : null },
      matchBadges: { badges: matchBadges, selectedIndex: selectedMatch ? selectedIndex : null },
    },
    scales: {
      x: {
        ticks: {
          color: CHART_COLOR.text,
          font: { size: 11 },
          autoSkip: true,
          maxTicksLimit: X_TICK_LIMIT,
          maxRotation: 0,
        },
        grid: { display: false },
      },
      y: {
        min: getYAxisMin([...myValues, ...allValues]),
        max: RATING_MAX,
        ticks: {
          stepSize: 1,
          maxTicksLimit: 6,
          color: CHART_COLOR.text,
          font: { size: 11 },
        },
        grid: { color: CHART_COLOR.grid },
      },
    },
  };
  //!SECTION 상태값 영역

  //SECTION 메서드 영역
  //!SECTION 메서드 영역

  return (
    <PlayersStatsTrendWrapper>
      {/* 통산 기록 */}
      <div className="grid grid-cols-3 gap-2">
        {recordTiles.map((tile) => (
          <div
            key={tile.label}
            className="bg-background-tertiary flex flex-col items-center justify-center gap-1 rounded px-1 py-2"
          >
            <span className="text-yds-c2r text-gray-400">{tile.label}</span>
            <span className="text-yds-b2 font-semibold text-white">{tile.value}</span>
          </div>
        ))}
      </div>

      {/* 평균 평점 — 그래프 두 선의 범례 색과 맞춰 강조 */}
      <div className="grid grid-cols-2 gap-2">
        {ratingTiles.map((tile) => (
          <div key={tile.label} className="bg-background-tertiary flex items-center justify-between rounded px-3 py-2">
            <span className="text-yds-c1m text-gray-400">{tile.label}</span>
            <span className={`text-yds-s2 font-semibold ${tile.highlight ? "text-primary-100" : "text-white"}`}>
              {tile.value}
            </span>
          </div>
        ))}
      </div>

      {/* 통합 평점 그래프 + 선택 경기 카드 */}
      {matches.length === 0 ? (
        <div className="bg-background-tertiary flex h-48 items-center justify-center rounded">
          <p className="text-yds-c1m text-primary-100">출전 기록이 없습니다.</p>
        </div>
      ) : (
        <>
          <div className="bg-background-tertiary flex flex-col gap-2 rounded p-3">
            <div className="h-64 w-full">
              <Line data={chartData} options={chartOptions} plugins={CHART_PLUGINS} />
            </div>
            <p className="text-yds-c2r text-center text-gray-400">그래프를 눌러 경기를 선택하세요</p>
          </div>
          {selectedMatch && <PlayersStatsTrendMatchCard match={selectedMatch} />}
        </>
      )}
    </PlayersStatsTrendWrapper>
  );
};

export default PlayersStatsTrend;
