import { useState } from "react";
import { MemoryRouter } from "react-router-dom";

import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { type IPlayer } from "@admin/admin-player/api/admin-player-api";

import AuthProfile, { type OnboardingStep } from "@auth/auth-profile/components/auth-profile";

import { RpcError } from "@shared/api/rpc-error";
import { type PostgrestError } from "@shared/api/types/api-types";
import { BackButton } from "@shared/components/layout/header/buttons";
import Header from "@shared/components/layout/header/header";

const makeNicknameDuplicatedError = () =>
  new RpcError({
    name: "PostgrestError",
    code: "PT409",
    details: "",
    hint: "이미 등록된 닉네임이에요",
    message: "NICKNAME_DUPLICATED",
  } as PostgrestError);

const mockCheckNicknameAvailable = vi.fn();
const mockCreateAuthProfile = vi.fn();
const mockToast = vi.fn();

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

vi.mock("@admin/admin-player/api/react-query-api/use-get-all-players-suspense", () => ({
  useGetAllPlayersSuspense: () => ({ data: MOCK_PLAYERS }),
}));

vi.mock("@auth/auth-profile/api/react-query-api/use-check-nickname-available", () => ({
  useCheckNicknameAvailable: () => ({
    mutateAsync: mockCheckNicknameAvailable,
    isPending: false,
  }),
}));

vi.mock("@auth/auth-profile/api/react-query-api/use-create-auth-profile", () => ({
  useCreateAuthProfile: () => ({
    mutateAsync: mockCreateAuthProfile,
    isPending: false,
  }),
}));

vi.mock("@youngduck/yd-ui/Overlays", () => ({
  useOverlay: () => ({
    toast: mockToast,
    modalOpen: vi.fn(),
  }),
}));

const AuthProfileWithHeader = () => {
  const [step, setStep] = useState<OnboardingStep>("nickname");
  return (
    <div>
      <Header
        options={{
          leftIcon: step === "favoritePlayer" ? <BackButton /> : <button type="button">로그아웃</button>,
        }}
      />
      <AuthProfile onStepChange={setStep} />
    </div>
  );
};

const renderAuthProfile = () =>
  render(
    <MemoryRouter initialEntries={["/auth/profile"]}>
      <AuthProfileWithHeader />
    </MemoryRouter>,
  );

