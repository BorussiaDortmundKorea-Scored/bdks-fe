import { useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "@youngduck/yd-ui";
import { OverlayProvider, useOverlay } from "@youngduck/yd-ui/Overlays";

import { type IPlayer } from "@admin/admin-player/api/admin-player-api";

import FavoritePlayerPicker from "@auth/components/favorite-player-picker/favorite-player-picker";
import FavoritePlayerSelectModal from "@auth/components/favorite-player-picker/favorite-player-select-modal";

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
    id: "p-nmecha",
    name: "Felix Nmecha",
    korean_name: "펠릭스 은메차",
    jersey_number: 8,
    nationality: "독일",
    head_profile_image_url: `${DEV_STORAGE}/head_nmecha.png`,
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
    id: "p-beier",
    name: "Maximilian Beier",
    korean_name: "막시밀리안 바이어",
    jersey_number: 14,
    nationality: "독일",
    head_profile_image_url: `${DEV_STORAGE}/head_beier.png`,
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

const InteractivePicker = ({ initialPlayerId, disabled = false }: { initialPlayerId?: string; disabled?: boolean }) => {
  const [selectedId, setSelectedId] = useState<string | undefined>(initialPlayerId);
  return (
    <div className="bdks-container bg-background-primary p-4">
      <FavoritePlayerPicker
        players={MOCK_PLAYERS}
        selectedPlayerId={selectedId}
        onSelect={setSelectedId}
        disabled={disabled}
      />
    </div>
  );
};

const meta: Meta<typeof FavoritePlayerPicker> = {
  title: "Auth/FavoritePlayerPicker",
  component: FavoritePlayerPicker,
};

export default meta;

type Story = StoryObj<typeof FavoritePlayerPicker>;

export const Default: Story = {
  render: () => <InteractivePicker />,
};

export const WithSelectedLegend: Story = {
  render: () => <InteractivePicker initialPlayerId="p-reus" />,
};

const ModalTriggerDemo = () => {
  const [selectedId, setSelectedId] = useState<string | undefined>("p-reus");
  const overlay = useOverlay();
  const selectedPlayer = MOCK_PLAYERS.find((p) => p.id === selectedId);

  const handleOpenModal = () => {
    overlay.modalOpen({
      config: { size: "md" },
      content: (onClose) => (
        <FavoritePlayerSelectModal
          players={MOCK_PLAYERS}
          initialPlayerId={selectedId}
          onConfirm={setSelectedId}
          onClose={onClose}
        />
      ),
    });
  };

  return (
    <div className="bdks-container bg-background-primary flex min-h-[360px] flex-col items-start gap-4 p-4">
      <div className="text-yds-b2 text-white">
        현재 선택된 선수: {selectedPlayer ? selectedPlayer.korean_name || selectedPlayer.name : "없음"}
      </div>
      <Button type="button" size="md" variant="outlined" color="primary" onClick={handleOpenModal}>
        최애 선수 변경 모달 열기
      </Button>
    </div>
  );
};

export const Disabled: Story = {
  render: () => <InteractivePicker initialPlayerId="p-hummels" disabled />,
};

export const InsideModal: Story = {
  render: () => (
    <OverlayProvider>
      <ModalTriggerDemo />
    </OverlayProvider>
  ),
};
