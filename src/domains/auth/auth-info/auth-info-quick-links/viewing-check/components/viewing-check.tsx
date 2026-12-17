/**
 * 작성자: KYD
 * 기능: 직관 띠부띠부씰 도감 UI
 * 프로세스 설명: 평점을 입력한 경기는 컬러로 활성화되고 미입력 경기는 회색으로 표시
 */
import { useGetViewingMatches } from "@auth/auth-info/auth-info-quick-links/viewing-check/api/react-query-api/use-get-viewing-matches";
import { type IViewingMatch } from "@auth/auth-info/auth-info-quick-links/viewing-check/api/viewing-check-api";
import ViewingCheckWrapper from "@auth/auth-info/auth-info-quick-links/viewing-check/components/wrapper/viewing-check-wrapper";

import PlayerImage from "@shared/components/player-image/player-image";
import { useUserSettings } from "@shared/stores/user-settings-store";

interface IViewingCardProps {
  match: IViewingMatch;
}

const ViewingCard = ({ match }: IViewingCardProps) => {
  const isNotOperated = match.is_rating_enabled === false;
  const isViewed = !isNotOperated && match.has_viewing_check;

  return (
    <div
      className={`group relative flex flex-col overflow-hidden rounded-lg border-2 transition-all ${
        isViewed
          ? "border-primary-400 bg-background-tertiary"
          : isNotOperated
            ? "bg-background-tertiary/70 border-white/15"
            : "bg-background-tertiary border-black"
      }`}
      aria-label={`${match.opponent_team_name} - ${isNotOperated ? "평점 미운영" : isViewed ? "관람완료" : "미관람"}`}
    >
      {/* 팀 로고 이미지 */}
      <div className="flex aspect-square items-center justify-center">
        {match.opponent_team_logo_image_url ? (
          <PlayerImage
            src={match.opponent_team_logo_image_url}
            alt={`${match.opponent_team_name} 로고`}
            className={`h-full w-full object-contain transition-all ${isViewed ? "" : "opacity-30 grayscale"}`}
            loading="lazy"
            decoding="async"
          />
        ) : (
          <div
            className={`text-yds-b1 flex h-full w-full items-center justify-center rounded-full ${
              isViewed ? "bg-background-secondary text-primary-50" : "bg-background-secondary/50 text-primary-100"
            }`}
          >
            ?
          </div>
        )}
      </div>

      {/* 카드 하단 정보 */}
      <div
        className={`w-full pb-2 ${isViewed ? "text-white" : isNotOperated ? "text-white/50" : "text-black"} text-center`}
      >
        <p className="text-yds-c1m truncate">{match.opponent_team_name}</p>
        <p className="text-yds-c2r truncate">
          {match.competition_name}&nbsp;
          {match.round_name}
        </p>
        <p className="text-yds-c2r truncate">{match.home_away}</p>
      </div>

      {/* 관람완료 / 미운영 뱃지 */}
      {isNotOperated ? (
        <div className="absolute top-0 right-0">
          <div className="text-yds-c1r rounded-bl-lg bg-neutral-700 px-1.5 py-0.5 text-white/80">미운영</div>
        </div>
      ) : isViewed ? (
        <div className="absolute top-0 right-0">
          <div className="text-yds-c1r text-secondary-400 rounded-bl-lg bg-(--color-primary-400) px-1.5 py-0.5">
            직관
          </div>
        </div>
      ) : null}
    </div>
  );
};

const ViewingCheck = () => {
  //SECTION HOOK호출 영역
  const { data: matches } = useGetViewingMatches();
  const [settings] = useUserSettings();
  //!SECTION HOOK호출 영역

  //SECTION 상태값 영역
  // 평점 미운영 경기는 도감에 '미운영' 카드로 표시하되 수집 모수(total)에서는 제외한다
  const operatedMatches = matches.filter((m) => m.is_rating_enabled !== false);
  const visibleMatches = settings.hide_non_operated_matches ? operatedMatches : matches;
  const viewedCount = operatedMatches.filter((m) => m.has_viewing_check).length;
  const totalCount = operatedMatches.length;
  //!SECTION 상태값 영역

  return (
    <ViewingCheckWrapper>
      {/* 수집 현황 헤더 */}
      <div className="flex items-center justify-between">
        <h2 className="text-yds-b1 text-primary-50">직관 띠부띠부씰</h2>
        <span className="text-yds-b2 text-primary-100">
          <span className="text-primary-400">{viewedCount}</span> / {totalCount}
        </span>
      </div>

      {/* 진행률 바 */}
      <div className="bg-background-tertiary h-2 w-full overflow-hidden rounded-full">
        <div
          className="h-full rounded-full bg-(--color-primary-400) transition-all duration-500"
          style={{ width: totalCount > 0 ? `${(viewedCount / totalCount) * 100}%` : "0%" }}
        />
      </div>

      {/* 도감 그리드 */}
      {visibleMatches.length === 0 ? (
        <div className="card-navy-50 bg-background-tertiary text-yds-b3 text-primary-50 rounded-lg py-10 text-center">
          등록된 경기가 없습니다.
        </div>
      ) : (
        <div className="grid grid-cols-3 gap-2" data-testid="viewing-check-grid">
          {visibleMatches.map((match) => (
            <ViewingCard key={match.id} match={match} />
          ))}
        </div>
      )}
    </ViewingCheckWrapper>
  );
};

export default ViewingCheck;
