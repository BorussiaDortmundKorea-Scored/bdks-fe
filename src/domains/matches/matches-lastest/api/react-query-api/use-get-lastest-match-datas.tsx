// src/domains/matches/matches-lastest/api/react-query-api/use-get-latest-match-datas.tsx
import { useEffect } from "react";

import { useQueryClient, useSuspenseQueries } from "@tanstack/react-query";

import {
  type IMatchesLastestInformation,
  type IMatchesLastestPlayer,
  getLatestMatchInformation,
  getLatestMatchLiveFormation,
} from "@matches/matches-lastest/api/matches-lastest-api";
import { MATCHES_LASTEST_QUERY_KEYS } from "@matches/matches-lastest/api/react-query-api/matches-lastest-query-key";

import { supabase } from "@shared/api/config/supabaseClient";
import { type FormationLines, type IFormationPlayer } from "@shared/components/match/formation/formation-types";
import { TIME_UNIT } from "@shared/constants/time-unit";
import { handleSupabaseApiResponse } from "@shared/utils/sentry-utils";

export function useGetLatestMatchDatas() {
  const queryClient = useQueryClient();

  const results = useSuspenseQueries({
    queries: [
      {
        queryKey: [MATCHES_LASTEST_QUERY_KEYS.LATEST_MATCH_LIVE_FORMATION],
        queryFn: async () => {
          const response = await getLatestMatchLiveFormation();
          return handleSupabaseApiResponse(response);
        },
        staleTime: TIME_UNIT.ONE_SECOND * 30, // 실시간 평점이므로 짧게
        gcTime: TIME_UNIT.ONE_SECOND * 30,
      },
      {
        queryKey: [MATCHES_LASTEST_QUERY_KEYS.LATEST_MATCH_INFORMATION],
        queryFn: async () => {
          const response = await getLatestMatchInformation();
          return handleSupabaseApiResponse(response);
        },
        staleTime: TIME_UNIT.ONE_MINUTE * 5, // 정적 데이터이므로 길게
        gcTime: TIME_UNIT.ONE_MINUTE * 5,
      },
    ],
  });

  const [formationResult, informationResult] = results;

  // 실시간 소켓통신 통합
  useEffect(() => {
    const matchId = informationResult.data.match_id;
    const allPlayersChannelName = `match-${matchId}-all-players`;

    const invalidateFormation = () => {
      queryClient.invalidateQueries({
        queryKey: [MATCHES_LASTEST_QUERY_KEYS.LATEST_MATCH_LIVE_FORMATION],
      });
    };

    const channel = supabase
      .channel(allPlayersChannelName)
      .on("broadcast", { event: "player_rating_updated" }, invalidateFormation)
      .on("broadcast", { event: "lineup_updated" }, invalidateFormation)
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [informationResult.data.match_id, queryClient]);

  // 공용 FormationBoard 가 쓰는 모양(IFormationPlayer)으로 맞춰서 내보낸다.
  // 평점 미운영 경기는 rating 을 비워 평점 배지를 숨긴다.
  const isRatingEnabled = informationResult.data.is_rating_enabled !== false;
  const toFormationPlayer = (player: IMatchesLastestPlayer): IFormationPlayer => ({
    playerId: player.player_id,
    name: player.player_name,
    imageUrl: player.profile_image_url,
    rating: isRatingEnabled ? player.avg_rating : undefined,
    isCaptain: player.is_captain,
    goals: player.goals,
    yellowCards: player.yellow_cards,
    isSentOff: player.is_sent_off,
    subInMinute: player.sub_in_minute,
    subOutMinute: player.sub_out_minute,
  });

  // 선발과 후보 분리
  const startingPlayers = formationResult.data.filter((player) => player.is_playing);

  // 선발 선수들을 라인별로 그룹화
  const playingMembers = startingPlayers.reduce((acc, player) => {
    const lineNumber = player.line_number;
    if (!acc[lineNumber]) {
      acc[lineNumber] = [];
    }
    acc[lineNumber].push(toFormationPlayer(player));
    return acc;
  }, {} as FormationLines);

  // 교체 명단: 출전후 교체 + 비출전
  const notPlayingPlayers = formationResult.data.filter((player) => !player.is_playing);
  const substitutedOutPlayers = notPlayingPlayers
    .filter((player) => player.sub_out_minute !== null)
    .map(toFormationPlayer);
  const unusedPlayers = notPlayingPlayers.filter((player) => player.sub_out_minute === null).map(toFormationPlayer);

  return {
    playingMembers, // 현재 뛰고 있는 선수들 (1-5선)
    substitutedOutPlayers, // 교체로 빠진 선수들
    unusedPlayers, // 미출전 선수들
    information: informationResult.data as IMatchesLastestInformation,
  };
}
