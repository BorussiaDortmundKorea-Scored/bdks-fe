import { Suspense, useMemo, useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { OverlayProvider } from "@youngduck/yd-ui/Overlays";
import { HttpResponse, http } from "msw";

import { type IPlayer } from "@admin/admin-player/api/admin-player-api";

import AuthProfile, { type OnboardingStep } from "@auth/auth-profile/components/auth-profile";
import { AuthContext } from "@auth/contexts/AuthContext";

import { BackButton } from "@shared/components/layout/header/buttons";
import LogoutButton from "@shared/components/layout/header/buttons/logout-button";
import Header from "@shared/components/layout/header/header";

const DEV_STORAGE = "https://cbslhrnoayazuoyukqxg.supabase.co/storage/v1/object/public/players/head";

const MOCK_PLAYERS: IPlayer[] = [
  {
    id: "p-kobel",
    name: "Gregor Kobel",
    korean_name: "그레고르 코벨",
    jersey_number: 1,
    nationality: "스위스",
    head_profile_image_url: `${DEV_STORAGE}/head_kobel.png`,
    full_profile_image_url: null,
    is_current_squad: true,
    created_at: null,
    updated_at: null,
  },
  {
    id: "p-schlotterbeck",
    name: "Nico Schlotterbeck",
    korean_name: "니코 슐로터벡",
    jersey_number: 4,
    nationality: "독일",
    head_profile_image_url: `${DEV_STORAGE}/head_schlotterbeck.png`,
    full_profile_image_url: null,
    is_current_squad: true,
    created_at: null,
    updated_at: null,
  },
  {
    id: "p-guirassy",
    name: "Serhou Guirassy",
    korean_name: "세루 기라시",
    jersey_number: 9,
    nationality: "기니",
    head_profile_image_url: `${DEV_STORAGE}/head_guirassy.png`,
    full_profile_image_url: null,
    is_current_squad: true,
    created_at: null,
    updated_at: null,
  },
  {
    id: "p-reus",
    name: "Marco Reus",
    korean_name: "마르코 로이스",
    jersey_number: 11,
    nationality: "독일",
    head_profile_image_url: `${DEV_STORAGE}/head_reus.png`,
    full_profile_image_url: null,
    is_current_squad: false,
    created_at: null,
    updated_at: null,
  },
  {
    id: "p-hummels",
    name: "Mats Hummels",
    korean_name: "마츠 훔멜스",
    jersey_number: 15,
    nationality: "독일",
    head_profile_image_url: `${DEV_STORAGE}/head_hummels.png`,
    full_profile_image_url: null,
    is_current_squad: false,
    created_at: null,
    updated_at: null,
  },
  {
    id: "p-piszczek",
    name: "Lukasz Piszczek",
    korean_name: "우카시 피슈체크",
    jersey_number: 26,
    nationality: "폴란드",
    head_profile_image_url: `${DEV_STORAGE}/head_piszczek.png`,
    full_profile_image_url: null,
    is_current_squad: false,
    created_at: null,
    updated_at: null,
  },
  {
    id: "p-weidenfeller",
    name: "Roman Weidenfeller",
    korean_name: "로만 바이덴펠러",
    jersey_number: 1,
    nationality: "독일",
    head_profile_image_url: `${DEV_STORAGE}/head_weidenfeller.png`,
    full_profile_image_url: null,
    is_current_squad: false,
    created_at: null,
    updated_at: null,
  },
  {
    id: "p-kuba",
    name: "Jakub Blaszczykowski",
    korean_name: "야쿠브 브와슈치코프스키",
    jersey_number: 16,
    nationality: "폴란드",
    head_profile_image_url: `${DEV_STORAGE}/head_kuba.png`,
    full_profile_image_url: null,
    is_current_squad: false,
    created_at: null,
    updated_at: null,
  },
  {
    id: "p-schmelzer",
    name: "Marcel Schmelzer",
    korean_name: "마르셀 슈멜처",
    jersey_number: 29,
    nationality: "독일",
    head_profile_image_url: `${DEV_STORAGE}/head_schmelzer.png`,
    full_profile_image_url: null,
    is_current_squad: false,
    created_at: null,
    updated_at: null,
  },
  {
    id: "p-weigl",
    name: "Julian Weigl",
    korean_name: "율리안 바이글",
    jersey_number: 33,
    nationality: "독일",
    head_profile_image_url: `${DEV_STORAGE}/head_weigl.png`,
    full_profile_image_url: null,
    is_current_squad: false,
    created_at: null,
    updated_at: null,
  },
  {
    id: "p-subotic",
    name: "Neven Subotic",
    korean_name: "네벤 수보티치",
    jersey_number: 4,
    nationality: "세르비아",
    head_profile_image_url: `${DEV_STORAGE}/head_subotic.png`,
    full_profile_image_url: null,
    is_current_squad: false,
    created_at: null,
    updated_at: null,
  },
  {
    id: "p-grosskreutz",
    name: "Kevin Grosskreutz",
    korean_name: "케빈 그로스크로이츠",
    jersey_number: 19,
    nationality: "독일",
    head_profile_image_url: `${DEV_STORAGE}/head_grosskreutz.png`,
    full_profile_image_url: null,
    is_current_squad: false,
    created_at: null,
    updated_at: null,
  },
  {
    id: "p-sancho",
    name: "Jadon Sancho",
    korean_name: "제이든 산초",
    jersey_number: 7,
    nationality: "잉글랜드",
    head_profile_image_url: `${DEV_STORAGE}/head_sancho.png`,
    full_profile_image_url: null,
    is_current_squad: false,
    created_at: null,
    updated_at: null,
  },
];

const MOCK_AUTH_VALUE = {
  user: null,
  session: null,
  profile: null,
  signOut: async () => {},
  deleteAccount: async () => ({ success: true }),
  refreshProfile: async () => {},
};

const AuthProfileStoryShell = () => {
  const [step, setStep] = useState<OnboardingStep>("nickname");
  const headerOptions = useMemo(
    () => ({
      leftIcon: step === "favoritePlayer" ? <BackButton /> : <LogoutButton />,
    }),
    [step],
  );

  return (
    <OverlayProvider>
      <AuthContext.Provider value={MOCK_AUTH_VALUE}>
        <div className="bdks-container bg-background-primary">
          <Header options={headerOptions} />
          <Suspense fallback={<div className="text-white">불러오는 중...</div>}>
            <AuthProfile onStepChange={setStep} />
          </Suspense>
        </div>
      </AuthContext.Provider>
    </OverlayProvider>
  );
};

const meta: Meta<typeof AuthProfile> = {
  title: "Auth/AuthProfile",
  component: AuthProfile,
  parameters: {
    msw: {
      handlers: [
        http.post("*/rest/v1/rpc/get_all_players", () => HttpResponse.json(MOCK_PLAYERS)),
        http.post("*/rest/v1/rpc/check_nickname_available", async ({ request }) => {
          const body = (await request.json()) as { p_nickname?: string };
          if (body?.p_nickname?.trim() === "중복닉네임") {
            return HttpResponse.json(
              {
                code: "PT409",
                details: null,
                hint: "이미 등록된 닉네임이에요",
                message: "NICKNAME_DUPLICATED",
              },
              { status: 409 },
            );
          }
          return HttpResponse.json(true);
        }),
        http.post("*/rest/v1/rpc/insert_auth_profile", async ({ request }) => {
          const body = (await request.json()) as { profile_nickname?: string; profile_favorite_player?: string };
          return HttpResponse.json({
            id: "story-user-id",
            nickname: body.profile_nickname ?? "보돌코팬",
            favorite_player: body.profile_favorite_player ?? null,
            role: "USER",
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
          });
        }),
      ],
    },
  },
};

export default meta;

type Story = StoryObj<typeof AuthProfile>;

/**
 * 2단계 Funnel 초기 프로필 설정.
 * 닉네임에 `"중복닉네임"`을 입력해 다음을 누르면 서버 중복 에러 인라인 표시를 확인할 수 있습니다.
 * Step 2로 이동하면 상단 Header 좌측 아이콘이 뒤로가기 버튼으로 전환됩니다.
 */
export const FunnelFlow: Story = {
  render: () => <AuthProfileStoryShell />,
};
