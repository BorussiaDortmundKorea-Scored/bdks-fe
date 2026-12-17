/**
 * 작성자: KYD
 * 기능: 유저 개인 환경설정 RPC MSW 목 핸들러 (get_my_settings / upsert_my_settings)
 */
import { HttpResponse, http } from "msw";

import { type IUserSettingsRow } from "@auth/auth-info/auth-info-settings/api/auth-info-settings-api";

export const AUTH_INFO_SETTINGS_MOCK_ROW: IUserSettingsRow = {
  image_style: "anime",
  spoiler_prevention: false,
  hide_non_operated_matches: false,
  updated_at: "2026-12-16T00:00:00.000Z",
};

export const AuthInfoSettingsHandlers = [
  http.post("*/rest/v1/rpc/get_my_settings", () => {
    return HttpResponse.json([AUTH_INFO_SETTINGS_MOCK_ROW]);
  }),

  http.post("*/rest/v1/rpc/upsert_my_settings", async ({ request }) => {
    const body = (await request.json().catch(() => ({}))) as {
      p_image_style?: "anime" | "real" | null;
      p_spoiler_prevention?: boolean | null;
      p_hide_non_operated_matches?: boolean | null;
    };

    return HttpResponse.json([
      {
        image_style: body.p_image_style ?? AUTH_INFO_SETTINGS_MOCK_ROW.image_style,
        spoiler_prevention: body.p_spoiler_prevention ?? AUTH_INFO_SETTINGS_MOCK_ROW.spoiler_prevention,
        hide_non_operated_matches:
          body.p_hide_non_operated_matches ?? AUTH_INFO_SETTINGS_MOCK_ROW.hide_non_operated_matches,
        updated_at: new Date().toISOString(),
      },
    ]);
  }),
];
