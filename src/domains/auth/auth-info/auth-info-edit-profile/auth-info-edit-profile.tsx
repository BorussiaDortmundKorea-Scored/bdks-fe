/**
 * 작성자: KYD
 * 기능: 프로필 수정 컴포넌트 — 닉네임 + 모달 기반 최애 선수 변경
 * 프로세스 설명: 이미 가입된 사용자는 닉네임이나 최애 선수 중 원하는 항목만 빠르게 고칠 수 있도록
 *                단일 폼을 유지하고, 최애 선수 변경 클릭 시 yd-ui 모달로 선수 이미지 선택기를 띄운다.
 */
import React, { useMemo, useState } from "react";

import { Button, Field, Input } from "@youngduck/yd-ui";
import { useOverlay } from "@youngduck/yd-ui/Overlays";
import { X } from "lucide-react";

import { useGetAllPlayersSuspense } from "@admin/admin-player/api/react-query-api/use-get-all-players-suspense";

import { useUpdateProfile } from "@auth/auth-info/auth-info-edit-profile/api/react-query-api/use-update-profile";
import FavoritePlayerSelectModal from "@auth/components/favorite-player-picker/favorite-player-select-modal";
import { useAuth } from "@auth/contexts/AuthContext";

import PlayerAvatar from "@shared/components/player-avatar/player-avatar";
import LayoutWithHeaderFooter from "@shared/provider/layout-with-header-footer";

const AuthInfoEditProfile = () => {
  //SECTION HOOK호출 영역
  const { profile } = useAuth();
  const { data: players } = useGetAllPlayersSuspense();
  const { mutateAsync: updateProfile, isPending } = useUpdateProfile();
  const overlay = useOverlay();
  //!SECTION HOOK호출 영역

  //SECTION 상태값 영역
  const [nickname, setNickname] = useState(profile?.nickname || "");
  const [favoritePlayerId, setFavoritePlayerId] = useState<string | undefined>(profile?.favorite_player ?? undefined);

  const selectedPlayer = useMemo(
    () => (favoritePlayerId ? players.find((p) => p.id === favoritePlayerId) : undefined),
    [players, favoritePlayerId],
  );
  //!SECTION 상태값 영역

  //SECTION 메서드 영역
  const handleOpenFavoritePlayerModal = () => {
    overlay.modalOpen({
      config: { size: "md" },
      content: (onClose) => (
        <FavoritePlayerSelectModal
          players={players}
          initialPlayerId={favoritePlayerId}
          onConfirm={setFavoritePlayerId}
          onClose={onClose}
        />
      ),
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedNickname = nickname.trim();
    await updateProfile({
      nickname: trimmedNickname,
      favorite_player: favoritePlayerId || undefined,
    });
  };
  //!SECTION 메서드 영역

  return (
    <form className="w-full" onSubmit={handleSubmit}>
      <LayoutWithHeaderFooter>
        <div className="flex flex-col gap-6">
          <Field label="닉네임" required>
            <Input
              id="nickname"
              name="nickname"
              type="text"
              required
              color="primary-100"
              size="full"
              value={nickname}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setNickname(e.target.value)}
              placeholder="닉네임을 입력하세요"
              disabled={isPending}
            />
          </Field>

          <Field label="최애 선수">
            <div className="flex min-h-12 items-center justify-between gap-3 py-1">
              {selectedPlayer ? (
                <div className="flex min-w-0 items-center gap-3">
                  <PlayerAvatar
                    src={selectedPlayer.head_profile_image_url ?? selectedPlayer.full_profile_image_url}
                    alt={selectedPlayer.korean_name || selectedPlayer.name}
                  />
                  <div className="flex min-w-0 flex-col">
                    {selectedPlayer.jersey_number != null && (
                      <span className="text-yds-c1r text-primary-100">NO.{selectedPlayer.jersey_number}</span>
                    )}
                    <span className="text-yds-b2 truncate font-medium text-white">
                      {selectedPlayer.korean_name || selectedPlayer.name}
                    </span>
                  </div>
                </div>
              ) : (
                <div className="flex items-center gap-3">
                  <PlayerAvatar alt="선택된 선수 없음" />
                  <span className="text-yds-b2 text-primary-100">선택된 선수 없음</span>
                </div>
              )}

              <div className="flex shrink-0 items-center gap-1.5">
                {selectedPlayer && (
                  <button
                    type="button"
                    onClick={() => setFavoritePlayerId(undefined)}
                    disabled={isPending}
                    aria-label="최애 선수 해제"
                    className="text-primary-100 hover:bg-background-secondary cursor-pointer rounded-md p-1.5 transition-colors hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <X size={16} />
                  </button>
                )}
                <button
                  type="button"
                  onClick={handleOpenFavoritePlayerModal}
                  disabled={isPending}
                  className="bg-background-tertiary hover:bg-background-fourth text-primary-100 text-yds-c1m h-8 cursor-pointer rounded-lg px-3 transition-colors hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
                >
                  {selectedPlayer ? "변경" : "선택"}
                </button>
              </div>
            </div>
          </Field>
        </div>
      </LayoutWithHeaderFooter>
      <div className="layout-footer-height flex w-full items-center justify-center">
        <Button type="submit" size="full" disabled={isPending}>
          {isPending ? "수정 중..." : "프로필 수정"}
        </Button>
      </div>
    </form>
  );
};

export default AuthInfoEditProfile;
