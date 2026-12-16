import { useSuspenseQuery } from "@tanstack/react-query";

import {
  type IGetPlayerRatingTrendRequest,
  type IPlayerRatingTrendResponse,
  getPlayerRatingTrend,
} from "@players/players-stats/players-stats-trend/api/player-rating-trend-api";
import { PLAYER_RATING_TREND_QUERY_KEYS } from "@players/players-stats/players-stats-trend/api/react-query-api/player-rating-trend-query-key";

import { TIME_UNIT } from "@shared/constants/time-unit";
import { handleSupabaseApiResponse } from "@shared/utils/sentry-utils";

export function useGetPlayerRatingTrend(request: IGetPlayerRatingTrendRequest) {
  const query = useSuspenseQuery<IPlayerRatingTrendResponse>({
    queryKey: [PLAYER_RATING_TREND_QUERY_KEYS.PLAYER_RATING_TREND, request],
    queryFn: async () => {
      const response = await getPlayerRatingTrend(request);
      return handleSupabaseApiResponse(response);
    },
    staleTime: TIME_UNIT.ONE_MINUTE * 5,
    gcTime: TIME_UNIT.ONE_MINUTE * 5,
  });

  const { data } = query;

  return { data };
}
