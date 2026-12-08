/**
 * 작성자: KYD
 * 기능: 최애 선수 선택 모달 (내 정보 수정 등에서 yd-ui ModalHeader/ModalFooter 슬롯과 함께 사용)
 * 프로세스 설명: 모달 내부에서 임시 선택 상태(draftPlayerId)를 두고, '선택 완료' 클릭 시에만 부모에 반영한다.
 */
import { useState } from "react";

import { Button } from "@youngduck/yd-ui";
import { ModalFooter, ModalHeader } from "@youngduck/yd-ui/Overlays";

import { type IPlayer } from "@admin/admin-player/api/admin-player-api";

import FavoritePlayerPicker from "@auth/components/favorite-player-picker/favorite-player-picker";

interface IFavoritePlayerSelectModalProps {
  players: IPlayer[];
  initialPlayerId: string | undefined;
  onConfirm: (playerId: string | undefined) => void;
  onClose: () => void;
}

const FavoritePlayerSelectModal = ({
  players,
  initialPlayerId,
  onConfirm,
  onClose,
}: IFavoritePlayerSelectModalProps) => {
  //SECTION 상태값 영역
  const [draftPlayerId, setDraftPlayerId] = useState<string | undefined>(initialPlayerId);
  //!SECTION 상태값 영역

  //SECTION 메서드 영역
  const handleConfirm = () => {
    onConfirm(draftPlayerId);
    onClose();
  };
  //!SECTION 메서드 영역

  return (
    <div className="flex flex-col gap-4">
      <ModalHeader>최애 선수 선택</ModalHeader>
      <FavoritePlayerPicker
        players={players}
        selectedPlayerId={draftPlayerId}
        onSelect={setDraftPlayerId}
        gridClassName="h-[320px] content-start overflow-y-auto [scrollbar-gutter:stable] pr-1"
      />
      <ModalFooter>
        <Button type="button" variant="outlined" color="primary" size="full" onClick={onClose}>
          취소
        </Button>
        <Button type="button" variant="fill" color="primary" size="full" onClick={handleConfirm}>
          선택 완료
        </Button>
      </ModalFooter>
    </div>
  );
};

export default FavoritePlayerSelectModal;
