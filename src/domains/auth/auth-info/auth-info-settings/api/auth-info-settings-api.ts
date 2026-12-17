/**
 * 작성자: KYD
 * 기능: 유저 개인 환경설정(user_settings) Supabase RPC 호출 API
 * 프로세스 설명: get_my_settings / upsert_my_settings RPC를 callRpc 공통 래퍼로 표준화한다.
 */
import { callRpc } from "@shared/api/call-rpc";
import { supabase } from "@shared/api/config/supabaseClient";
import { type ApiResponse } from "@shared/api/types/api-types";

export type ImageStyleMode = "anime" | "real";

export interface IUserSettingsRow {
  image_style: ImageStyleMode;
  spoiler_prevention: boolean;
  hide_non_operated_matches: boolean;
  updated_at?: string;
}

export interface IUpsertUserSettingsParams {
  image_style?: ImageStyleMode;
  spoiler_prevention?: boolean;
  hide_non_operated_matches?: boolean;
}

export const getMySettings = (): Promise<ApiResponse<IUserSettingsRow[]>> =>
  callRpc<IUserSettingsRow[]>(() => supabase.rpc("get_my_settings"));

export const upsertMySettings = (params: IUpsertUserSettingsParams): Promise<ApiResponse<IUserSettingsRow[]>> =>
  callRpc<IUserSettingsRow[]>(() =>
    supabase.rpc("upsert_my_settings", {
      p_image_style: params.image_style ?? null,
      p_spoiler_prevention: params.spoiler_prevention ?? null,
      p_hide_non_operated_matches: params.hide_non_operated_matches ?? null,
    }),
  );
