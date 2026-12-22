import {
  DEFAULT_USER_SETTINGS,
  USER_SETTINGS_STORAGE_KEY,
  getUserSettings,
  resetUserSettingsForTest,
  resolveImageStyleUrl,
  setUserSettingsAuthenticated,
  syncUserSettingsFromDb,
  toRealImageUrl,
  updateUserSettings,
} from "./user-settings-store";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const getMySettingsMock = vi.fn();
const upsertMySettingsMock = vi.fn();

vi.mock("@auth/auth-info/auth-info-settings/api/auth-info-settings-api", () => ({
  getMySettings: () => getMySettingsMock(),
  upsertMySettings: (params: unknown) => upsertMySettingsMock(params),
}));

describe("user-settings-store", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    resetUserSettingsForTest();
  });

  afterEach(() => {
    resetUserSettingsForTest();
  });

  it("초기 상태는 기본 설정값을 반환한다", () => {
    expect(getUserSettings()).toEqual(DEFAULT_USER_SETTINGS);
  });

  it("설정 변경 시 localStorage에 즉시 저장하고, 비로그인 상태에서는 DB API를 호출하지 않는다", () => {
    updateUserSettings({ image_style: "anime", spoiler_prevention: true });

    expect(getUserSettings()).toEqual({
      image_style: "anime",
      spoiler_prevention: true,
      hide_non_operated_matches: false,
    });
    expect(JSON.parse(window.localStorage.getItem(USER_SETTINGS_STORAGE_KEY) ?? "{}")).toEqual({
      image_style: "anime",
      spoiler_prevention: true,
      hide_non_operated_matches: false,
    });
    expect(upsertMySettingsMock).not.toHaveBeenCalled();
  });

  it("로그인 상태에서는 설정 변경 시 upsertMySettings API를 호출한다", () => {
    upsertMySettingsMock.mockResolvedValue({ data: [], error: null });
    setUserSettingsAuthenticated(true);

    updateUserSettings({ hide_non_operated_matches: true });

    expect(upsertMySettingsMock).toHaveBeenCalledWith({ hide_non_operated_matches: true });
  });

  it("syncUserSettingsFromDb는 getMySettings 응답을 상태와 localStorage에 반영한다", async () => {
    getMySettingsMock.mockResolvedValue({
      data: [
        {
          image_style: "real",
          spoiler_prevention: true,
          hide_non_operated_matches: true,
        },
      ],
      error: null,
    });

    const synced = await syncUserSettingsFromDb();

    expect(getMySettingsMock).toHaveBeenCalledTimes(1);
    expect(synced).toEqual({
      image_style: "real",
      spoiler_prevention: true,
      hide_non_operated_matches: true,
    });
    expect(getUserSettings()).toEqual(synced);
  });

  it("players/{head,full}, dortmund/trophy, clubs 경로를 *_real 실사 URL로 변환한다", () => {
    expect(
      toRealImageUrl(
        "https://cbslhrnoayazuoyukqxg.supabase.co/storage/v1/object/public/players/head/head_kobel_anime.png",
      ),
    ).toBe("https://cbslhrnoayazuoyukqxg.supabase.co/storage/v1/object/public/players/head/head_kobel_real.png");

    expect(
      toRealImageUrl(
        "https://abxgeyabzwzrorecsjcd.supabase.co/storage/v1/object/public/players/full/full_gross_anime.png?v=1",
      ),
    ).toBe("https://abxgeyabzwzrorecsjcd.supabase.co/storage/v1/object/public/players/full/full_gross_real.png?v=1");

    expect(
      toRealImageUrl(
        "https://cbslhrnoayazuoyukqxg.supabase.co/storage/v1/object/public/dortmund/trophy/champions_league_anime.png",
      ),
    ).toBe(
      "https://cbslhrnoayazuoyukqxg.supabase.co/storage/v1/object/public/dortmund/trophy/champions_league_real.png",
    );

    expect(
      toRealImageUrl("https://cbslhrnoayazuoyukqxg.supabase.co/storage/v1/object/public/clubs/logo_dortmund_anime.png"),
    ).toBe("https://cbslhrnoayazuoyukqxg.supabase.co/storage/v1/object/public/clubs/logo_dortmund_real.png");
  });

  it("이미 _real 로 끝나거나 대상 경로가 아닌 URL은 그대로 유지한다", () => {
    expect(
      toRealImageUrl(
        "https://cbslhrnoayazuoyukqxg.supabase.co/storage/v1/object/public/players/head/head_kobel_real.png",
      ),
    ).toBe("https://cbslhrnoayazuoyukqxg.supabase.co/storage/v1/object/public/players/head/head_kobel_real.png");
    expect(toRealImageUrl("https://example.com/avatar.png")).toBe("https://example.com/avatar.png");

    const url = "https://cbslhrnoayazuoyukqxg.supabase.co/storage/v1/object/public/players/head/head_brandt_anime.png";
    expect(resolveImageStyleUrl(url, "anime")).toBe(url);
    expect(resolveImageStyleUrl(url, "real")).toBe(
      "https://cbslhrnoayazuoyukqxg.supabase.co/storage/v1/object/public/players/head/head_brandt_real.png",
    );
    expect(resolveImageStyleUrl(null, "real")).toBeUndefined();
  });
});
