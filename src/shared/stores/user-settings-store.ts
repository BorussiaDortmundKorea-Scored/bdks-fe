/**
 * 작성자: KYD
 * 기능: 유저 개인 환경설정 하이브리드 스토어 (DB user_settings 원본 + localStorage 캐시) 및 이미지 스타일 URL 변환 유틸
 * 프로세스 설명:
 *  - 초기 렌더 시 localStorage 캐시를 즉시 읽어 깜빡임(FOUC) 없이 반영한다.
 *  - 로그인 세션이 확인되면 getMySettings RPC로 DB 원본을 동기화한다.
 *  - 설정 변경 시 낙관적 업데이트(Optimistic Update)로 메모리·localStorage를 즉시 갱신하고,
 *    로그인 유저라면 upsertMySettings RPC로 DB에 비동기 저장한다.
 *  - "real" 선택 시 선수(players/{head,full})·트로피(dortmund/trophy)·팀 로고(clubs) 경로를 *_real URL로 변환한다.
 */
import { useSyncExternalStore } from "react";

import {
  type ImageStyleMode,
  getMySettings,
  upsertMySettings,
} from "@auth/auth-info/auth-info-settings/api/auth-info-settings-api";

export type { ImageStyleMode };

export interface IUserSettings {
  image_style: ImageStyleMode;
  spoiler_prevention: boolean;
  hide_non_operated_matches: boolean;
}

export const USER_SETTINGS_STORAGE_KEY = "bdks:user-settings";
export const LEGACY_IMAGE_MODE_STORAGE_KEY = "bdks:player-image-mode";

export const DEFAULT_USER_SETTINGS: IUserSettings = {
  image_style: "real",
  spoiler_prevention: false,
  hide_non_operated_matches: false,
};

