import PlayerAvatar from "./player-avatar";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

describe("PlayerAvatar 렌더링 테스트", () => {
  it("이미지가 있으면 원형 띠 안에 선수 이미지를 그린다", () => {
    render(<PlayerAvatar src="https://example.test/kobel.png" alt="그레고르 코벨" />);

    const img = screen.getByRole("img", { name: "그레고르 코벨" });
    expect(img).toHaveAttribute("src", "https://example.test/kobel.png");
    expect(img.parentElement).toHaveClass("rounded-full", "ring-2");
  });

  it("이미지가 없으면 사람 아이콘으로 대신하고 띠는 그대로 둔다", () => {
    const { container } = render(<PlayerAvatar src={null} alt="선수 없음" size="lg" />);

    expect(container.querySelector("img")).toBeNull();
    expect(container.firstChild).toHaveClass("rounded-full", "ring-2", "h-20", "w-20");
  });
});
