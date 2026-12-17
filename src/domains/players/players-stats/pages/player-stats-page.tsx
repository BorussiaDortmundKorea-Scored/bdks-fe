/**
 * 작성자: KYD
 * 기능: 선수 통계 페이지 — 선수 프로필 + 출전 경기 전체 통합 평점 추이
 * 프로세스 설명: 프로세스 복잡시 노션링크 첨부권장
 */
import { useParams } from "react-router-dom";

import { useGetPlayerStats } from "@players/players-stats/api/react-query-api/use-get-player-stats";
import PlayersStatsTrendErrorFallback from "@players/players-stats/players-stats-trend/components/error/players-stats-trend-error-fallback";
import PlayersStatsTrend from "@players/players-stats/players-stats-trend/components/players-stats-trend";
import PlayersStatsTrendSkeleton from "@players/players-stats/players-stats-trend/components/skeleton/players-stats-trend-skeleton";

import BottomNavigationBar from "@shared/components/layout/footer/bottom-navigation-bar";
import BackButton from "@shared/components/layout/header/buttons/back-button";
import Header from "@shared/components/layout/header/header";
import PlayerImage from "@shared/components/player-image/player-image";
import { usePageTransition } from "@shared/hooks/use-page-transition";
import LayoutWithHeaderFooter from "@shared/provider/layout-with-header-footer";
import ReactQueryBoundary from "@shared/provider/react-query-boundary";

//SECTION 리렌더링이 불필요한영역: 매직넘버, 문자열, 상수
const headerOptions = {
  leftIcon: <BackButton />,
};
//!SECTION 리렌더링이 불필요한영역: 매직넘버, 문자열, 상수

const PlayerStatsPage = () => {
  //SECTION HOOK호출 영역
  const { pageRef } = usePageTransition();
  const { playerId } = useParams<{ playerId: string }>() as { playerId: string };
  const { data: playerStats } = useGetPlayerStats({ player_id: playerId });
  //!SECTION HOOK호출 영역

  //SECTION 상태값 영역

  //!SECTION 상태값 영역

  //SECTION 메서드 영역

  //!SECTION 메서드 영역
  return (
    <div className="bdks-container" ref={pageRef}>
      <Header options={headerOptions} />
      <LayoutWithHeaderFooter>
        {/* 선수 이미지 영역 */}
        <div className="flex flex-col items-start gap-3">
          <PlayerImage
            src={playerStats.full_profile_image_url}
            alt={playerStats.korean_name}
            className="mx-auto h-[300px] w-[300px] rounded-lg object-cover"
          />
          <div className="w-full text-center">
            <h2 className="text-primary-100 text-yds-s2">{playerStats.korean_name}</h2>
          </div>
        </div>
        {/* 선수 통합 평점 추이 */}
        <ReactQueryBoundary skeleton={<PlayersStatsTrendSkeleton />} errorFallback={PlayersStatsTrendErrorFallback}>
          <PlayersStatsTrend playerId={playerId} />
        </ReactQueryBoundary>
      </LayoutWithHeaderFooter>
      <BottomNavigationBar />
    </div>
  );
};

export default PlayerStatsPage;
