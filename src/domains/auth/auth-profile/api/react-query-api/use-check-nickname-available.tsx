import { useMutation } from "@tanstack/react-query";

import { checkNicknameAvailable } from "@auth/auth-profile/api/auth-profile-api";

import { handleSupabaseApiResponse } from "@shared/utils/sentry-utils";

export function useCheckNicknameAvailable() {
  return useMutation({
    mutationFn: async (nickname: string) => {
      const response = await checkNicknameAvailable(nickname);
      return handleSupabaseApiResponse(response);
    },
  });
}
