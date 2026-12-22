/**
 * 작성자: KYD
 * 기능: 관리자 대시보드 - 라이브 평점 상태 카드 스켈레톤
 */
import AdminDashboardLiveStatusWrapper from "../wrapper/admin-dashboard-live-status-wrapper";

const AdminDashboardLiveStatusSkeleton = () => {
  return (
    <AdminDashboardLiveStatusWrapper>
      <div data-testid="admin-dashboard-live-status-skeleton" className="flex w-full items-center justify-between">
        <div className="h-6 w-24 animate-pulse rounded bg-white/5" />
        <div className="h-4 w-28 animate-pulse rounded bg-white/5" />
      </div>
    </AdminDashboardLiveStatusWrapper>
  );
};

export default AdminDashboardLiveStatusSkeleton;
