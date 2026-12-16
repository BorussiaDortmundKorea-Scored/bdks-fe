import type { Meta, StoryObj } from "@storybook/react-vite";
import { HttpResponse, http } from "msw";

import { AuthContext } from "@auth/contexts/AuthContext";

import PlayersStatsTrendErrorFallback from "@players/players-stats/players-stats-trend/components/error/players-stats-trend-error-fallback";
import PlayersStatsTrend from "@players/players-stats/players-stats-trend/components/players-stats-trend";
import PlayersStatsTrendSkeleton from "@players/players-stats/players-stats-trend/components/skeleton/players-stats-trend-skeleton";

import { storybookKakaoAuthMock } from "@shared/mocks/constants/storybook-auth-mock-data";
import ReactQueryBoundary from "@shared/provider/react-query-boundary";

const meta: Meta<typeof PlayersStatsTrend> = {
  title: "Players/PlayersStats/PlayersStatsTrend",
  component: PlayersStatsTrend,
  args: {
    playerId: "player-123",
  },
  decorators: [
    // 차트가 useAuth 로 user.id 를 읽으므로 Provider 없이는 렌더 전에 throw 된다
    (Story) => (
      <AuthContext.Provider value={storybookKakaoAuthMock}>
        <ReactQueryBoundary skeleton={<PlayersStatsTrendSkeleton />} errorFallback={PlayersStatsTrendErrorFallback}>
          <div className="bg-background-primary px-4 py-6">
            <Story />
          </div>
        </ReactQueryBoundary>
      </AuthContext.Provider>
    ),
  ],
};

export default meta;

type Story = StoryObj<typeof PlayersStatsTrend>;

export const Iphone5: Story = {
  globals: { viewport: { value: "iphone5", isRotated: false } },
};

export const Iphone12: Story = {
  globals: { viewport: { value: "iphone12", isRotated: false } },
};

export const GalaxyS24: Story = {
  globals: { viewport: { value: "GalaxyS24", isRotated: false } },
};

export const Empty: Story = {
  parameters: {
    msw: {
      handlers: [
        http.post("*/rest/v1/rpc/get_player_rating_trend", () =>
          HttpResponse.json({
            summary: { appearances: 0, goals: 0, assists: 0, avg_rating: null, my_avg_rating: null, rating_count: 0 },
            matches: [],
          }),
        ),
      ],
    },
  },
};

export const Loading: Story = {
  parameters: {
    msw: {
      handlers: [
        http.post("*/rest/v1/rpc/get_player_rating_trend", async () => {
          await new Promise((resolve) => setTimeout(resolve, 999999));
          return HttpResponse.json({});
        }),
      ],
    },
  },
};

export const Error: Story = {
  parameters: {
    msw: {
      handlers: [
        http.post("*/rest/v1/rpc/get_player_rating_trend", () => {
          return new HttpResponse(null, { status: 500 });
        }),
      ],
    },
  },
};