const STYLEABLE_IMAGE_URL_PATTERN =
  /(\/(?:players\/(?:head|full)|dortmund\/trophy|clubs)\/[^/?#]+?)(\.(?:png|webp|jpe?g))(\?.*)?$/i;

const listeners = new Set<() => void>();
let isAuthenticatedUser = false;

const isValidImageStyle = (value: unknown): value is ImageStyleMode => value === "anime" || value === "real";

const normalizeSettings = (raw: Partial<IUserSettings> | null | undefined): IUserSettings => ({
  image_style: isValidImageStyle(raw?.image_style) ? raw.image_style : DEFAULT_USER_SETTINGS.image_style,
  spoiler_prevention:
    typeof raw?.spoiler_prevention === "boolean" ? raw.spoiler_prevention : DEFAULT_USER_SETTINGS.spoiler_prevention,
  hide_non_operated_matches:
    typeof raw?.hide_non_operated_matches === "boolean"
      ? raw.hide_non_operated_matches
      : DEFAULT_USER_SETTINGS.hide_non_operated_matches,
});

const readStoredSettings = (): IUserSettings => {
  if (typeof window === "undefined") return DEFAULT_USER_SETTINGS;
  try {
    const rawJson = window.localStorage.getItem(USER_SETTINGS_STORAGE_KEY);
    if (rawJson) {
      return normalizeSettings(JSON.parse(rawJson) as Partial<IUserSettings>);
    }
    // 이전 단일 키(bdks:player-image-mode)가 있으면 자연스럽게 마이그레이션한다.
    const legacyMode = window.localStorage.getItem(LEGACY_IMAGE_MODE_STORAGE_KEY);
    if (isValidImageStyle(legacyMode)) {
      return { ...DEFAULT_USER_SETTINGS, image_style: legacyMode };
    }
  } catch {
    // 스토리지 파싱 실패 시 기본값 사용
  }
  return DEFAULT_USER_SETTINGS;
};

const persistSettingsCache = (settings: IUserSettings): void => {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(USER_SETTINGS_STORAGE_KEY, JSON.stringify(settings));
    window.localStorage.setItem(LEGACY_IMAGE_MODE_STORAGE_KEY, settings.image_style);
  } catch {
    // 프라이빗 모드 등 스토리지 쓰기 불가 환경에서는 메모리 상태만 유지한다.
  }
};

let currentSettings: IUserSettings = readStoredSettings();

const isSameSettings = (a: IUserSettings, b: IUserSettings): boolean =>
  a.image_style === b.image_style &&
  a.spoiler_prevention === b.spoiler_prevention &&
  a.hide_non_operated_matches === b.hide_non_operated_matches;

const emitChange = () => {
  listeners.forEach((listener) => listener());
};

if (typeof window !== "undefined") {
  window.addEventListener("storage", (event) => {
    if (event.key !== USER_SETTINGS_STORAGE_KEY && event.key !== LEGACY_IMAGE_MODE_STORAGE_KEY) return;
    const next = readStoredSettings();
    if (!isSameSettings(next, currentSettings)) {
      currentSettings = next;
      emitChange();
    }
  });
}

export const getUserSettings = (): IUserSettings => currentSettings;

export const setUserSettingsAuthenticated = (authenticated: boolean): void => {
  isAuthenticatedUser = authenticated;
};

export const resetUserSettingsForTest = (): void => {
  isAuthenticatedUser = false;
  currentSettings = { ...DEFAULT_USER_SETTINGS };
  if (typeof window !== "undefined") {
    try {
      window.localStorage.removeItem(USER_SETTINGS_STORAGE_KEY);
      window.localStorage.removeItem(LEGACY_IMAGE_MODE_STORAGE_KEY);
    } catch {
      // ignore
    }
  }
  emitChange();
};

export const syncUserSettingsFromDb = async (): Promise<IUserSettings> => {
  try {
    const { data, error } = await getMySettings();
    if (error || !data) return currentSettings;

    const row = Array.isArray(data) ? data[0] : data;
    if (!row) return currentSettings;

    const next = normalizeSettings(row);
    persistSettingsCache(next);
    if (!isSameSettings(next, currentSettings)) {
      currentSettings = next;
      emitChange();
    }
    return currentSettings;
  } catch {
    return currentSettings;
  }
};

export const updateUserSettings = (
  patch: Partial<IUserSettings>,
  options: { syncToDb?: boolean } = {},
): IUserSettings => {
  const next = normalizeSettings({ ...currentSettings, ...patch });
  if (isSameSettings(next, currentSettings)) return currentSettings;

  currentSettings = next;
  persistSettingsCache(next);
  emitChange();

  if (options.syncToDb !== false && isAuthenticatedUser) {
    void (async () => {
      try {
        await upsertMySettings(patch);
      } catch {
        // 네트워크 일시 오류 시 로컬 캐시 상태를 유지한다.
      }
    })();
  }

  return currentSettings;
};

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};

export const useUserSettings = (): [
  IUserSettings,
  (patch: Partial<IUserSettings>, options?: { syncToDb?: boolean }) => IUserSettings,
] => {
  const settings = useSyncExternalStore(subscribe, getUserSettings, () => DEFAULT_USER_SETTINGS);
  return [settings, updateUserSettings];
};

/**
 * 애니메이션 기본 URL(*_anime.png)을 실사 URL(*_real.png)로 변환한다.
 * 이미 _real 로 끝나거나 대상 스토리지 경로가 아니면 원본 그대로 반환한다.
 */
export const toRealImageUrl = (url: string): string =>
  url.replace(STYLEABLE_IMAGE_URL_PATTERN, (match, prefix: string, ext: string, query?: string) => {
    if (prefix.endsWith("_real")) return match;
    const base = prefix.endsWith("_anime") ? prefix.slice(0, -"_anime".length) : prefix;
    return `${base}_real${ext}${query ?? ""}`;
  });

export const resolveImageStyleUrl = (url: string | null | undefined, mode: ImageStyleMode): string | undefined => {
  if (!url) return undefined;
  return mode === "real" ? toRealImageUrl(url) : url;
};
