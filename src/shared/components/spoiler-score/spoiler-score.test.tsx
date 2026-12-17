import SpoilerScore from "./spoiler-score";
import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it } from "vitest";

import { resetUserSettingsForTest, updateUserSettings } from "@shared/stores/user-settings-store";

describe("SpoilerScore", () => {
  afterEach(() => {
    act(() => {
      resetUserSettingsForTest();
    });
  });

  it("스포일러 방지가 꺼져 있으면 스코어를 그대로 노출한다", () => {
    render(
      <SpoilerScore>
        <span>2 : 1</span>
      </SpoilerScore>,
    );

    expect(screen.getByText("2 : 1")).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "스포일러 가림 해제" })).not.toBeInTheDocument();
  });

  it("스포일러 방지가 켜져 있으면 스코어를 가리고 탭 시 공개한다", async () => {
    const user = userEvent.setup();
    updateUserSettings({ spoiler_prevention: true }, { syncToDb: false });

    render(
      <SpoilerScore compact>
        <span>2 : 1</span>
      </SpoilerScore>,
    );

    expect(screen.queryByText("2 : 1")).not.toBeInTheDocument();
    const revealBtn = screen.getByRole("button", { name: "스포일러 가림 해제" });
    expect(revealBtn).toHaveTextContent("스코어 보기");

    await user.click(revealBtn);
    expect(screen.getByText("2 : 1")).toBeInTheDocument();
  });
});
