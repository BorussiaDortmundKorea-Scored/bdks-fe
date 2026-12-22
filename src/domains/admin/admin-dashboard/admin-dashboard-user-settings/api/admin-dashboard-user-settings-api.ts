/**
 * 작성자: KYD
 * 기능: 관리자 대시보드 - 유저 개인 환경설정 집계 RPC 호출 API
 * 프로세스 설명: get_admin_user_settings_stats RPC를 callRpc로 호출해 단일 집계 행을 반환한다.
 */
import { callRpc } from "@shared/api/call-rpc";
import { supabase } from "@shared/api/config/supabaseClient";
import { type ApiResponse } from "@shared/api/types/api-types";

export interface IAdminUserSettingsStats {
  total_users: number;
  configured_users: number;
  anime_count: number;
  real_count: number;
  spoiler_prevention_count: number;
  hide_non_operated_count: number;
}

export const getAdminUserSettingsStats = (): Promise<ApiResponse<IAdminUserSettingsStats[]>> =>
  callRpc<IAdminUserSettingsStats[]>(() => supabase.rpc("get_admin_user_settings_stats"));