describe("AuthProfile (@use-funnel/react-router-dom 2-step Funnel)", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("Step 1에서 닉네임이 비어있거나 20자를 초과하면 RPC 호출 없이 인라인 에러를 표시한다", async () => {
    renderAuthProfile();

    fireEvent.click(screen.getByRole("button", { name: "다음" }));
    expect(await screen.findByRole("alert")).toHaveTextContent("닉네임을 입력해주세요");
    expect(mockCheckNicknameAvailable).not.toHaveBeenCalled();

    const input = screen.getByPlaceholderText("최대 20자");
    fireEvent.change(input, { target: { value: "가".repeat(21) } });
    fireEvent.click(screen.getByRole("button", { name: "다음" }));

    expect(await screen.findByRole("alert")).toHaveTextContent("닉네임은 20자까지 입력할 수 있어요");
    expect(mockCheckNicknameAvailable).not.toHaveBeenCalled();
  });

  it("Step 1에서 닉네임이 중복되면 인라인 에러를 띄우고 Step 1에 머문다", async () => {
    mockCheckNicknameAvailable.mockRejectedValueOnce(makeNicknameDuplicatedError());

    renderAuthProfile();

    const input = screen.getByPlaceholderText("최대 20자");
    fireEvent.change(input, { target: { value: "중복닉네임" } });
    fireEvent.click(screen.getByRole("button", { name: "다음" }));

    expect(await screen.findByRole("alert")).toHaveTextContent("이미 등록된 닉네임이에요");
    expect(mockCheckNicknameAvailable).toHaveBeenCalledWith("중복닉네임");
    expect(screen.queryByRole("button", { name: "시작하기" })).not.toBeInTheDocument();
  });

  it("Step 1 중복 확인을 통과하면 Step 2로 이동해 Header에 뒤로가기 버튼이 표시되고, 클릭 시 닉네임을 유지한 채 Step 1로 돌아온다", async () => {
    mockCheckNicknameAvailable.mockResolvedValueOnce(true);

    renderAuthProfile();

    const input = screen.getByPlaceholderText("최대 20자");
    fireEvent.change(input, { target: { value: "  보돌코팬  " } });
    fireEvent.click(screen.getByRole("button", { name: "다음" }));

    expect(await screen.findByRole("button", { name: "시작하기" })).toBeInTheDocument();
    expect(mockCheckNicknameAvailable).toHaveBeenCalledWith("보돌코팬");

    fireEvent.click(screen.getByRole("button", { name: "뒤로가기" }));
    expect(await screen.findByPlaceholderText("최대 20자")).toHaveValue("보돌코팬");
  });

  it("Step 2에서 최애 선수를 선택하고 시작하기를 누르면 프로필 생성 API를 호출한다", async () => {
    mockCheckNicknameAvailable.mockResolvedValueOnce(true);
    mockCreateAuthProfile.mockResolvedValueOnce({ id: "u-1", nickname: "보돌코팬", favorite_player: "p-reus" });

    renderAuthProfile();

    fireEvent.change(screen.getByPlaceholderText("최대 20자"), {
      target: { value: "보돌코팬" },
    });
    fireEvent.click(screen.getByRole("button", { name: "다음" }));

    await screen.findByRole("button", { name: "시작하기" });
    fireEvent.click(screen.getByRole("button", { name: "마르코 로이스 선택" }));
    fireEvent.click(screen.getByRole("button", { name: "시작하기" }));

    await waitFor(() => {
      expect(mockCreateAuthProfile).toHaveBeenCalledWith({
        nickname: "보돌코팬",
        favorite_player: "p-reus",
      });
    });
  });

  it("Step 2에서 선수를 선택하지 않고 시작하기를 누르면 favorite_player 없이 프로필 생성 API를 호출한다", async () => {
    mockCheckNicknameAvailable.mockResolvedValueOnce(true);
    mockCreateAuthProfile.mockResolvedValueOnce({ id: "u-1", nickname: "보돌코팬", favorite_player: null });

    renderAuthProfile();

    fireEvent.change(screen.getByPlaceholderText("최대 20자"), {
      target: { value: "보돌코팬" },
    });
    fireEvent.click(screen.getByRole("button", { name: "다음" }));

    await screen.findByRole("button", { name: "시작하기" });
    fireEvent.click(screen.getByRole("button", { name: "시작하기" }));

    await waitFor(() => {
      expect(mockCreateAuthProfile).toHaveBeenCalledWith({
        nickname: "보돌코팬",
        favorite_player: undefined,
      });
    });
  });

  it("Step 2 제출 시점에 닉네임 중복 경합 에러가 발생하면 Step 1로 자동 복귀해 에러를 표시하고, 수정 시 에러가 사라진다", async () => {
    mockCheckNicknameAvailable.mockResolvedValueOnce(true);
    mockCreateAuthProfile.mockRejectedValueOnce(makeNicknameDuplicatedError());

    renderAuthProfile();

    fireEvent.change(screen.getByPlaceholderText("최대 20자"), {
      target: { value: "보돌코팬" },
    });
    fireEvent.click(screen.getByRole("button", { name: "다음" }));

    await screen.findByRole("button", { name: "시작하기" });
    fireEvent.click(screen.getByRole("button", { name: "시작하기" }));

    expect(await screen.findByRole("alert")).toHaveTextContent("이미 등록된 닉네임이에요");
    const input = screen.getByPlaceholderText("최대 20자");
    expect(input).toHaveValue("보돌코팬");

    fireEvent.change(input, { target: { value: "새닉네임" } });
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });
});
