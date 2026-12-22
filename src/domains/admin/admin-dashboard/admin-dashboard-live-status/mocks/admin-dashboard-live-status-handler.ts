/**
 * 작성자: KYD
 * 기능: 관리자 대시보드 - 라이브 평점 상태 MSW 목 핸들러
 */
import type { IAdminLiveMatchStatus } from "../api/admin-dashboard-live-status-api";
import { HttpResponse, http } from "msw";

export const ADMIN_LIVE_MATCH_STATUS_MOCK: IAdminLiveMatchStatus = {
  live_count: 0,
  live_match_id: null,
  live_opponent_name: null,
  live_match_date: null,
  next_match_id: "match-next-1",
  next_opponent_name: "바이에른 뮌헨",
  next_match_date: "2026-12-27",
};

export const AdminDashboardLiveStatusHandlers = [
  http.post("*/rest/v1/rpc/get_admin_live_match_status", () => {
    return HttpResponse.json([ADMIN_LIVE_MATCH_STATUS_MOCK]);
  }),
];
