/**
 * 작성자: KYD
 * 기능: 관리자 대시보드 유저 설정 현황 RPC MSW 목 핸들러
 */
import { type IAdminUserSettingsStats } from "../api/admin-dashboard-user-settings-api";
import { HttpResponse, http } from "msw";

export const ADMIN_USER_SETTINGS_STATS_MOCK: IAdminUserSettingsStats = {
  total_users: 120,
  configured_users: 40,
  anime_count: 26,
  real_count: 14,
  spoiler_prevention_count: 18,
  hide_non_operated_count: 11,
};

export const AdminDashboardUserSettingsHandlers = [
  http.post("*/rest/v1/rpc/get_admin_user_settings_stats", () => {
    return HttpResponse.json([ADMIN_USER_SETTINGS_STATS_MOCK]);
  }),
];
