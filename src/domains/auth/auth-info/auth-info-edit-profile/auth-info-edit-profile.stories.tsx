import { Suspense } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import type { User } from "@supabase/supabase-js";
import { OverlayProvider } from "@youngduck/yd-ui/Overlays";
import { HttpResponse, http } from "msw";

import { type IPlayer } from "@admin/admin-player/api/admin-player-api";

import AuthInfoEditProfile from "@auth/auth-info/auth-info-edit-profile/auth-info-edit-profile";
import { AuthContext } from "@auth/contexts/AuthContext";

import { BackButton } from "@shared/components/layout/header/buttons";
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
  user: { id: "story-user-id" } as User,
  session: null,
  profile: {
    id: "story-user-id",
    nickname: "보돌코팬",
    favorite_player: "p-reus",
    is_admin: false,
    points: 120,
    created_at: "2026-01-01T00:00:00.000Z",
    updated_at: "2026-01-01T00:00:00.000Z",
  },
  signOut: async () => {},
  deleteAccount: async () => ({ success: true }),
  refreshProfile: async () => {},
};

const meta: Meta<typeof AuthInfoEditProfile> = {
  title: "Auth/AuthInfoEditProfile",
  component: AuthInfoEditProfile,
  decorators: [
    (Story) => (
      <OverlayProvider>
        <AuthContext.Provider value={MOCK_AUTH_VALUE}>
          <div className="bdks-container bg-background-primary">
            <Header options={{ leftIcon: <BackButton /> }} />
            <Suspense fallback={<div className="text-white">불러오는 중...</div>}>
              <Story />
            </Suspense>
          </div>
        </AuthContext.Provider>
      </OverlayProvider>
    ),
  ],
  parameters: {
    msw: {
      handlers: [
        http.post("*/rest/v1/rpc/get_all_players", () => HttpResponse.json(MOCK_PLAYERS)),
        http.post("*/rest/v1/rpc/update_profile", async ({ request }) => {
          const body = (await request.json()) as { p_nickname?: string; p_favorite_player?: string | null };
          return HttpResponse.json({
            ...MOCK_AUTH_VALUE.profile,
            nickname: body.p_nickname ?? MOCK_AUTH_VALUE.profile.nickname,
            favorite_player: body.p_favorite_player ?? null,
            updated_at: new Date().toISOString(),
          });
        }),
      ],
    },
  },
};

export default meta;

type Story = StoryObj<typeof AuthInfoEditProfile>;

/** 내 정보 수정 — 현재 최애 선수 요약 카드 + 모달 변경 흐름 QA */
export const Default: Story = {};
