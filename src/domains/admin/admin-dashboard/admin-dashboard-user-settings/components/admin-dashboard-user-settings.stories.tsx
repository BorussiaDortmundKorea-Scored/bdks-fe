import AdminDashboardUserSettings from "./admin-dashboard-user-settings";
import AdminDashboardUserSettingsError from "./error/admin-dashboard-user-settings-error";
import AdminDashboardUserSettingsSkeleton from "./skeleton/admin-dashboard-user-settings-skeleton";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { HttpResponse, http } from "msw";

import ReactQueryBoundary from "@shared/provider/react-query-boundary";

const meta: Meta<typeof AdminDashboardUserSettings> = {
  title: "Admin/AdminDashboard/AdminDashboardUserSettings",
  component: AdminDashboardUserSettings,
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
          <div className="bg-background-primary h-[220px] w-[360px] p-4">
            <ReactQueryBoundary
              skeleton={<AdminDashboardUserSettingsSkeleton />}
              errorFallback={AdminDashboardUserSettingsError}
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

type Story = StoryObj<typeof AdminDashboardUserSettings>;

export const Default: Story = {
  name: "기본 (설정 이용 40명)",
};

export const Empty: Story = {
  name: "빈 상태 (출시 직후 0명)",
  parameters: {
    msw: {
      handlers: [
        http.post("*/rest/v1/rpc/get_admin_user_settings_stats", () =>
          HttpResponse.json([
            {
              total_users: 120,
              configured_users: 0,
              anime_count: 0,
              real_count: 0,
              spoiler_prevention_count: 0,
              hide_non_operated_count: 0,
            },
          ]),
        ),
      ],
    },
  },
};

export const HighRealAdoption: Story = {
  name: "실사 선호 우세 (80%)",
  parameters: {
    msw: {
      handlers: [
        http.post("*/rest/v1/rpc/get_admin_user_settings_stats", () =>
          HttpResponse.json([
            {
              total_users: 200,
              configured_users: 100,
              anime_count: 20,
              real_count: 80,
              spoiler_prevention_count: 62,
              hide_non_operated_count: 45,
            },
          ]),
        ),
      ],
    },
  },
};
