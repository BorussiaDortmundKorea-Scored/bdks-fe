// src/domains/auth/auth-profile/api/auth-profile-api.ts
import { callRpc } from "@shared/api/call-rpc";
import { supabase } from "@shared/api/config/supabaseClient";
import { type ApiResponse } from "@shared/api/types/api-types";
import { type IProfileEntity } from "@shared/types/entities/profile.entity";

export type IProfile = IProfileEntity;

export type ICreateProfileRequest = Pick<IProfileEntity, "nickname"> & Partial<Pick<IProfileEntity, "favorite_player">>;

// 프로필 생성
export const createProfile = async (profile: ICreateProfileRequest): Promise<ApiResponse<IProfile>> =>
  callRpc<IProfile>(() =>
    supabase.rpc("insert_auth_profile", {
      profile_nickname: profile.nickname,
      profile_favorite_player: profile.favorite_player, // 🔥 변경됨
    }),
  );

// 닉네임 중복 및 유효성 사전 확인 (Funnel Step 1 -> Step 2 진입 시점)
export const checkNicknameAvailable = async (nickname: string): Promise<ApiResponse<boolean>> =>
  callRpc<boolean>(() =>
    supabase.rpc("check_nickname_available", {
      p_nickname: nickname,
    }),
  );
