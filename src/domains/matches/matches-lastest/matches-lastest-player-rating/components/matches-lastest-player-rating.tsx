// src/domains/matches/matches-lastest/matches-lastest-player-rating/components/matches-lastest-player-rating.tsx
/**
 * 작성자: KYD
 * 기능: 실시간 평점 화면. Broadcast 방식 실시간 통신
 * 프로세스 설명: Supabase Broadcast를 사용한 실시간 평점 시스템
 */
import { useState } from "react";
import { useParams } from "react-router-dom";

import { useInsertMatchPlayerRating } from "../api/react-query-api/use-insert-match-player-rating";
import { useRealtimeMatchPlayerRating } from "../api/react-query-api/use-realtime-match-player-rating";
import RatingGaugeInput from "../rating-gauge-input/components/rating-gauge-input";
import type { IInsertPlayerRatingRequest } from "../types";
import { Button } from "@youngduck/yd-ui";
import { useOverlay } from "@youngduck/yd-ui/Overlays";

import { getDisplayTime, parseMinuteFromDisplayTime } from "@matches/utils/match-time-utils";

import CurrentMatchTime from "@shared/components/match/current-match-time";
import PlayerImage from "@shared/components/player-image/player-image";
// import { Camera } from "lucide-react";

import LayoutWithHeaderFooter from "@shared/provider/layout-with-header-footer";

const MatchesLastestPlayerRating = () => {
  //SECTION HOOK호출 영역
  const { matchId, playerId } = useParams();
  const [selectedRating, setSelectedRating] = useState<number>(6.0);
  const { toast } = useOverlay();

  // broadcast 방식 실시간 구독이 포함된 훅 사용
  const { data: playerRating } = useRealtimeMatchPlayerRating({
    matchId: matchId!,
    playerId: playerId!,
  });

  const { mutateAsync: insertMatchPlayerRating, isPending: isInserting } = useInsertMatchPlayerRating();
  const isRatingEnabled = playerRating.is_rating_enabled !== false;
  //!SECTION HOOK호출 영역

  //SECTION 메서드 영역
  const handleRatingChangeEnd = (rating: number) => {
    setSelectedRating(rating);
  };

  const handleInsertMatchPlayerRating = async () => {
    if (!isRatingEnabled) {
      toast({ content: "평점이 운영되지 않은 경기예요" });
      return;
    }
    const realTimeMatchTime = getDisplayTime(
      new Date(playerRating.match_start_time),
      new Date(playerRating.first_half_end_time),
      new Date(playerRating.second_half_start_time),
      new Date(playerRating.second_half_end_time),
      new Date(), // 현재 시간으로 실시간 계산
    );

    // 초를 제거하고 분만 추출
    const minuteForApi = parseMinuteFromDisplayTime(realTimeMatchTime);

    try {
      // 실시간 경기 시간 계산 (추가시간 포함)
      const request: IInsertPlayerRatingRequest = {
        match_id: matchId!,
        player_id: playerId!,
        minute: minuteForApi, // "전반 45+3'" 또는 "후반 12'" 형태
        rating: selectedRating,
      };

      await insertMatchPlayerRating(request);
    } catch {
      toast({ content: "해당 시간에 평점을 입력했습니다. 같은 분에는 평점을 한번만 입력할 수 있어요" });
    }
  };
  //!SECTION 메서드 영역

  return (
    <>
      <LayoutWithHeaderFooter>
        <div className="h-auto w-full py-6">
          <div className="flex flex-col gap-3">
            {/* 경기 정보 헤더 */}
            <div className="flex items-center justify-between">
              <div className="flex w-full flex-col flex-wrap gap-[2px]">
                <div className="text-yds-s2 text-white">도르트문트 vs {playerRating.opponent_team_name}</div>
                <div className="text-yds-b2 text-primary-100 flex w-full justify-between">
                  <div className="flex gap-2">
                    {playerRating.season} {playerRating.league_name} {playerRating.round_name}
                  </div>
                  <CurrentMatchTime
                    match_start_time={playerRating.match_start_time}
                    first_half_end_time={playerRating.first_half_end_time}
                    second_half_start_time={playerRating.second_half_start_time}
                    second_half_end_time={playerRating.second_half_end_time}
                    className="text-yds-b2 text-primary-100"
                  />
                </div>
              </div>
              {/* TODO: 카메라 버튼 기능 제공예정 */}
              {/* <Camera size={24} className="text-primary-100 cursor-pointer" /> */}
            </div>
            {/* 선수 이미지 영역 */}
            <div className="flex flex-col items-start gap-3">
              <PlayerImage
                src={playerRating.full_profile_image_url}
                alt={playerRating.korean_name}
                className="mx-auto h-[300px] w-[300px] rounded-lg object-cover"
              />
              <div className="w-full text-center">
                <h2 className="text-primary-100 text-yds-s2">{playerRating.korean_name}</h2>
              </div>
            </div>

            {/*선수 데이터 영역 */}
            <div className="bg-background-secondary flex flex-col gap-2 rounded-lg p-4">
              <div className="text-md flex items-center justify-between font-semibold">
                <span className="text-primary-100">Goal</span>
                <span className="text-white"> {playerRating.goals}</span>
              </div>
              <div className="text-md flex items-center justify-between font-semibold">
                <span className="text-primary-100">Assist</span>
                <span className="text-white"> {playerRating.assists}</span>
              </div>
              <div className="text-md flex items-center justify-between font-semibold">
                <span className="text-primary-100">보루센 실시간 평점</span>
                <span className="text-white">{isRatingEnabled ? ` ${playerRating.avg_rating} 점` : "평점 미운영"}</span>
              </div>
            </div>

            {/* 평점 입력 영역 */}
            {isRatingEnabled ? (
              <RatingGaugeInput
                value={selectedRating}
                onChangeEnd={handleRatingChangeEnd} // 드래그 완료 시에만 호출
                disabled={isInserting}
              />
            ) : (
              <div className="bg-background-secondary text-yds-b2 rounded-lg p-4 text-center text-white/70">
                실시간 평점이 운영되지 않아 평점을 입력할 수 없는 경기예요.
              </div>
            )}
          </div>
        </div>
      </LayoutWithHeaderFooter>
      <div className="flex h-auto w-full items-center justify-center">
        <Button size="full" onClick={handleInsertMatchPlayerRating} disabled={isInserting || !isRatingEnabled}>
          {isRatingEnabled ? "평점 입력하기" : "평점 미운영 경기"}
        </Button>
      </div>
    </>
  );
};

export default MatchesLastestPlayerRating;
