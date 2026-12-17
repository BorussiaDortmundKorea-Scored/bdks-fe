/**
 * 작성자: KYD
 * 기능:
 * 프로세스 설명: 프로세스 복잡시 노션링크 첨부권장
 */
import { Link } from "react-router-dom";

import { useGetAllFinishMatchLists } from "../api/react-query-api/use-get-all-finish-match-lists";
import MatchesHistoryWrapper from "./wrapper/matches-history-wrapper";
import { HorizonDragScroll } from "@youngduck/yd-ui/HorizonDragScroll";

import { createMatchRatingsPath } from "@shared/constants/routes";
import { SUPABASE_STORAGE_URL } from "@shared/constants/supabse-storage";
import { useUserSettings } from "@shared/stores/user-settings-store";

//SECTION 리렌더링이 불필요한영역: 매직넘버, 문자열, 상수
const CARD_SECTION_IMAGE = `${SUPABASE_STORAGE_URL}/dortmund/card_section.png`;
//SECTION 리렌더링이 불필요한영역: 매직넘버, 문자열, 상수

const MatchesHistory = () => {
  //SECTION HOOK호출 영역
  const finishMatchLists = useGetAllFinishMatchLists();
  const [settings] = useUserSettings();
  //!SECTION HOOK호출 영역

  const visibleMatches = settings.hide_non_operated_matches
    ? finishMatchLists.filter((match) => match.is_rating_enabled !== false)
    : finishMatchLists;

  //SECTION 메서드 영역

  return (
    <MatchesHistoryWrapper>
      {/* 가로 스크롤 컨테이너 */}
      <HorizonDragScroll as="ul" className="w-full gap-5" data-testid="scroll-container">
        {visibleMatches.map((match) => (
          <li key={match.id} className="w-[180px] shrink-0">
            <Link to={createMatchRatingsPath(match.id)} className="flex w-full flex-col gap-2 hover:cursor-pointer">
              <div className="relative">
                <img
                  src={CARD_SECTION_IMAGE}
                  alt="Yellow Wall"
                  className={`h-[90px] w-[180px] rounded object-cover ${match.is_rating_enabled === false ? "opacity-65 grayscale" : ""}`}
                />
                {match.is_rating_enabled === false && (
                  <span className="text-yds-c2r absolute top-1.5 right-1.5 rounded bg-neutral-800/90 px-1.5 py-0.5 text-white/80">
                    미운영
                  </span>
                )}
              </div>
              <div className="flex flex-col text-white">
                <div className="text-yds-c1m truncate">
                  도르트문트({match.text_home_away === "HOME" ? "홈" : "원정"}) vs {match.opponent_name}
                </div>
                <div className="text-primary-100 text-yds-c1r">
                  {match.season} {match.league_name} {match.round_name}
                </div>
              </div>
            </Link>
          </li>
        ))}
      </HorizonDragScroll>
    </MatchesHistoryWrapper>
  );
};

export default MatchesHistory;
