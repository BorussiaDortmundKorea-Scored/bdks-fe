/**
 * 작성자: KYD
 * 기능: 최애 선수 이미지 카드 선택 컴포넌트 (회원가입 프로필 설정 · 내 정보 수정 공용)
 * 프로세스 설명: yd-ui Input(search), Tabs(underline)와 디자인 토큰을 기반으로
 *                선수 얼굴 이미지 그리드에서 직접 카드를 눌러 한 명을 선택/해제한다.
 */
import { useMemo, useState } from "react";

import { Input, type TabOption, Tabs } from "@youngduck/yd-ui";
import { Check, User } from "lucide-react";

import { type IPlayer } from "@admin/admin-player/api/admin-player-api";

import PlayerImage from "@shared/components/player-image/player-image";

type SquadFilter = "ALL" | "CURRENT" | "PAST";

const splitPlayerName = (fullName: string): [string, string | undefined] => {
  const trimmed = fullName.trim();
  const spaceIndex = trimmed.indexOf(" ");
  if (spaceIndex === -1) return [trimmed, undefined];
  return [trimmed.slice(0, spaceIndex), trimmed.slice(spaceIndex + 1).trim()];
};

interface IFavoritePlayerPickerProps {
  players: IPlayer[];
  selectedPlayerId: string | undefined;
  onSelect: (playerId: string | undefined) => void;
  disabled?: boolean;
  /** 그리드 영역 추가 클래스 (모달 등 고정 높이 컨테이너에서 h / overflow 지정) */
  gridClassName?: string;
}

const FavoritePlayerPicker = ({
  players,
  selectedPlayerId,
  onSelect,
  disabled = false,
  gridClassName = "",
}: IFavoritePlayerPickerProps) => {
  //SECTION 상태값 영역
  const [searchQuery, setSearchQuery] = useState("");
  const [filter, setFilter] = useState<SquadFilter>("ALL");

  const currentCount = useMemo(() => players.filter((p) => p.is_current_squad).length, [players]);
  const pastCount = useMemo(() => players.filter((p) => !p.is_current_squad).length, [players]);

  const filteredPlayers = useMemo(() => {
    const normalized = searchQuery.trim().toLowerCase();

    return players.filter((player) => {
      if (filter === "CURRENT" && !player.is_current_squad) return false;
      if (filter === "PAST" && player.is_current_squad) return false;

      if (!normalized) return true;
      const korean = (player.korean_name ?? "").toLowerCase();
      const english = player.name.toLowerCase();
      const jersey = player.jersey_number != null ? String(player.jersey_number) : "";
      return korean.includes(normalized) || english.includes(normalized) || jersey.includes(normalized);
    });
  }, [players, filter, searchQuery]);

  const tabOptions: TabOption[] = useMemo(
    () => [
      { value: "ALL", label: `전체 ${players.length}`, disabled },
      { value: "CURRENT", label: `현역 ${currentCount}`, disabled },
      { value: "PAST", label: `역대 ${pastCount}`, disabled },
    ],
    [players.length, currentCount, pastCount, disabled],
  );
  //!SECTION 상태값 영역

  //SECTION 메서드 영역
  const handleTogglePlayer = (playerId: string) => {
    if (disabled) return;
    onSelect(selectedPlayerId === playerId ? undefined : playerId);
  };
  //!SECTION 메서드 영역

  return (
    <div className="flex w-full flex-col gap-3">
      {/* yd-ui 검색 Input */}
      <Input
        type="text"
        variant="search"
        size="full"
        color="primary-100"
        value={searchQuery}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearchQuery(e.target.value)}
        placeholder="선수 이름 또는 등번호"
        aria-label="선수 이름 또는 등번호 검색"
        disabled={disabled}
      />

      {/* yd-ui Tabs — 전체 / 현역 / 레전드 필터 */}
      {pastCount > 0 && (
        <Tabs
          variant="underline"
          size="sm"
          options={tabOptions}
          value={filter}
          onValueChange={(nextValue: string) => setFilter(nextValue as SquadFilter)}
          aria-label="선수 구분 필터"
          className="w-full"
        />
      )}

      {/* 선수 이미지 카드 그리드 */}
      {filteredPlayers.length === 0 ? (
        <div
          className={`bg-background-secondary text-yds-c1r text-primary-100 flex items-center justify-center rounded-lg py-10 text-center ${gridClassName}`}
        >
          검색 결과가 없어요
        </div>
      ) : (
        <div className={`grid grid-cols-3 gap-2.5 sm:grid-cols-4 ${gridClassName}`} data-testid="favorite-player-grid">
          {filteredPlayers.map((player) => {
            const displayName = player.korean_name || player.name;
            const [firstName, lastName] = splitPlayerName(displayName);
            const imageUrl = player.head_profile_image_url || player.full_profile_image_url;
            const isSelected = selectedPlayerId === player.id;

            return (
              <button
                key={player.id}
                type="button"
                aria-pressed={isSelected}
                aria-label={`${displayName} 선택`}
                disabled={disabled}
                onClick={() => handleTogglePlayer(player.id)}
                className={`group relative flex cursor-pointer flex-col items-center p-2 transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${
                  isSelected
                    ? "border-primary-400 bg-background-tertiary"
                    : "border-secondary-100 bg-background-secondary hover:border-primary-100"
                }`}
              >
                {/* 이미지 영역 */}
                <div className="bg-background-tertiary relative aspect-square w-full overflow-hidden rounded-md">
                  {imageUrl ? (
                    <PlayerImage
                      src={imageUrl}
                      alt={displayName}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover object-top transition-transform duration-200 group-hover:scale-105"
                    />
                  ) : (
                    <div className="text-secondary-50 flex h-full w-full items-center justify-center">
                      <User size={28} />
                    </div>
                  )}

                  {/* 등번호 배지 */}
                  {player.jersey_number != null && (
                    <span className="bg-background-primary-layer text-primary-100 text-yds-c2r absolute top-1 left-1 rounded px-1.5 py-0.5 leading-none">
                      NO.{player.jersey_number}
                    </span>
                  )}

                  {/* 선택 체크 배지 */}
                  {isSelected && (
                    <span
                      aria-hidden="true"
                      className="bg-primary-400 text-secondary-400 absolute top-1 right-1 flex h-5 w-5 items-center justify-center rounded-full"
                    >
                      <Check size={12} strokeWidth={3} />
                    </span>
                  )}
                </div>

                {/* 선수 이름 (이름·성 2줄 분리로 말줄임 최소화) */}
                <span
                  className={`text-yds-c1r mt-1.5 flex min-h-8 w-full flex-col items-center justify-center text-center leading-4 font-medium break-keep ${
                    isSelected ? "text-primary-400" : "text-white"
                  }`}
                >
                  <span className="w-full">{firstName}</span>
                  {lastName && <span className="w-full break-words">{lastName}</span>}
                </span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default FavoritePlayerPicker;
