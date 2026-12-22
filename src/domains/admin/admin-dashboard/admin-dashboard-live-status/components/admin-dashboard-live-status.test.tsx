import AdminDashboardLiveStatus from "./admin-dashboard-live-status";
import AdminDashboardLiveStatusError from "./error/admin-dashboard-live-status-error";
import AdminDashboardLiveStatusSkeleton from "./skeleton/admin-dashboard-live-status-skeleton";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen, waitFor } from "@testing-library/react";
import { HttpResponse, http } from "msw";
import { describe, expect, it } from "vitest";

import { server } from "@shared/mocks/server";
import ReactQueryBoundary from "@shared/provider/react-query-boundary";

const renderComponent = () => {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });

  return render(
    <QueryClientProvider client={queryClient}>
      <ReactQueryBoundary skeleton={<AdminDashboardLiveStatusSkeleton />} errorFallback={AdminDashboardLiveStatusError}>
        <AdminDashboardLiveStatus />
      </ReactQueryBoundary>
    </QueryClientProvider>,
  );
};

describe("AdminDashboardLiveStatus", () => {
  it("라이브 경기가 없으면 대기 중 상태와 다음 예정 경기를 표시한다", async () => {
    renderComponent();

    await waitFor(() => {
      expect(screen.queryByTestId("admin-dashboard-live-status-skeleton")).not.toBeInTheDocument();
    });

    expect(screen.getByText("라이브 평점")).toBeInTheDocument();
    expect(screen.getByText("대기 중")).toBeInTheDocument();
    expect(screen.getByText("바이에른 뮌헨전")).toBeInTheDocument();
  });

  it("라이브 중인 경기가 있으면 LIVE 상태와 상대팀을 표시하고, 2건 이상이면 중복 경고를 노출한다", async () => {
    server.use(
      http.post("*/rest/v1/rpc/get_admin_live_match_status", () =>
        HttpResponse.json([
          {
            live_count: 2,
            live_match_id: "m-1",
            live_opponent_name: "라이프치히",
            live_match_date: "2026-12-22",
            next_match_id: null,
            next_opponent_name: null,
            next_match_date: null,
          },
        ]),
      ),
    );

    renderComponent();

    expect(await screen.findByText("LIVE")).toBeInTheDocument();
    expect(screen.getByText("라이프치히전")).toBeInTheDocument();
    expect(screen.getByText("2건 중복")).toBeInTheDocument();
  });

  it("예정 경기가 없으면 '예정 경기 없음'을 표시한다", async () => {
    server.use(
      http.post("*/rest/v1/rpc/get_admin_live_match_status", () =>
        HttpResponse.json([
          {
            live_count: 0,
            live_match_id: null,
            live_opponent_name: null,
            live_match_date: null,
            next_match_id: null,
            next_opponent_name: null,
            next_match_date: null,
          },
        ]),
      ),
    );

    renderComponent();

    expect(await screen.findByText("예정 경기 없음")).toBeInTheDocument();
  });

  it("RPC 에러 발생 시 에러 폴백을 렌더링한다", async () => {
    server.use(
      http.post("*/rest/v1/rpc/get_admin_live_match_status", () =>
        HttpResponse.json({ message: "error" }, { status: 500 }),
      ),
    );

    renderComponent();

    expect(await screen.findByTestId("admin-dashboard-live-status-error")).toBeInTheDocument();
  });
});
