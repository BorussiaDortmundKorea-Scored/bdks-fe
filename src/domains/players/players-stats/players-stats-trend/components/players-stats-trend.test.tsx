import { MemoryRouter } from "react-router-dom";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { HttpResponse, http } from "msw";
import { vi } from "vitest";

import PlayersStatsTrendErrorFallback from "@players/players-stats/players-stats-trend/components/error/players-stats-trend-error-fallback";
import PlayersStatsTrend from "@players/players-stats/players-stats-trend/components/players-stats-trend";
import PlayersStatsTrendSkeleton from "@players/players-stats/players-stats-trend/components/skeleton/players-stats-trend-skeleton";

import { getAnonymousUserAuthMock } from "@shared/mocks/constants/user-mock-data";
import { server } from "@shared/mocks/server";
import ReactQueryBoundary from "@shared/provider/react-query-boundary";

const mockUseAuth = vi.fn();

/**
 * jsdom 에는 canvas 가 없어 Chart.js 가 다시 그릴 때 에러가 난다.
 * 차트 대신 x축 라벨마다 버튼을 그리고, 누르면 차트가 넘겨주는 onClick 을 그대로 호출해 선택 동작을 검증한다.
 */
vi.mock("react-chartjs-2", () => ({
  Line: ({
    data,
    options,
  }: {
    data: { labels: string[] };
    options: { onClick: (event: { x: number }, elements: unknown[], chart: unknown) => void };
  }) => (
    <div data-testid="players-stats-trend-chart">
      {data.labels.map((label, index) => (
        <button
          key={label}
          type="button"
          onClick={() =>
            // 실제 차트처럼 누른 x 좌표만 넘기고, x 스케일이 그 좌표를 경기 순서로 바꿔준다
            options.onClick({ x: index }, [], { scales: { x: { getValueForPixel: (x: number) => x } } })
          }
        >
          {label}
        </button>
      ))}
    </div>
  ),
}));

vi.mock("@auth/contexts/AuthContext", () => ({
  useAuth: () => mockUseAuth(),
}));

const renderWithQueryClient = (component: React.ReactElement) => {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        retry: false,
      },
    },
  });
  return render(
    <MemoryRouter>
      <QueryClientProvider client={queryClient}>
        <ReactQueryBoundary skeleton={<PlayersStatsTrendSkeleton />} errorFallback={PlayersStatsTrendErrorFallback}>
          {component}
        </ReactQueryBoundary>
      </QueryClientProvider>
    </MemoryRouter>,
  );
};

describe("선수 통합 평점 추이 컴포넌트 렌더링 테스트", () => {
  beforeEach(() => {
    mockUseAuth.mockReturnValue(getAnonymousUserAuthMock());
  });

  it("API호출 전에는 로딩컴포넌트가 나와야한다. 호출 성공시 통산 요약이 렌더링되어야한다", async () => {
    renderWithQueryClient(<PlayersStatsTrend playerId="player-123" />);

    expect(await screen.findByTestId("players-stats-trend-skeleton")).toBeInTheDocument();

    await waitFor(() => {
      expect(screen.queryByTestId("players-stats-trend-skeleton")).not.toBeInTheDocument();
    });

    expect(screen.getByText("12경기")).toBeInTheDocument();
    expect(screen.getByText("7.2")).toBeInTheDocument();
    expect(screen.getByText("6.9")).toBeInTheDocument();
  });

  it("기간 토글 없이 항상 전체 경기를 그리고, 기본으로 가장 최근 경기 카드를 보여준다", async () => {
    renderWithQueryClient(<PlayersStatsTrend playerId="player-123" />);

    const card = await screen.findByTestId("players-stats-trend-match-card");
    expect(card).toHaveAccessibleName(/아우크스부르크/);
    expect(screen.getByText("4 - 2")).toBeInTheDocument();
    expect(screen.queryByRole("radiogroup")).not.toBeInTheDocument();
    // 목업 12경기가 모두 x축에 있다 (첫 경기 08.30 ~ 마지막 11.15)
    expect(screen.getByTestId("players-stats-trend-chart").querySelectorAll("button")).toHaveLength(12);
    expect(screen.getByRole("button", { name: "08.30" })).toBeInTheDocument();
  });

  it("그래프에서 경기를 누르면 아래 카드가 그 경기로 바뀐다", async () => {
    renderWithQueryClient(<PlayersStatsTrend playerId="player-123" />);

    await userEvent.click(await screen.findByRole("button", { name: "10.18" }));

    const card = screen.getByTestId("players-stats-trend-match-card");
    expect(card).toHaveAccessibleName(/바이에른 뮌헨/);
    expect(screen.getByText("1 - 1")).toBeInTheDocument();
    expect(screen.getByText("무")).toBeInTheDocument();
  });

  it("평점이 0건인 경기(점이 없는 경기)도 눌러서 선택할 수 있다", async () => {
    renderWithQueryClient(<PlayersStatsTrend playerId="player-123" />);

    // 11.01 묀헨글라드바흐전은 목업에서 내 평점·보루센 평점이 모두 없다
    await userEvent.click(await screen.findByRole("button", { name: "11.01" }));

    expect(screen.getByTestId("players-stats-trend-match-card")).toHaveAccessibleName(/묀헨글라드바흐/);
  });

  it("로고가 없는 팀은 카드에서 첫 글자로 대신한다", async () => {
    server.use(
      http.post("*/rest/v1/rpc/get_player_rating_trend", () =>
        HttpResponse.json({
          summary: { appearances: 1, goals: 0, assists: 0, avg_rating: 7, my_avg_rating: null, rating_count: 3 },
          matches: [
            {
              match_id: "m1",
              match_date: "2026-09-12",
              text_home_away: "HOME",
              round_name: "3R",
              season: "26-27",
              league_name: "분데스리가",
              opponent_name: "파더보른",
              opponent_logo_url: null,
              our_score: 3,
              opponent_score: 0,
              goals: 0,
              assists: 0,
              avg_rating: 7,
              rating_count: 3,
              my_rating: null,
            },
          ],
        }),
      ),
    );

    renderWithQueryClient(<PlayersStatsTrend playerId="player-123" />);

    await screen.findByTestId("players-stats-trend-match-card");
    expect(screen.getByText("파")).toBeInTheDocument();
  });

  it("출전 경기가 없으면 안내 메시지와 '-' 평균이 나와야한다", async () => {
    server.use(
      http.post("*/rest/v1/rpc/get_player_rating_trend", () =>
        HttpResponse.json({
          summary: { appearances: 0, goals: 0, assists: 0, avg_rating: null, my_avg_rating: null, rating_count: 0 },
          matches: [],
        }),
      ),
    );

    renderWithQueryClient(<PlayersStatsTrend playerId="player-123" />);

    expect(await screen.findByText("출전 기록이 없습니다.")).toBeInTheDocument();
    expect(screen.getAllByText("-")).toHaveLength(2);
  });

  it("API호출 실패시 에러컴포넌트가 나와야한다", async () => {
    server.use(http.post("*/rest/v1/rpc/get_player_rating_trend", () => HttpResponse.error()));

    renderWithQueryClient(<PlayersStatsTrend playerId="player-123" />);

    expect(await screen.findByTestId("players-stats-trend-error")).toBeInTheDocument();
  });
});
