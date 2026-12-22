/**
 * 작성자: KYD
 * 기능: 관리자 대시보드 - 라이브 평점 상태 조회 API (RPC get_admin_live_match_status)
 * 프로세스 설명: 현재 is_live = true 경기 수·상대팀과 다음 예정 경기 일정을 단일 집계 행으로 조회한다.
 */
import { callRpc } from "@shared/api/call-rpc";
import { supabase } from "@shared/api/config/supabaseClient";
import { type ApiResponse } from "@shared/api/types/api-types";

export interface IAdminLiveMatchStatus {
  live_count: number;
  live_match_id: string | null;
  live_opponent_name: string | null;
  live_match_date: string | null;
  next_match_id: string | null;
  next_opponent_name: string | null;
  next_match_date: string | null;
}

export const getAdminLiveMatchStatus = (): Promise<ApiResponse<IAdminLiveMatchStatus[]>> =>
  callRpc<IAdminLiveMatchStatus[]>(() => supabase.rpc("get_admin_live_match_status"));
