/**
 * 작성자: KYD
 * 기능: 선수 통합 평점 추이 에러 폴백 UI
 * 프로세스 설명: 데이터 로딩 실패 시 에러 메시지와 재시도 버튼 표시
 */
import PlayersStatsTrendWrapper from "@players/players-stats/players-stats-trend/components/wrapper/players-stats-trend-wrapper";

import type { ErrorFallbackProps } from "@shared/provider/react-query-boundary";

const PlayersStatsTrendErrorFallback = ({ resetErrorBoundary }: ErrorFallbackProps) => {
  //SECTION HOOK호출 영역

  //!SECTION HOOK호출 영역

  //SECTION 상태값 영역

  //!SECTION 상태값 영역

  //SECTION 메서드 영역

  //!SECTION 메서드 영역

  return (
    <PlayersStatsTrendWrapper>
      <div
        data-testid="players-stats-trend-error"
        className="flex flex-col items-center justify-center gap-2 rounded-lg border border-gray-700 bg-gray-800 p-8"
      >
        <p className="text-lg font-semibold text-red-500">평점 추이를 불러올 수 없습니다</p>
        <p className="text-primary-100 text-sm">잠시 후 다시 시도해주세요</p>
        <button
          onClick={resetErrorBoundary}
          className="bg-primary-100 hover:bg-primary-200 mt-4 rounded px-4 py-2 text-sm text-white"
          type="button"
        >
          다시 시도
        </button>
      </div>
    </PlayersStatsTrendWrapper>
  );
};

export default PlayersStatsTrendErrorFallback;
