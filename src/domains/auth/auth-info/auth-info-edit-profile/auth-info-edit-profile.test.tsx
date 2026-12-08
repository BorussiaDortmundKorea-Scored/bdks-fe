import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { OverlayProvider } from "@youngduck/yd-ui/Overlays";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { type IPlayer } from "@admin/admin-player/api/admin-player-api";

import AuthInfoEditProfile from "@auth/auth-info/auth-info-edit-profile/auth-info-edit-profile";

const mockUpdateProfile = vi.fn();

const MOCK_PLAYERS: IPlayer[] = [
  {
    id: "p-kobel",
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
    id: "p-reus",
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
];

vi.mock("@auth/contexts/AuthContext", () => ({
  useAuth: () => ({
    profile: {
      id: "u-1",
      nickname: "기존닉네임",
      favorite_player: "p-kobel",
    },
  }),
}));

vi.mock("@admin/admin-player/api/react-query-api/use-get-all-players-suspense", () => ({
  useGetAllPlayersSuspense: () => ({ data: MOCK_PLAYERS }),
}));

vi.mock("@auth/auth-info/auth-info-edit-profile/api/react-query-api/use-update-profile", () => ({
  useUpdateProfile: () => ({
    mutateAsync: mockUpdateProfile,
    isPending: false,
  }),
}));

const renderWithOverlay = () =>
  render(
    <OverlayProvider>
      <AuthInfoEditProfile />
    </OverlayProvider>,
  );

describe("AuthInfoEditProfile (Option A: Modal 기반 최애 선수 변경)", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("기존 닉네임과 현재 최애 선수 카드를 표시한다", () => {
    renderWithOverlay();

    expect(screen.getByPlaceholderText("닉네임을 입력하세요")).toHaveValue("기존닉네임");
    expect(screen.getByText("그레고르 코벨")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "변경" })).toBeInTheDocument();
  });

  it("변경 버튼 클릭 시 모달이 열리고, 선수를 선택 완료하면 카드가 갱신된 뒤 수정 제출에 반영된다", async () => {
    mockUpdateProfile.mockResolvedValueOnce({ id: "u-1", nickname: "새닉네임", favorite_player: "p-reus" });
    renderWithOverlay();

    fireEvent.change(screen.getByPlaceholderText("닉네임을 입력하세요"), { target: { value: "  새닉네임  " } });
    fireEvent.click(screen.getByRole("button", { name: "변경" }));

    expect(await screen.findByText("최애 선수 선택")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "마르코 로이스 선택" }));
    fireEvent.click(screen.getByRole("button", { name: "선택 완료" }));

    await waitFor(() => {
      expect(screen.queryByText("최애 선수 선택")).not.toBeInTheDocument();
    });
    expect(screen.getByText("마르코 로이스")).toBeInTheDocument();
    expect(screen.getByText("NO.11")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "프로필 수정" }));
    await waitFor(() => {
      expect(mockUpdateProfile).toHaveBeenCalledWith({
        nickname: "새닉네임",
        favorite_player: "p-reus",
      });
    });
  });

  it("최애 선수 해제 버튼 클릭 시 선택이 비워지고 favorite_player가 undefined로 제출된다", async () => {
    mockUpdateProfile.mockResolvedValueOnce({ id: "u-1", nickname: "기존닉네임", favorite_player: null });
    renderWithOverlay();

    fireEvent.click(screen.getByRole("button", { name: "최애 선수 해제" }));
    expect(screen.getByText("선택된 선수 없음")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "선택" })).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "프로필 수정" }));
    await waitFor(() => {
      expect(mockUpdateProfile).toHaveBeenCalledWith({
        nickname: "기존닉네임",
        favorite_player: undefined,
      });
    });
  });
});
