import { MemoryRouter } from "react-router-dom";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen, waitFor } from "@testing-library/react";
import { HttpResponse, http } from "msw";
import { vi } from "vitest";

import MatchesLastestErrorFallback from "@matches/matches-lastest/components/error/matches-lastest-error-fallback";
import MatchesLastest from "@matches/matches-lastest/components/matches-lastest";
import MatchesLastestSkeleton from "@matches/matches-lastest/components/skeleton/matches-lastest-skeleton";

import { server } from "@shared/mocks/server";
import ReactQueryBoundary from "@shared/provider/react-query-boundary";

vi.mock("@shared/api/config/supabaseClient", () => ({
  supabase: {
    rpc: vi.fn().mockImplementation((functionName: string) => {
      return fetch(`https://dummy.supabase.co/rest/v1/rpc/${functionName}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
      })
        .then((response) => {
          if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
          return response.json();
        })
        .then((data) => ({ data, error: null }));
    }),
    channel: () => ({
      on: () => ({
        on: () => ({
          subscribe: () => ({}),
        }),
      }),
      subscribe: () => ({}),
    }),
    removeChannel: () => {},
  },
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
        <ReactQueryBoundary skeleton={<MatchesLastestSkeleton />} errorFallback={MatchesLastestErrorFallback}>
          {component}
        </ReactQueryBoundary>
      </QueryClientProvider>
    </MemoryRouter>,
  );
};

describe("최근 경기 포메이션 컴포넌트 렌더링 테스트", () => {
  it("API호출 전에는 로딩컴포넌트가 나와야한다. 호출 성공시 데이터가 렌더링되어야한다", async () => {
    renderWithQueryClient(<MatchesLastest />);

    const loadingElement = await screen.findByTestId("matches-lastest-skeleton");
    expect(loadingElement).toBeInTheDocument();

    await waitFor(() => {
      expect(screen.queryByTestId("matches-lastest-skeleton")).not.toBeInTheDocument();
    });

    expect(screen.getByText(/바이에른 뮌헨/)).toBeInTheDocument();
  });

  it("평점 미운영 경기가 최신 경기면 스코어·안내 배너를 띄우고 선수 카드 평점 입력을 비활성화한다", async () => {
    server.use(
      http.post("*/rest/v1/rpc/get_latest_match_information", () => {
        return HttpResponse.json({
          match_id: "match-non-op",
          opponent_name: "레버쿠젠",
          league_name: "분데스리가",
          season: "26-27",
          home_away: "HOME",
          round_name: "11R",
          our_score: 1,
          opponent_score: 2,
          is_rating_enabled: false,
          match_start_time: "2026-11-29T18:30:00Z",
          first_half_end_time: "2026-11-29T19:15:00Z",
          second_half_start_time: "2026-11-29T19:30:00Z",
          second_half_end_time: "2026-11-29T20:15:00Z",
        });
      }),
    );

    renderWithQueryClient(<MatchesLastest />);

    await waitFor(() => {
      expect(screen.queryByTestId("matches-lastest-skeleton")).not.toBeInTheDocument();
    });

    expect(screen.getByText(/레버쿠젠/)).toBeInTheDocument();
    expect(screen.getByText("1 : 2")).toBeInTheDocument();
    expect(screen.getByText(/평점 미운영 경기예요/)).toBeInTheDocument();

    const playerLinks = screen.getAllByRole("link");
    expect(playerLinks.length).toBeGreaterThan(0);
    playerLinks.forEach((link) => {
      expect(link).toHaveAttribute("aria-disabled", "true");
    });
  });

  it("평점 미운영 경기이면서 라인업이 비어 있으면 빈 라인업 안내 문구를 표시한다", async () => {
    server.use(
      http.post("*/rest/v1/rpc/get_latest_match_live_formation", () => {
        return HttpResponse.json([]);
      }),
      http.post("*/rest/v1/rpc/get_latest_match_information", () => {
        return HttpResponse.json({
          match_id: "match-empty",
          opponent_name: "프랑크푸르트",
          league_name: "DFB포칼컵",
          season: "26-27",
          home_away: "AWAY",
          round_name: "16강",
          our_score: 0,
          opponent_score: 0,
          is_rating_enabled: false,
          match_start_time: "2026-12-02T19:45:00Z",
          first_half_end_time: null,
          second_half_start_time: null,
          second_half_end_time: null,
        });
      }),
    );

    renderWithQueryClient(<MatchesLastest />);

    await waitFor(() => {
      expect(screen.queryByTestId("matches-lastest-skeleton")).not.toBeInTheDocument();
    });

    expect(screen.getByText(/평점 미운영 경기예요/)).toBeInTheDocument();
    expect(screen.getByText("아직 라인업이 등록되지 않았어요")).toBeInTheDocument();
  });

  it("API호출 실패시 에러컴포넌트가 나와야한다", async () => {
    server.use(
      http.post("*/rest/v1/rpc/get_latest_match_live_formation", () => {
        return HttpResponse.error();
      }),
      http.post("*/rest/v1/rpc/get_latest_match_information", () => {
        return HttpResponse.error();
      }),
    );

    renderWithQueryClient(<MatchesLastest />);
    const errorElement = await screen.findByTestId("matches-lastest-error-fallback");
    expect(errorElement).toBeInTheDocument();
  });
});
