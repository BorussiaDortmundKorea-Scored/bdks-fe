import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { AdminMatchAddModal } from "@admin/admin-match/components/modal/admin-match-add-modal";

const createMatchMock = vi.fn();

vi.mock("@admin/admin-competition/api/react-query-api/use-get-active-competitions-suspense", () => ({
  useGetActiveCompetitionsSuspense: () => ({
    data: [{ id: "comp-1", name: "분데스리가", season: "26-27" }],
  }),
}));

vi.mock("@admin/admin-team/api/react-query-api/use-get-all-teams-suspense", () => ({
  useGetAllTeamsSuspense: () => ({
    data: [{ id: "team-1", name: "바이에른 뮌헨" }],
  }),
}));

vi.mock("@admin/admin-match/api/react-query-api/use-create-match", () => ({
  useCreateMatch: () => ({ mutateAsync: createMatchMock, isPending: false }),
}));

describe("AdminMatchAddModal", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    createMatchMock.mockResolvedValue(undefined);
  });

  it("제목·필드 라벨·버튼을 렌더링한다", () => {
    render(<AdminMatchAddModal onClose={vi.fn()} />);

    expect(screen.getByText("새 경기 추가")).toBeInTheDocument();
    expect(screen.getByText("대회")).toBeInTheDocument();
    expect(screen.getByText("상대팀")).toBeInTheDocument();
    expect(screen.getByText("경기 시작 시간 (한국시간)")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "추가" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "취소" })).toBeInTheDocument();
  });

  // 버튼을 잠가두면 왜 못 누르는지 알 수 없어, 눌러보면 사유를 알려주는 쪽으로 바꿨다
  it("필수값(대회/상대팀/시작시간)이 비어 있으면 등록하지 않고 사유를 보여준다", async () => {
    const onClose = vi.fn();
    render(<AdminMatchAddModal onClose={onClose} />);

    fireEvent.click(screen.getByRole("button", { name: "추가" }));

    expect(await screen.findByText("대회를 선택해주세요")).toBeInTheDocument();
    expect(screen.getByText("상대팀을 선택해주세요")).toBeInTheDocument();
    expect(screen.getByText("경기 시작 시간을 입력해주세요")).toBeInTheDocument();
    expect(onClose).not.toHaveBeenCalled();
  });

  it("취소 클릭 시 생성 없이 모달을 닫는다", () => {
    const onClose = vi.fn();
    render(<AdminMatchAddModal onClose={onClose} />);

    fireEvent.click(screen.getByRole("button", { name: "취소" }));

    expect(createMatchMock).not.toHaveBeenCalled();
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("경기 시작 시간을 입력하면 경기일 안내 문구가 나타난다", () => {
    render(<AdminMatchAddModal onClose={vi.fn()} />);

    fireEvent.click(screen.getByRole("button", { name: "경기 시작 시간 선택" }));
    fireEvent.click(screen.getByRole("button", { name: /15일$/ }));
    fireEvent.click(screen.getByRole("button", { name: "14시" }));
    fireEvent.click(screen.getByRole("button", { name: "30분" }));
    fireEvent.click(screen.getByRole("button", { name: "확인" }));

    expect(screen.getByText(/경기일: \d{4}-\d{2}-15/)).toBeInTheDocument();
  });
});
