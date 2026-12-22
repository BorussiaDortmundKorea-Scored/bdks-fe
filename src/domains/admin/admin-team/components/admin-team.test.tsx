import AdminTeam from "./admin-team";
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("@admin/admin-team/api/react-query-api/use-get-all-teams-suspense", () => ({
  useGetAllTeamsSuspense: () => ({
    data: [
      {
        id: "t-1",
        name: "라이프치히",
        country_id: "c-de",
        country_name: "독일",
        logo_image_url:
          "https://cbslhrnoayazuoyukqxg.supabase.co/storage/v1/object/public/clubs/logo_leipzig_anime.png",
        created_at: null,
        updated_at: null,
      },
      {
        id: "t-2",
        name: "로고없는팀",
        country_id: null,
        country_name: null,
        logo_image_url: null,
        created_at: null,
        updated_at: null,
      },
    ],
  }),
}));

vi.mock("@admin/admin-team/api/react-query-api/use-delete-team", () => ({
  useDeleteTeam: () => ({ mutateAsync: vi.fn() }),
}));

vi.mock("@youngduck/yd-ui/Overlays", () => ({
  useOverlay: () => ({
    confirmDialog: vi.fn(),
    modalOpen: vi.fn(),
  }),
}));

describe("AdminTeam", () => {
  it("로고 (애니)와 로고 (실사) 2열을 나란히 렌더링하고, 로드 실패 시 '미등록' 뱃지를 표시한다", () => {
    render(<AdminTeam />);

    expect(screen.getByText("로고 (애니)")).toBeInTheDocument();
    expect(screen.getByText("로고 (실사)")).toBeInTheDocument();

    const animeImg = screen.getByAltText("라이프치히 애니메이션 로고");
    const realImg = screen.getByAltText("라이프치히 실사 로고");

    expect(animeImg).toHaveAttribute(
      "src",
      "https://cbslhrnoayazuoyukqxg.supabase.co/storage/v1/object/public/clubs/logo_leipzig_anime.png",
    );
    expect(realImg).toHaveAttribute(
      "src",
      "https://cbslhrnoayazuoyukqxg.supabase.co/storage/v1/object/public/clubs/logo_leipzig_real.png",
    );

    fireEvent.error(realImg);
    expect(screen.getByText("미등록")).toBeInTheDocument();
  });
});
