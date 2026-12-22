import AuthInfoSettings from "./auth-info-settings";
import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it } from "vitest";

import { DORTMUND_TROPHY_BASE, SUPABASE_STORAGE_URL } from "@shared/constants/supabse-storage";
import { getUserSettings, resetUserSettingsForTest } from "@shared/stores/user-settings-store";

const ANIME_PLAYER_PREVIEW = `${SUPABASE_STORAGE_URL}/players/head/head_brandt_anime.png`;
const REAL_PLAYER_PREVIEW = `${SUPABASE_STORAGE_URL}/players/head/head_brandt_real.png`;
const ANIME_TROPHY_PREVIEW = `${DORTMUND_TROPHY_BASE}/champions_league_anime.png`;
const REAL_TROPHY_PREVIEW = `${DORTMUND_TROPHY_BASE}/champions_league_real.png`;
const ANIME_TEAM_PREVIEW = `${SUPABASE_STORAGE_URL}/clubs/logo_dortmund_anime.png`;
const REAL_TEAM_PREVIEW = `${SUPABASE_STORAGE_URL}/clubs/logo_dortmund_real.png`;

describe("AuthInfoSettings", () => {
  afterEach(() => {
    act(() => {
      resetUserSettingsForTest();
    });
  });

  it("이미지 스타일(애니메이션/실사) 전환 시 선수·트로피·팀 미리보기와 설정값이 즉시 변경된다", async () => {
    const user = userEvent.setup();
    render(<AuthInfoSettings />);

    const animeRadio = screen.getByRole("radio", { name: "애니메이션" });
    const realRadio = screen.getByRole("radio", { name: "실사" });
    const playerImg = screen.getByAltText("선수 이미지 미리보기");
    const trophyImg = screen.getByAltText("트로피 이미지 미리보기");
    const teamImg = screen.getByAltText("팀 이미지 미리보기");

    expect(realRadio).toHaveAttribute("aria-checked", "true");
    expect(playerImg).toHaveAttribute("src", REAL_PLAYER_PREVIEW);
    expect(trophyImg).toHaveAttribute("src", REAL_TROPHY_PREVIEW);
    expect(teamImg).toHaveAttribute("src", REAL_TEAM_PREVIEW);

    await user.click(animeRadio);
    expect(getUserSettings().image_style).toBe("anime");
    expect(animeRadio).toHaveAttribute("aria-checked", "true");
    expect(playerImg).toHaveAttribute("src", ANIME_PLAYER_PREVIEW);
    expect(trophyImg).toHaveAttribute("src", ANIME_TROPHY_PREVIEW);
    expect(teamImg).toHaveAttribute("src", ANIME_TEAM_PREVIEW);
  });

  it("스포일러 방지 및 미운영 경기 숨기기 스위치를 토글하면 스토어에 즉시 반영된다", async () => {
    const user = userEvent.setup();
    render(<AuthInfoSettings />);

    const spoilerSwitch = screen.getByRole("switch", { name: "스포일러 방지" });
    const hideNonOperatedSwitch = screen.getByRole("switch", { name: "미운영 경기 숨기기" });

    expect(spoilerSwitch).not.toBeChecked();
    expect(hideNonOperatedSwitch).not.toBeChecked();

    await user.click(spoilerSwitch);
    expect(spoilerSwitch).toBeChecked();
    expect(getUserSettings().spoiler_prevention).toBe(true);

    await user.click(hideNonOperatedSwitch);
    expect(hideNonOperatedSwitch).toBeChecked();
    expect(getUserSettings().hide_non_operated_matches).toBe(true);
  });
});
