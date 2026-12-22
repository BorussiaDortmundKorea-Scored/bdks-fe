/**
 * 작성자: KYD
 * 기능: 팀 관리 컴포넌트 - 팀 CRUD 및 애니메이션·실사 로고 2열 비교
 * 프로세스 설명: 팀 목록 조회, 생성, 수정, 삭제 기능을 제공하며 애니메이션(원본)과 실사(*2) 로고를 나란히 표시한다.
 *                실사 로고 파일이 누락된 경우 깨진 이미지 대신 '미등록' 뱃지로 즉시 식별할 수 있다.
 */
import { useEffect, useState } from "react";

import { useOverlay } from "@youngduck/yd-ui/Overlays";
import { Col, ColGroup, TBody, THead, Table, Td, Th, Tr } from "@youngduck/yd-ui/Table";
import { Edit, Plus, Trash2 } from "lucide-react";

import type { ITeam } from "@admin/admin-team/api/admin-team-api";
import { useDeleteTeam } from "@admin/admin-team/api/react-query-api/use-delete-team";
import { useGetAllTeamsSuspense } from "@admin/admin-team/api/react-query-api/use-get-all-teams-suspense";
import { AdminTeamAddModal } from "@admin/admin-team/components/modal/admin-team-add-modal";
import { AdminTeamEditModal } from "@admin/admin-team/components/modal/admin-team-edit-modal";

import { toRealImageUrl } from "@shared/stores/user-settings-store";

const TeamLogoPreview = ({ src, alt }: { src: string; alt: string }) => {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (failed) {
    return <span className="text-yds-c2r inline-flex rounded bg-amber-500/15 px-2 py-0.5 text-amber-300">미등록</span>;
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
      className="h-20 w-20 rounded-md object-contain"
    />
  );
};

const AdminTeam = () => {
  //SECTION HOOK호출 영역
  const { data: teams } = useGetAllTeamsSuspense();
  const { mutateAsync: deleteTeam } = useDeleteTeam();
  const overlay = useOverlay();
  //!SECTION HOOK호출 영역

  //SECTION 상태값 영역

  //!SECTION 상태값 영역

  //SECTION 메서드 영역
  const handleDeleteTeam = (id: string) => {
    overlay.confirmDialog({
      title: "정말로 이 팀을 삭제하시겠습니까?",
      onConfirm: async () => {
        await deleteTeam(id);
      },
    });
  };

  const handleOpenAddModal = () => {
    overlay.modalOpen({
      content: (onClose) => <AdminTeamAddModal onClose={onClose} />,
      config: { size: "sm" },
    });
  };

  const handleOpenEditModal = (team: ITeam) => {
    overlay.modalOpen({
      content: (onClose) => <AdminTeamEditModal team={team} onClose={onClose} />,
      config: { size: "sm" },
    });
  };
  //!SECTION 메서드 영역

  return (
    <div className="flex h-full w-full flex-col">
      {/* 헤더 */}
      <div className="flex w-full items-center justify-between">
        <h2 className="text-yds-s1 text-primary-100">팀 관리</h2>
        <button
          type="button"
          onClick={handleOpenAddModal}
          className="text-primary-100 hover:bg-primary-100/20 flex cursor-pointer items-center justify-center rounded-md p-2 transition-colors hover:text-white"
          aria-label="새 팀 추가"
          title="팀 추가"
        >
          <Plus size={20} />
        </button>
      </div>

      {/* 스크롤 가능한 컨텐츠 영역 */}
      <Table scrollable={true} className="xl:w-full" scrollClassName="h-[760px] w-full xl:h-auto xl:min-h-0 xl:flex-1">
        <ColGroup>
          <Col className="w-[180px]" />
          <Col className="w-[120px]" />
          <Col className="w-[120px]" />
          <Col className="w-[120px]" />
          <Col className="w-[100px]" />
        </ColGroup>
        <THead>
          <Tr>
            <Th sortable>팀명</Th>
            <Th>로고 (애니)</Th>
            <Th>로고 (실사)</Th>
            <Th sortable>국가</Th>
            <Th>작업</Th>
          </Tr>
        </THead>
        <TBody>
          {teams.map((team) => (
            <Tr key={team.id}>
              <Td>{team.name}</Td>
              <Td>
                {team.logo_image_url ? (
                  <TeamLogoPreview src={team.logo_image_url} alt={`${team.name} 애니메이션 로고`} />
                ) : (
                  "-"
                )}
              </Td>
              <Td>
                {team.logo_image_url ? (
                  <TeamLogoPreview src={toRealImageUrl(team.logo_image_url)} alt={`${team.name} 실사 로고`} />
                ) : (
                  "-"
                )}
              </Td>
              <Td>{team.country_name || "-"}</Td>
              <Td>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => handleOpenEditModal(team)}
                    className="text-primary-100 hover:bg-primary-100/20 cursor-pointer rounded-md p-1 transition-colors hover:text-white"
                    aria-label="수정"
                  >
                    <Edit size={16} />
                  </button>
                  <button
                    onClick={() => handleDeleteTeam(team.id)}
                    className="cursor-pointer rounded-md p-1 text-red-400 transition-colors hover:bg-red-500/20 hover:text-white"
                    aria-label="삭제"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </Td>
            </Tr>
          ))}
        </TBody>
      </Table>
    </div>
  );
};

export default AdminTeam;
