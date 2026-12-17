/**
 * 작성자: KYD
 * 기능: 평점 추이 그래프에서 선택한 경기 카드
 * 프로세스 설명: 모바일 툴팁은 손가락에 가리고 금방 사라져서, 선택한 경기 정보를 그래프 아래 고정 카드로 보여준다.
 *              상대는 이름보다 로고가 먼저 눈에 들어오므로 로고를 앞에 두고, 로고 미지정 팀은 첫 글자로 대신한다.
 */
import { type IPlayerRatingTrendMatch } from "@players/players-stats/players-stats-trend/api/player-rating-trend-api";
import {
  formatRating,
  getMatchResult,
} from "@players/players-stats/players-stats-trend/utils/players-stats-trend-utils";

import PlayerImage from "@shared/components/player-image/player-image";
import SpoilerScore from "@shared/components/spoiler-score/spoiler-score";

const RESULT_CLASS_NAME = {
  승: "bg-primary-100 text-black",
  무: "bg-gray-500 text-white",
  패: "bg-gray-700 text-white",
} as const;

interface IPlayersStatsTrendMatchCardProps {
  match: IPlayerRatingTrendMatch;
}

const PlayersStatsTrendMatchCard = ({ match }: IPlayersStatsTrendMatchCardProps) => {
  //SECTION HOOK호출 영역

  //!SECTION HOOK호출 영역

  //SECTION 상태값 영역
  const result = getMatchResult(match.our_score, match.opponent_score);
  const competition = [match.season, match.league_name, match.round_name].filter(Boolean).join(" ");
  //!SECTION 상태값 영역

  //SECTION 메서드 영역

  //!SECTION 메서드 영역

  return (
    <article
      data-testid="players-stats-trend-match-card"
      aria-label={`${match.match_date} ${match.opponent_name} 경기`}
      className="bg-background-tertiary flex flex-col gap-3 rounded p-3"
    >
      {/* 상대 · 대회 · 스코어 */}
      <div className="flex items-center gap-3">
        {match.opponent_logo_url ? (
          <PlayerImage
            src={match.opponent_logo_url}
            alt={`${match.opponent_name} 로고`}
            className="h-10 w-10 shrink-0 rounded-full bg-white object-contain p-1"
          />
        ) : (
          <div className="text-yds-b1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white font-semibold text-black">
            {match.opponent_name.charAt(0)}
          </div>
        )}
        <div className="flex min-w-0 flex-1 flex-col">
          <div className="flex items-center gap-1">
            <span className="text-yds-b1 truncate font-semibold text-white">{match.opponent_name}</span>
            <span className="text-yds-c2r text-gray-400">{match.text_home_away}</span>
          </div>
          <span className="text-yds-c2r truncate text-gray-400">
            {match.match_date} · {competition}
          </span>
        </div>
        <SpoilerScore compact resetKey={match.match_id}>
          <div className="flex shrink-0 items-center gap-2">
            <span className="text-yds-s2 font-semibold text-white">
              {match.our_score} - {match.opponent_score}
            </span>
            <span className={`text-yds-c2r rounded px-1.5 py-0.5 font-semibold ${RESULT_CLASS_NAME[result]}`}>
              {result}
            </span>
          </div>
        </SpoilerScore>
      </div>

      {/* 평점 · 기록 */}
      <dl className="grid grid-cols-3 gap-2 text-center">
        <div className="flex flex-col gap-0.5">
          <dt className="text-yds-c2r text-gray-400">내 평점</dt>
          <dd className="text-yds-b1 text-primary-100 font-semibold">{formatRating(match.my_rating)}</dd>
        </div>
        <div className="flex flex-col gap-0.5">
          <dt className="text-yds-c2r text-gray-400">보루센 평점</dt>
          <dd className="text-yds-b1 font-semibold text-white">
            {formatRating(match.avg_rating)}
            <span className="text-yds-c2r ml-1 font-normal text-gray-400">({match.rating_count}건)</span>
          </dd>
        </div>
        <div className="flex flex-col gap-0.5">
          <dt className="text-yds-c2r text-gray-400">기록</dt>
          <dd className="text-yds-b1 font-semibold text-white">
            {match.goals}골 {match.assists}도움
          </dd>
        </div>
      </dl>
    </article>
  );
};

export default PlayersStatsTrendMatchCard;
