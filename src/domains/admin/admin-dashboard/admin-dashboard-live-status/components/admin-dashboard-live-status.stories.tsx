import AdminDashboardLiveStatus from "./admin-dashboard-live-status";
import AdminDashboardLiveStatusError from "./error/admin-dashboard-live-status-error";
import AdminDashboardLiveStatusSkeleton from "./skeleton/admin-dashboard-live-status-skeleton";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { HttpResponse, http } from "msw";

import ReactQueryBoundary from "@shared/provider/react-query-boundary";

const meta: Meta<typeof AdminDashboardLiveStatus> = {
  title: "Admin/AdminDashboard/AdminDashboardLiveStatus",
  component: AdminDashboardLiveStatus,
  parameters: {
    layout: "centered",
  },
  decorators: [
    (Story) => {
      const queryClient = new QueryClient({
        defaultOptions: { queries: { retry: false } },
      });
      return (
        <QueryClientProvider client={queryClient}>
          <div className="bg-background-primary h-[120px] w-[360px] p-4">
            <ReactQueryBoundary
              skeleton={<AdminDashboardLiveStatusSkeleton />}
              errorFallback={AdminDashboardLiveStatusError}
            >
              <Story />
            </ReactQueryBoundary>
          </div>
        </QueryClientProvider>
      );
    },
  ],
};

export default meta;

type Story = StoryObj<typeof AdminDashboardLiveStatus>;

export const IdleWithNextMatch: Story = {
  name: "대기 중 (다음 예정 경기 있음)",
};

export const LiveActive: Story = {
  name: "LIVE 진행 중",
  parameters: {
    msw: {
      handlers: [
        http.post("*/rest/v1/rpc/get_admin_live_match_status", () =>
          HttpResponse.json([
            {
              live_count: 1,
              live_match_id: "match-live-1",
              live_opponent_name: "라이프치히",
              live_match_date: "2026-12-22",
              next_match_id: null,
              next_opponent_name: null,
              next_match_date: null,
            },
          ]),
        ),
      ],
    },
  },
};

export const LiveDuplicateWarning: Story = {
  name: "LIVE 중복 경고 (2건 이상)",
  parameters: {
    msw: {
      handlers: [
        http.post("*/rest/v1/rpc/get_admin_live_match_status", () =>
          HttpResponse.json([
            {
              live_count: 2,
              live_match_id: "match-live-1",
              live_opponent_name: "바이에른 뮌헨",
              live_match_date: "2026-12-22",
              next_match_id: null,
              next_opponent_name: null,
              next_match_date: null,
            },
          ]),
        ),
      ],
    },
  },
};

export const IdleNoUpcoming: Story = {
  name: "대기 중 (예정 경기 없음)",
  parameters: {
    msw: {
      handlers: [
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
      ],
    },
  },
};
