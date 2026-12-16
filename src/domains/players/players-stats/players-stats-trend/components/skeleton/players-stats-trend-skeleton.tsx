/**
 * 작성자: KYD
 * 기능: 선수 통합 평점 추이 스켈레톤 UI
 * 프로세스 설명: 기록 타일 3칸 + 평균 타일 2칸 + 차트 영역 형태로 자리를 잡아둔다
 */
import PlayersStatsTrendWrapper from "@players/players-stats/players-stats-trend/components/wrapper/players-stats-trend-wrapper";

const RECORD_TILE_COUNT = 3;
const RATING_TILE_COUNT = 2;

const PlayersStatsTrendSkeleton = () => {
  //SECTION HOOK호출 영역

  //!SECTION HOOK호출 영역

  //SECTION 상태값 영역
  const recordTiles = Array.from({ length: RECORD_TILE_COUNT }, (_, index) => index);
  const ratingTiles = Array.from({ length: RATING_TILE_COUNT }, (_, index) => index);
  //!SECTION 상태값 영역

  //SECTION 메서드 영역

  //!SECTION 메서드 영역

  return (
    <PlayersStatsTrendWrapper>
      <div data-testid="players-stats-trend-skeleton" className="flex animate-pulse flex-col gap-4">
        <div className="grid grid-cols-3 gap-2">
          {recordTiles.map((index) => (
            <div key={index} className="bg-background-tertiary h-[56px] rounded" />
          ))}
        </div>
        <div className="grid grid-cols-2 gap-2">
          {ratingTiles.map((index) => (
            <div key={index} className="bg-background-tertiary h-[42px] rounded" />
          ))}
        </div>
        <div className="bg-background-tertiary h-[306px] w-full rounded" />
      </div>
    </PlayersStatsTrendWrapper>
  );
};

export default PlayersStatsTrendSkeleton;
