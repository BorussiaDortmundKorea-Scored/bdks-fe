import { callRpc } from "@shared/api/call-rpc";
import { supabase } from "@shared/api/config/supabaseClient";
import { type ApiResponse } from "@shared/api/types/api-types";

export interface IPlayerRatingTrendMatch {
  match_id: string;
  match_date: string;
  text_home_away: string;
  round_name: string | null;
  season: string;
  league_name: string;
  opponent_name: string;
  /** 상대 팀 로고. 로고 미지정 팀은 null */
  opponent_logo_url: string | null;
  our_score: number;
  opponent_score: number;
  goals: number;
  assists: number;
  /** 보루센(본인 포함 전체 회원) 평균. 평가가 없으면 null */
  avg_rating: number | null;
  rating_count: number;
  /** 내가 이 경기에서 남긴 평점들의 평균. 평가하지 않았으면 null */
  my_rating: number | null;
}

export interface IPlayerRatingTrendSummary {
  appearances: number;
  goals: number;
  assists: number;
  avg_rating: number | null;
  my_avg_rating: number | null;
  rating_count: number;
}

export interface IPlayerRatingTrendResponse {
  summary: IPlayerRatingTrendSummary;
  /** 출전 경기(벤치 미출전·진행 중 경기 제외), 날짜 오름차순 */
  matches: IPlayerRatingTrendMatch[];
}

export interface IGetPlayerRatingTrendRequest {
  player_id: string;
  user_id: string;
}

export const getPlayerRatingTrend = async (
  request: IGetPlayerRatingTrendRequest,
): Promise<ApiResponse<IPlayerRatingTrendResponse>> =>
  callRpc<IPlayerRatingTrendResponse>(() =>
    supabase.rpc("get_player_rating_trend", {
      player_id_param: request.player_id,
      user_id_param: request.user_id,
    }),
  );
