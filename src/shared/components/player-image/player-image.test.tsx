import PlayerImage from "./player-image";
import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { resetUserSettingsForTest, updateUserSettings } from "@shared/stores/user-settings-store";

const ANIME_HEAD =
  "https://cbslhrnoayazuoyukqxg.supabase.co/storage/v1/object/public/players/head/head_kobel_anime.png";
const REAL_HEAD = "https://cbslhrnoayazuoyukqxg.supabase.co/storage/v1/object/public/players/head/head_kobel_real.png";
const ANIME_FULL =
  "https://cbslhrnoayazuoyukqxg.supabase.co/storage/v1/object/public/players/full/full_kobel_anime.png";

describe("PlayerImage", () => {
  afterEach(() => {
    act(() => {
      resetUserSettingsForTest();
    });
  });

  it("기본 real 모드에서는 *2 URL을 우선 시도하고, 로드 실패 시 애니메이션 원본으로 자동 폴백한다", () => {
    render(<PlayerImage src={ANIME_HEAD} alt="마르코 로이스" />);

    const img = screen.getByAltText("마르코 로이스");
    expect(img).toHaveAttribute("src", REAL_HEAD);

    fireEvent.error(img);
    expect(img).toHaveAttribute("src", ANIME_HEAD);
  });

  it("anime 모드에서는 원본 URL을 그대로 렌더링한다", () => {
    updateUserSettings({ image_style: "anime" }, { syncToDb: false });
    render(<PlayerImage src={ANIME_HEAD} alt="그레고르 코벨" />);
    expect(screen.getByAltText("그레고르 코벨")).toHaveAttribute("src", ANIME_HEAD);
  });

  it("fallbackSrc가 지정되면 주 이미지 실패 후 보조 이미지로 폴백한다", () => {
    updateUserSettings({ image_style: "anime" }, { syncToDb: false });
    render(<PlayerImage src={ANIME_FULL} fallbackSrc={ANIME_HEAD} alt="그레고르 코벨" />);
    const img = screen.getByAltText("그레고르 코벨");
    expect(img).toHaveAttribute("src", ANIME_FULL);

    fireEvent.error(img);
    expect(img).toHaveAttribute("src", ANIME_HEAD);
  });
});
