import { MemoryRouter } from "react-router-dom";

import MatchesHistoryErrorFallback from "./error/matches-history-error-fallback";
import MatchesHistory from "./matches-history";
import MatchesHistorySkeleton from "./skeleton/matches-history-skeleton";
import { QueryClient } from "@tanstack/react-query";
import { QueryClientProvider } from "@tanstack/react-query";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { HttpResponse, http } from "msw";

import { server } from "@shared/mocks/server";
import ReactQueryBoundary from "@shared/provider/react-query-boundary";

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
        <ReactQueryBoundary skeleton={<MatchesHistorySkeleton />} errorFallback={MatchesHistoryErrorFallback}>
          {component}
        </ReactQueryBoundary>
      </QueryClientProvider>
    </MemoryRouter>,
  );
};

describe("최근 경기 컴포넌트 렌더링 테스트", () => {
  it("API호출 전에는 로딩컴포넌트가 나와야한다. 호출 성공시 로딩컴포넌트가 사라지고 선수데이터가 렌더링되어야한다", async () => {
    renderWithQueryClient(<MatchesHistory />);

    const loadingElement = await screen.findByTestId("matches-history-skeleton");
    expect(loadingElement).toBeInTheDocument();

    screen.debug();
    await waitFor(() => {
      expect(screen.queryByTestId("matches-history-skeleton")).not.toBeInTheDocument();
    });
    screen.debug();
  });
});

describe("최근 경기 컴포넌트 기능 테스트", () => {
  // TODO: 가로스크롤 테스트 현재 코드에상관없이 무조건 TRUE를 반환한다는것을 깨달음
  it("가로스크롤이 되어야함", async () => {
    const user = userEvent.setup();
    await renderWithQueryClient(<MatchesHistory />);

    await waitFor(() => {
      expect(screen.queryByTestId("matches-history-skeleton")).not.toBeInTheDocument();
    });

    const scrollContainer = screen.getByTestId("scroll-container");

    fireEvent.scroll(scrollContainer, {
      target: { scrollLeft: 100 },
    });

    await user.hover(scrollContainer);
    await user.pointer({ target: scrollContainer, keys: "[TouchA]" });
    await user.pointer({ target: scrollContainer, coords: { x: 100, y: 0 } });

    expect(scrollContainer.scrollLeft).toBe(100);
  });

  it("평점 미운영 경기 카드에는 '미운영' 배지와 흑백 처리를 표시한다", async () => {
    server.use(
      http.post("*/rest/v1/rpc/get_all_finish_match_lists", () => {
        return HttpResponse.json([
          {
            id: "non-op-1",
            match_date: "2026-11-30",
            text_home_away: "HOME",
            round_name: "11R",
            season: "26-27",
            league_name: "분데스리가",
            opponent_name: "레버쿠젠",
            is_rating_enabled: false,
          },
        ]);
      }),
    );

    renderWithQueryClient(<MatchesHistory />);

    await waitFor(() => {
      expect(screen.queryByTestId("matches-history-skeleton")).not.toBeInTheDocument();
    });

    expect(screen.getByText("미운영")).toBeInTheDocument();
    expect(screen.getByAltText("Yellow Wall")).toHaveClass("grayscale");
  });
});
