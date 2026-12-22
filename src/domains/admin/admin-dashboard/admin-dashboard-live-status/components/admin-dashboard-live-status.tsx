/**
 * 작성자: KYD
 * 기능: 관리자 대시보드 - 라이브 평점 상태 카드 (1행 KPI)
 * 프로세스 설명: 현재 라이브 중인 경기(is_live = true)를 즉시 강조해 운영자의 라이브 미종료·미오픈 실수를 방지하고,
 *                평소 대기 상태에서는 다음 예정 경기와 D-Day를 표시한다.
 */
import { useGetAdminLiveMatchStatusSuspense } from "../api/react-query-api/use-get-admin-live-match-status-suspense";
import AdminDashboardLiveStatusWrapper from "./wrapper/admin-dashboard-live-status-wrapper";

const MS_PER_DAY = 1000 * 60 * 60 * 24;

const formatDDay = (dateStr: string): string => {
  const [year, month, day] = dateStr.split("-").map(Number);
  if (!year || !month || !day) return "";
  const today = new Date();
  const todayUtc = Date.UTC(today.getFullYear(), today.getMonth(), today.getDate());
  const targetUtc = Date.UTC(year, month - 1, day);
  const diffDays = Math.round((targetUtc - todayUtc) / MS_PER_DAY);
  if (diffDays <= 0) return "D-Day";
  return `D-${diffDays}`;
};

const AdminDashboardLiveStatus = () => {
  //SECTION HOOK호출 영역
  const { data: status } = useGetAdminLiveMatchStatusSuspense();
  //!SECTION HOOK호출 영역

  //SECTION 상태값 영역
  const isLive = status.live_count > 0;
  const dDayLabel = status.next_match_date ? formatDDay(status.next_match_date) : "";
  //!SECTION 상태값 영역

  return (
    <AdminDashboardLiveStatusWrapper>
      {isLive ? (
        <div className="flex w-full items-center justify-between gap-2 text-white">
          <div className="flex shrink-0 items-center gap-2">
            <span className="inline-block h-2.5 w-2.5 animate-pulse rounded-full bg-emerald-400" aria-hidden="true" />
            <span className="text-yds-b1 text-emerald-400">LIVE</span>
          </div>
          <div className="flex min-w-0 items-center gap-1.5">
            <span className="text-yds-c1m truncate text-white">
              {status.live_opponent_name ? `${status.live_opponent_name}전` : "진행 중"}
            </span>
            {status.live_count > 1 && (
              <span className="text-yds-c2r shrink-0 rounded bg-amber-500/20 px-1.5 py-0.5 text-amber-300">
                {status.live_count}건 중복
              </span>
            )}
          </div>
        </div>
      ) : (
        <div className="flex w-full items-center justify-between gap-2 text-white">
          <div className="flex shrink-0 items-center gap-2">
            <span className="inline-block h-2.5 w-2.5 rounded-full bg-white/30" aria-hidden="true" />
            <span className="text-yds-b1 text-white/75">대기 중</span>
          </div>
          {status.next_opponent_name ? (
            <div className="flex min-w-0 items-center gap-1.5">
              <span className="text-yds-c1m truncate text-white/80">{status.next_opponent_name}전</span>
              {dDayLabel && <span className="text-yds-b2 text-primary-400 shrink-0">{dDayLabel}</span>}
            </div>
          ) : (
            <span className="text-yds-c1r text-white/50">예정 경기 없음</span>
          )}
        </div>
      )}
    </AdminDashboardLiveStatusWrapper>
  );
};

export default AdminDashboardLiveStatus;
