/**
 * 작성자: KYD
 * 기능: 선수 원형 이미지 — 내정보 카드·프로필 수정·이적시장이 같은 모양(원형 + 띠)을 쓰도록 모은 단일 원천
 * 프로세스 설명: 화면마다 rounded-full + ring 을 따로 적다 보니 프로필 수정 화면만 띠가 빠지는 등 어긋났다.
 *                크기만 size 로 고르고 원형·띠·배경·빈 이미지 처리는 이 컴포넌트가 정한다.
 */
import { User } from "lucide-react";

import PlayerImage from "@shared/components/player-image/player-image";

const SIZE_CLASS = {
  sm: "h-9 w-9",
  md: "h-10 w-10",
  lg: "h-20 w-20",
} as const;

const ICON_SIZE = { sm: 18, md: 20, lg: 36 } as const;

export type PlayerAvatarSize = keyof typeof SIZE_CLASS;

interface PlayerAvatarProps {
  src?: string | null;
  alt: string;
  size?: PlayerAvatarSize;
}

const PlayerAvatar = ({ src, alt, size = "md" }: PlayerAvatarProps) => {
  return (
    <div
      className={`flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-[var(--color-secondary-400)] ring-2 ring-[var(--color-secondary-50)] ${SIZE_CLASS[size]}`}
    >
      {src ? (
        <PlayerImage src={src} alt={alt} className="h-full w-full object-cover" />
      ) : (
        <User size={ICON_SIZE[size]} aria-label={alt} className="text-secondary-50" />
      )}
    </div>
  );
};

export default PlayerAvatar;
