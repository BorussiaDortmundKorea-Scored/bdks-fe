import AuthInfoSettings from "./auth-info-settings";
import type { Meta, StoryObj } from "@storybook/react-vite";

import { BackButton } from "@shared/components/layout/header/buttons";
import Header from "@shared/components/layout/header/header";
import { type IUserSettings, resetUserSettingsForTest, updateUserSettings } from "@shared/stores/user-settings-store";

const withInitialSettings = (initial: Partial<IUserSettings>) => {
  resetUserSettingsForTest();
  updateUserSettings(initial, { syncToDb: false });
};

const meta: Meta<typeof AuthInfoSettings> = {
  title: "Auth/AuthInfo/AuthInfoSettings",
  component: AuthInfoSettings,
  parameters: {
    layout: "fullscreen",
  },
  decorators: [
    (Story) => (
      <div className="bg-background-primary min-h-screen w-full max-w-[430px] px-4 text-white">
        <Header options={{ leftIcon: <BackButton /> }} />
        <Story />
      </div>
    ),
  ],
};

export default meta;

type Story = StoryObj<typeof AuthInfoSettings>;

export const DefaultAnime: Story = {
  name: "기본값 (애니메이션)",
  decorators: [
    (Story) => {
      withInitialSettings({
        image_style: "anime",
        spoiler_prevention: false,
        hide_non_operated_matches: false,
      });
      return <Story />;
    },
  ],
};

export const RealWithTogglesEnabled: Story = {
  name: "실사 + 스포일러 방지·미운영 숨김 ON",
  decorators: [
    (Story) => {
      withInitialSettings({
        image_style: "real",
        spoiler_prevention: true,
        hide_non_operated_matches: true,
      });
      return <Story />;
    },
  ],
};
