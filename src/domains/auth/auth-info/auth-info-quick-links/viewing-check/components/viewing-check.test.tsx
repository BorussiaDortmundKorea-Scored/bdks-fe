import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { act, render, screen, waitFor } from "@testing-library/react";
import { HttpResponse, http } from "msw";

import ViewingCheckErrorFallback from "@auth/auth-info/auth-info-quick-links/viewing-check/components/error/viewing-check-error-fallback";
import ViewingCheckSkeleton from "@auth/auth-info/auth-info-quick-links/viewing-check/components/skeleton/viewing-check-skeleton";
import ViewingCheck from "@auth/auth-info/auth-info-quick-links/viewing-check/components/viewing-check";

import { server } from "@shared/mocks/server";
import ReactQueryBoundary from "@shared/provider/react-query-boundary";
import { resetUserSettingsForTest, updateUserSettings } from "@shared/stores/user-settings-store";

const renderWithQueryClient = () => {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });

  return render(
    <QueryClientProvider client={queryClient}>
      <ReactQueryBoundary skeleton={<ViewingCheckSkeleton />} errorFallback={ViewingCheckErrorFallback}>
        <ViewingCheck />
      </ReactQueryBoundary>
    </QueryClientProvider>,
  );
};

const waitForLoadingComplete = async () => {
  await waitFor(() => {
    expect(screen.queryByTestId("viewing-check-skeleton")).not.toBeInTheDocument();
  });
};

describe("ViewingCheck", () => {
  it("RPC get_viewing_matches 결과를 도감 그리드로 렌더링한다", async () => {
    renderWithQueryClient();
    await waitForLoadingComplete();

    // 도감 그리드가 렌더링되는지 확인
    expect(screen.getByTestId("viewing-check-grid")).toBeInTheDocument();

    // 더미 데이터 기준으로 상대 팀 이름이 노출되는지 확인
    expect(await screen.findByText("유벤투스")).toBeInTheDocument();
    expect(await screen.findByText("RB 라이프치히")).toBeInTheDocument();

    // 직관 띠부띠부씰 헤더가 노출되는지 확인
    expect(screen.getByText("직관 띠부띠부씰")).toBeInTheDocument();

    // 관람 완료된 카드의 "직관" 뱃지 확인
    expect(screen.getByText("직관")).toBeInTheDocument();
  });

  it("평점 미운영 경기는 '미운영' 뱃지로 표시하고 수집 모수(total)에서는 제외한다", async () => {
    server.use(
      http.post("*/rest/v1/rpc/get_viewing_matches", () => {
        return HttpResponse.json([
          {
            id: "1",
            match_date: "2026-11-07",
            home_away: "HOME",
            round_name: "9R",
            competition_name: "분데스리가",
            season: "26-27",
            opponent_team_name: "엘버스베르크",
            opponent_team_logo_image_url: null,
            is_live: false,
            is_rating_enabled: true,
            status: "PAST",
            has_viewing_check: true,
          },
          {
            id: "2",
            match_date: "2026-11-30",
            home_away: "HOME",
            round_name: "11R",
            competition_name: "분데스리가",
            season: "26-27",
            opponent_team_name: "레버쿠젠",
            opponent_team_logo_image_url: null,
            is_live: false,
            is_rating_enabled: false,
            status: "PAST",
            has_viewing_check: false,
          },
        ]);
      }),
    );

    renderWithQueryClient();
    await waitForLoadingComplete();

    expect(screen.getByText("레버쿠젠")).toBeInTheDocument();
    expect(screen.getByText("미운영")).toBeInTheDocument();
    expect(screen.getByText("직관")).toBeInTheDocument();
    // 전체 2경기 중 운영 경기 1경기만 모수로 계산해 "1 / 1" 로 표시된다
    expect(screen.getByText((_, element) => element?.textContent === "1 / 1")).toBeInTheDocument();
  });

  it("미운영 경기 숨기기 설정이 켜져 있으면 평점 미운영 경기를 그리드에서 제외한다", async () => {
    updateUserSettings({ hide_non_operated_matches: true }, { syncToDb: false });
    server.use(
      http.post("*/rest/v1/rpc/get_viewing_matches", () => {
        return HttpResponse.json([
          {
            id: "1",
            match_date: "2026-11-07",
            home_away: "HOME",
            round_name: "9R",
            competition_name: "분데스리가",
            season: "26-27",
            opponent_team_name: "엘버스베르크",
            opponent_team_logo_image_url: null,
            is_live: false,
            is_rating_enabled: true,
            status: "PAST",
            has_viewing_check: true,
          },
          {
            id: "2",
            match_date: "2026-11-30",
            home_away: "HOME",
            round_name: "11R",
            competition_name: "분데스리가",
            season: "26-27",
            opponent_team_name: "레버쿠젠",
            opponent_team_logo_image_url: null,
            is_live: false,
            is_rating_enabled: false,
            status: "PAST",
            has_viewing_check: false,
          },
        ]);
      }),
    );

    try {
      renderWithQueryClient();
      await waitForLoadingComplete();

      expect(screen.getByText("엘버스베르크")).toBeInTheDocument();
      expect(screen.queryByText("레버쿠젠")).not.toBeInTheDocument();
    } finally {
      act(() => {
        resetUserSettingsForTest();
      });
    }
  });

  it("RPC 에러가 발생하면 에러 폴백을 렌더링한다", async () => {
    server.use(
      http.post("*/rest/v1/rpc/get_viewing_matches", () => {
        return HttpResponse.json({ message: "error" }, { status: 500 });
      }),
    );

    renderWithQueryClient();

    expect(await screen.findByTestId("viewing-check-error")).toBeInTheDocument();
  });
});
