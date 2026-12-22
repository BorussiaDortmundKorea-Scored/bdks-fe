/**
 * 작성자: KYD
 * 기능: 관리자 대시보드 - 유저 설정 통계 Suspense 조회 훅
 */
import { type IAdminUserSettingsStats, getAdminUserSettingsStats } from "../admin-dashboard-user-settings-api";
import { ADMIN_DASHBOARD_USER_SETTINGS_QUERY_KEYS } from "./admin-dashboard-user-settings-query-keys";
import { useSuspenseQuery } from "@tanstack/react-query";

import { TIME_UNIT } from "@shared/constants/time-unit";

const EMPTY_STATS: IAdminUserSettingsStats = {
  total_users: 0,
  configured_users: 0,
  anime_count: 0,
  real_count: 0,
  spoiler_prevention_count: 0,
  hide_non_operated_count: 0,
};

export const useGetAdminUserSettingsStatsSuspense = () => {
  const { data } = useSuspenseQuery({
    queryKey: ADMIN_DASHBOARD_USER_SETTINGS_QUERY_KEYS.STATS,
    queryFn: async () => {
      const response = await getAdminUserSettingsStats();
      if (response.error) {
        throw response.error;
      }
      const row = Array.isArray(response.data) ? response.data[0] : response.data;
      if (!row) return EMPTY_STATS;

      return {
        total_users: Number(row.total_users ?? 0),
        configured_users: Number(row.configured_users ?? 0),
        anime_count: Number(row.anime_count ?? 0),
        real_count: Number(row.real_count ?? 0),
        spoiler_prevention_count: Number(row.spoiler_prevention_count ?? 0),
        hide_non_operated_count: Number(row.hide_non_operated_count ?? 0),
      };
    },
    staleTime: TIME_UNIT.ONE_MINUTE * 5,
    gcTime: TIME_UNIT.ONE_MINUTE * 10,
  });

  return { data };
};
