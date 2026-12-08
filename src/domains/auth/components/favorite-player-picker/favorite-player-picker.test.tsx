import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { type IPlayer } from "@admin/admin-player/api/admin-player-api";

import FavoritePlayerPicker from "@auth/components/favorite-player-picker/favorite-player-picker";

const MOCK_PLAYERS: IPlayer[] = [
  {
    id: "p-1",
    name: "Gregor Kobel",
    korean_name: "그레고르 코벨",
    jersey_number: 1,
    nationality: "스위스",
    head_profile_image_url: "https://example.test/kobel.png",
    full_profile_image_url: null,
    is_current_squad: true,
    created_at: null,
    updated_at: null,
  },
  {
    id: "p-2",
    name: "Marco Reus",
    korean_name: "마르코 로이스",
    jersey_number: 11,
    nationality: "독일",
    head_profile_image_url: "https://example.test/reus.jpg",
    full_profile_image_url: null,
    is_current_squad: false,
    created_at: null,
    updated_at: null,
  },
  {
    id: "p-3",
    name: "Mats Hummels",
    korean_name: "마츠 훔멜스",
    jersey_number: 15,
    nationality: "독일",
    head_profile_image_url: "https://example.test/hummels.png",
    full_profile_image_url: null,
    is_current_squad: false,
    created_at: null,
    updated_at: null,
  },
];

describe("FavoritePlayerPicker", () => {
  it("선수 이미지 카드를 클릭하면 선택 콜백이 호출되고, 다시 누르면 선택 해제된다", () => {
    const onSelect = vi.fn();
    const { rerender } = render(
      <FavoritePlayerPicker players={MOCK_PLAYERS} selectedPlayerId={undefined} onSelect={onSelect} />,
    );

    const reusCard = screen.getByRole("button", { name: "마르코 로이스 선택" });
    expect(reusCard).toHaveAttribute("aria-pressed", "false");

    fireEvent.click(reusCard);
    expect(onSelect).toHaveBeenCalledWith("p-2");

    rerender(<FavoritePlayerPicker players={MOCK_PLAYERS} selectedPlayerId="p-2" onSelect={onSelect} />);
    expect(screen.getByRole("button", { name: "마르코 로이스 선택" })).toHaveAttribute("aria-pressed", "true");
    expect(screen.queryByTestId("selected-favorite-player")).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "마르코 로이스 선택" }));
    expect(onSelect).toHaveBeenCalledWith(undefined);
  });

  it("현역 / 역대 필터 탭(yd-ui Tabs)과 이름·등번호 검색(yd-ui Input)이 동작한다", () => {
    render(<FavoritePlayerPicker players={MOCK_PLAYERS} selectedPlayerId={undefined} onSelect={vi.fn()} />);

    const grid = screen.getByTestId("favorite-player-grid");
    expect(within(grid).getAllByRole("button")).toHaveLength(3);

    fireEvent.click(screen.getByRole("radio", { name: /역대/ }));
    expect(within(grid).getAllByRole("button")).toHaveLength(2);
    expect(within(grid).queryByRole("button", { name: "그레고르 코벨 선택" })).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("radio", { name: /전체/ }));
    const searchInput = screen.getByLabelText("선수 이름 또는 등번호 검색");
    fireEvent.change(searchInput, { target: { value: "15" } });
    expect(within(grid).getAllByRole("button")).toHaveLength(1);
    const hummelsButton = within(grid).getByRole("button", { name: "마츠 훔멜스 선택" });
    expect(hummelsButton).toHaveTextContent("NO.15");
    expect(hummelsButton).toHaveTextContent("마츠");
    expect(hummelsButton).toHaveTextContent("훔멜스");
  });

  it("검색 결과가 없으면 빈 안내 문구를 보여준다", () => {
    render(<FavoritePlayerPicker players={MOCK_PLAYERS} selectedPlayerId={undefined} onSelect={vi.fn()} />);

    fireEvent.change(screen.getByLabelText("선수 이름 또는 등번호 검색"), { target: { value: "없는선수" } });
    expect(screen.getByText("검색 결과가 없어요")).toBeInTheDocument();
  });
});
