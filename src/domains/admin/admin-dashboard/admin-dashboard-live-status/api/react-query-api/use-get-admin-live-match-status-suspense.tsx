/**
 * 작성자: KYD
 * 기능: 관리자 대시보드 - 라이브 평점 상태 조회 Suspense 훅
 */
import { type IAdminLiveMatchStatus, getAdminLiveMatchStatus } from "../admin-dashboard-live-status-api";
import { ADMIN_DASHBOARD_LIVE_STATUS_QUERY_KEYS } from "./admin-dashboard-live-status-query-keys";
import { useSuspenseQuery } from "@tanstack/react-query";

import { TIME_UNIT } from "@shared/constants/time-unit";

const EMPTY_LIVE_STATUS: IAdminLiveMatchStatus = {
  live_count: 0,
  live_match_id: null,
  live_opponent_name: null,
  live_match_date: null,
  next_match_id: null,
  next_opponent_name: null,
  next_match_date: null,
};

export const useGetAdminLiveMatchStatusSuspense = () => {
  return useSuspenseQuery({
    queryKey: ADMIN_DASHBOARD_LIVE_STATUS_QUERY_KEYS.ALL,
    queryFn: async () => {
      const response = await getAdminLiveMatchStatus();
      if (response.error) {
        throw new Error(response.error.message || "라이브 평점 상태를 불러오지 못했습니다.");
      }
      const row = Array.isArray(response.data) ? response.data[0] : response.data;
      if (!row) return EMPTY_LIVE_STATUS;
      return {
        live_count: Number(row.live_count ?? 0),
        live_match_id: row.live_match_id ?? null,
        live_opponent_name: row.live_opponent_name ?? null,
        live_match_date: row.live_match_date ?? null,
        next_match_id: row.next_match_id ?? null,
        next_opponent_name: row.next_opponent_name ?? null,
        next_match_date: row.next_match_date ?? null,
      };
    },
    staleTime: TIME_UNIT.ONE_MINUTE,
    gcTime: TIME_UNIT.ONE_MINUTE * 5,
  });
};
