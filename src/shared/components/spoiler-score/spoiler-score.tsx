/**
 * 작성자: KYD
 * 기능: 스포일러 방지 스코어 래퍼 — 설정에서 스포일러 방지가 켜져 있으면 스코어를 가려두고,
 *       유저가 탭/클릭하면 해당 화면에서 즉시 공개한다.
 */
import { type ReactNode, useEffect, useState } from "react";

import { Eye } from "lucide-react";

import { useUserSettings } from "@shared/stores/user-settings-store";

interface ISpoilerScoreProps {
  children: ReactNode;
  /** 경기 전환 시 다시 가림 상태로 초기화하기 위한 키 */
  resetKey?: string | number;
  /** 헤더 등 좁은 영역에서는 짧은 문구("스코어 보기")로 표시 */
  compact?: boolean;
  className?: string;
}

const SpoilerScore = ({ children, resetKey, compact = false, className = "" }: ISpoilerScoreProps) => {
  const [settings] = useUserSettings();
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    setRevealed(false);
  }, [resetKey, settings.spoiler_prevention]);

  if (!settings.spoiler_prevention || revealed) {
    return <>{children}</>;
  }

  return (
    <button
      type="button"
      onClick={() => setRevealed(true)}
      aria-label="스포일러 가림 해제"
      className={`text-yds-c2r inline-flex cursor-pointer items-center gap-1 rounded-md bg-white/10 px-2 py-1 text-white/75 transition-colors hover:bg-white/15 hover:text-white ${className}`}
    >
      <Eye size={13} aria-hidden="true" />
      <span>{compact ? "스코어 보기" : "스포일러 가림 · 탭하여 확인"}</span>
    </button>
  );
};

export default SpoilerScore;
