/**
 * 작성자: KYD
 * 기능: 선수 이미지 공통 렌더러 — 전역 설정(애니메이션 / 실제 사진)에 따라 URL을 전환하고,
 *       실제 사진(*_real.png)이 없는 역대 선수 등은 자동으로 애니메이션 원본(*_anime.png)으로 폴백한다.
 */
import { type ImgHTMLAttributes, useEffect, useMemo, useState } from "react";

import { type ImageStyleMode, resolveImageStyleUrl, useUserSettings } from "@shared/stores/user-settings-store";

interface IPlayerImageProps extends Omit<ImgHTMLAttributes<HTMLImageElement>, "src"> {
  src?: string | null;
  /** 주 이미지 로드 실패 시 시도할 보조 이미지 URL (예: full → head 폴백) */
  fallbackSrc?: string | null;
  /** 특정 화면에서 전역 설정 대신 모드를 강제할 때 사용 */
  modeOverride?: ImageStyleMode;
}

const buildCandidates = (
  src: string | null | undefined,
  fallbackSrc: string | null | undefined,
  mode: ImageStyleMode,
): string[] => {
  const raw = [
    resolveImageStyleUrl(src, mode),
    src ?? undefined,
    resolveImageStyleUrl(fallbackSrc, mode),
    fallbackSrc ?? undefined,
  ];
  const unique: string[] = [];
  for (const url of raw) {
    if (url && !unique.includes(url)) {
      unique.push(url);
    }
  }
  return unique;
};

const PlayerImage = ({ src, fallbackSrc, modeOverride, onError, ...imgProps }: IPlayerImageProps) => {
  const [settings] = useUserSettings();
  const activeMode = modeOverride ?? settings.image_style;

  const candidates = useMemo(() => buildCandidates(src, fallbackSrc, activeMode), [src, fallbackSrc, activeMode]);
  const [candidateIndex, setCandidateIndex] = useState(0);

  useEffect(() => {
    setCandidateIndex(0);
  }, [candidates]);

  const currentSrc = candidates[candidateIndex];

  const handleError: React.ReactEventHandler<HTMLImageElement> = (event) => {
    if (candidateIndex + 1 < candidates.length) {
      setCandidateIndex((prev) => prev + 1);
      return;
    }
    onError?.(event);
  };

  return <img {...imgProps} src={currentSrc} onError={handleError} />;
};

export default PlayerImage;
