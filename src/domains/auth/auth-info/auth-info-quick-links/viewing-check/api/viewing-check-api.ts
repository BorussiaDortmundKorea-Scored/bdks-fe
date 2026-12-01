import { callRpc } from "@shared/api/call-rpc";
import { supabase } from "@shared/api/config/supabaseClient";
import { type ApiResponse } from "@shared/api/types/api-types";
import { type HomeAway } from "@shared/types/match.types";

export type ViewingMatchStatus = "PAST" | "TODAY";

export interface IViewingMatch {
  id: string;
  match_date: string;
  home_away: HomeAway;
  round_name: string | null;
  competition_name: string;
  season: string;
  opponent_team_name: string;
  opponent_team_logo_image_url: string | null;
  is_live: boolean;
  /** 평점 운영 여부. false면 운영자가 실시간 평점을 열지 않은 경기 */
  is_rating_enabled?: boolean;
  status: ViewingMatchStatus;
  /** 지난 경기 관람체크 여부. true: 관람완료, false: 미관람 */
  has_viewing_check: boolean;
}

export const getViewingMatches = async (): Promise<ApiResponse<IViewingMatch[]>> =>
  callRpc<IViewingMatch[]>(() => supabase.rpc("get_viewing_matches"));
