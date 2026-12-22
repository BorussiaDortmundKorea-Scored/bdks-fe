import AdminDashboardUserSettings from "./admin-dashboard-user-settings";
import AdminDashboardUserSettingsError from "./error/admin-dashboard-user-settings-error";
import AdminDashboardUserSettingsSkeleton from "./skeleton/admin-dashboard-user-settings-skeleton";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { HttpResponse, http } from "msw";
import { describe, expect, it, vi } from "vitest";

import { server } from "@shared/mocks/server";
import ReactQueryBoundary from "@shared/provider/react-query-boundary";

vi.mock("react-chartjs-2", () => ({
  Pie: ({ data }: { data: { labels: string[]; datasets: { data: number[] }[] } }) => (
    <div data-testid="user-settings-pie-chart">
      {data.labels.map((label, idx) => `${label}:${data.datasets[0].data[idx]}`).join(",")}
    </div>
  ),
}));

const renderComponent = () => {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });

  return render(
    <QueryClientProvider client={queryClient}>
      <ReactQueryBoundary
        skeleton={<AdminDashboardUserSettingsSkeleton />}
        errorFallback={AdminDashboardUserSettingsError}
      >
        <AdminDashboardUserSettings />
      </ReactQueryBoundary>
    </QueryClientProvider>,
  );
};

describe("AdminDashboardUserSettings", () => {
  it("PagedCard 3페이지로 이미지 스타일·스포일러 방지·미운영 숨김 파이 차트를 전환한다", async () => {
    renderComponent();

    await waitFor(() => {
      expect(screen.queryByTestId("admin-dashboard-user-settings-skeleton")).not.toBeInTheDocument();
    });

    expect(screen.getByText("유저 설정 현황")).toBeInTheDocument();

    const charts = screen.getAllByTestId("user-settings-pie-chart");
    expect(charts).toHaveLength(3);
    expect(charts[0]).toHaveTextContent("실사 스킨:14,애니메이션 스킨:26");
    expect(charts[1]).toHaveTextContent("스포일러 ON:18,스포일러 OFF:22");
    expect(charts[2]).toHaveTextContent("미운영 숨김 ON:11,미운영 숨김 OFF:29");

    const dots = screen.getAllByRole("tab");
    expect(dots).toHaveLength(3);
    expect(dots[0]).toHaveAttribute("aria-selected", "true");

    fireEvent.click(dots[1]);
    expect(dots[1]).toHaveAttribute("aria-selected", "true");

    fireEvent.click(dots[2]);
    expect(dots[2]).toHaveAttribute("aria-selected", "true");
  });

  it("설정을 변경한 유저가 0명이면 빈 상태 안내 문구를 표시한다", async () => {
    server.use(
      http.post("*/rest/v1/rpc/get_admin_user_settings_stats", () => {
        return HttpResponse.json([
          {
            total_users: 100,
            configured_users: 0,
            anime_count: 0,
            real_count: 0,
            spoiler_prevention_count: 0,
            hide_non_operated_count: 0,
          },
        ]);
      }),
    );

    renderComponent();

    const emptyMessages = await screen.findAllByText("아직 설정을 변경한 유저가 없어요");
    expect(emptyMessages).toHaveLength(3);
    expect(screen.queryByTestId("user-settings-pie-chart")).not.toBeInTheDocument();
  });

  it("RPC 에러 발생 시 에러 폴백을 렌더링한다", async () => {
    server.use(
      http.post("*/rest/v1/rpc/get_admin_user_settings_stats", () => {
        return HttpResponse.json({ message: "error" }, { status: 500 });
      }),
    );

    renderComponent();

    expect(await screen.findByTestId("admin-dashboard-user-settings-error")).toBeInTheDocument();
  });
});
