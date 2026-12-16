import { HttpResponse, http } from "msw";

import PlayerRatingTrendDummy from "@players/players-stats/players-stats-trend/mocks/player-rating-trend-dummy.json";

export const PlayerRatingTrendHandlers = [
  http.post("*/rest/v1/rpc/get_player_rating_trend", () => {
    return HttpResponse.json(PlayerRatingTrendDummy);
  }),
];
