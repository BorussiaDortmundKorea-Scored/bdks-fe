/**
 * 작성자: KYD
 * 기능: 내 정보 설정 컴포넌트 — 토스 스타일(시안 C) 환경설정 UI
 * 프로세스 설명:
 *  - 이미지 스타일(애니메이션 / 실사): 우측 컴팩트 필 버튼 + 동일 크기 3종(선수·트로피·팀) 실시간 미리보기
 *  - 스포일러 방지: yd-ui Switch로 경기 스코어 블러/숨김 토글
 *  - 미운영 경기 숨기기: yd-ui Switch로 지난 경기·직관 도감에서 미운영 경기 숨김 토글
 *  - 모든 변경은 user-settings-store를 통해 localStorage 즉시 반영 + 로그인 유저 DB(user_settings) 자동 동기화
 */
import { Switch } from "@youngduck/yd-ui";

import PlayerImage from "@shared/components/player-image/player-image";
import { DORTMUND_TROPHY_BASE, SUPABASE_STORAGE_URL } from "@shared/constants/supabse-storage";
import { type ImageStyleMode, useUserSettings } from "@shared/stores/user-settings-store";

const PREVIEW_ITEMS = [
  { key: "player", label: "선수", src: `${SUPABASE_STORAGE_URL}/players/head/head_brandt_anime.png`, isRound: true },
  { key: "trophy", label: "트로피", src: `${DORTMUND_TROPHY_BASE}/champions_league_anime.png`, isRound: false },
  { key: "team", label: "팀", src: `${SUPABASE_STORAGE_URL}/clubs/logo_dortmund_anime.png`, isRound: false },
] as const;

const IMAGE_STYLE_OPTIONS: { value: ImageStyleMode; label: string }[] = [
  { value: "real", label: "실사" },
  { value: "anime", label: "애니메이션" },
];

const AuthInfoSettings = () => {
  //SECTION HOOK호출 영역
  const [settings, updateSettings] = useUserSettings();
  //!SECTION HOOK호출 영역

  return (
    <div className="flex w-full flex-col gap-6 pb-8">
      <h1 className="text-yds-s2 text-primary-100 mt-4">설정</h1>

      <div className="flex flex-col divide-y divide-white/8">
        {/* 1. 이미지 스타일 (시안 C: 우측 컴팩트 필 토글 + 3종 동일 크기 미리보기) */}
        <section className="flex flex-col gap-4 pb-5">
          <div className="flex items-center justify-between gap-3">
            <div className="flex flex-col gap-0.5">
              <span className="text-yds-b2 font-medium text-white">이미지 스타일</span>
              <span className="text-yds-c2r text-white/50">선수 · 트로피 · 팀 로고</span>
            </div>

            <div
              role="radiogroup"
              aria-label="이미지 스타일 선택"
              className="flex shrink-0 items-center gap-1 rounded-lg bg-white/8 p-1"
            >
              {IMAGE_STYLE_OPTIONS.map((option) => {
                const selected = settings.image_style === option.value;
                return (
                  <button
                    key={option.value}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    onClick={() => updateSettings({ image_style: option.value })}
                    className={`cursor-pointer rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                      selected ? "bg-primary-100 text-black" : "text-white/60 hover:text-white"
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex items-center justify-around py-2">
            {PREVIEW_ITEMS.map((item) => (
              <div key={item.key} className="flex flex-col items-center gap-2">
                <div
                  className={`flex h-14 w-14 shrink-0 items-center justify-center ${
                    item.isRound ? "overflow-hidden rounded-full bg-white/8" : ""
                  }`}
                >
                  <PlayerImage
                    src={item.src}
                    alt={`${item.label} 이미지 미리보기`}
                    className={item.isRound ? "h-full w-full object-cover" : "h-full w-full object-contain"}
                  />
                </div>
                <span className="text-yds-c2r text-white/55">{item.label}</span>
              </div>
            ))}
          </div>
        </section>

        {/* 2. 스포일러 방지 */}
        <section className="flex items-center justify-between gap-3 py-4">
          <div className="flex flex-col gap-0.5">
            <span className="text-yds-b2 font-medium text-white">스포일러 방지</span>
            <span className="text-yds-c2r text-white/50">경기 스코어를 가려두고 탭하면 공개해요</span>
          </div>
          <Switch
            checked={settings.spoiler_prevention}
            onCheckedChange={(checked: boolean) => updateSettings({ spoiler_prevention: checked })}
            aria-label="스포일러 방지"
          />
        </section>

        {/* 3. 미운영 경기 숨기기 */}
        <section className="flex items-center justify-between gap-3 py-4">
          <div className="flex flex-col gap-0.5">
            <span className="text-yds-b2 font-medium text-white">미운영 경기 숨기기</span>
            <span className="text-yds-c2r text-white/50">평점 미운영 경기를 지난 경기와 도감에서 숨겨요</span>
          </div>
          <Switch
            checked={settings.hide_non_operated_matches}
            onCheckedChange={(checked: boolean) => updateSettings({ hide_non_operated_matches: checked })}
            aria-label="미운영 경기 숨기기"
          />
        </section>
      </div>
    </div>
  );
};

export default AuthInfoSettings;
