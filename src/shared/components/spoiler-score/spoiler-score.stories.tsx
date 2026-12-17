import SpoilerScore from "./spoiler-score";
import type { Meta, StoryObj } from "@storybook/react-vite";

import { resetUserSettingsForTest, updateUserSettings } from "@shared/stores/user-settings-store";

const meta: Meta<typeof SpoilerScore> = {
  title: "Shared/SpoilerScore",
  component: SpoilerScore,
  parameters: {
    layout: "centered",
  },
  decorators: [
    (Story) => (
      <div className="bg-background-primary rounded-lg p-6 text-white">
        <Story />
      </div>
    ),
  ],
};

export default meta;

type Story = StoryObj<typeof SpoilerScore>;

export const SpoilerOff: Story = {
  name: "스포일러 방지 OFF (기본)",
  decorators: [
    (Story) => {
      resetUserSettingsForTest();
      return <Story />;
    },
  ],
  args: {
    children: <span className="text-primary-100 text-lg font-bold">2 : 1</span>,
  },
};

export const SpoilerOnDefault: Story = {
  name: "스포일러 방지 ON (기본 문구)",
  decorators: [
    (Story) => {
      resetUserSettingsForTest();
      updateUserSettings({ spoiler_prevention: true }, { syncToDb: false });
      return <Story />;
    },
  ],
  args: {
    children: <span className="text-primary-100 text-lg font-bold">2 : 1</span>,
  },
};

export const SpoilerOnCompact: Story = {
  name: "스포일러 방지 ON (컴팩트)",
  decorators: [
    (Story) => {
      resetUserSettingsForTest();
      updateUserSettings({ spoiler_prevention: true }, { syncToDb: false });
      return <Story />;
    },
  ],
  args: {
    compact: true,
    children: <span className="text-primary-100 text-lg font-bold">2 : 1</span>,
  },
};
