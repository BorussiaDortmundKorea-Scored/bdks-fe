/**
 * 작성자: KYD
 * 기능: 관리자 대시보드 - 라이브 평점 상태 카드 에러 폴백
 */
import AdminDashboardLiveStatusWrapper from "../wrapper/admin-dashboard-live-status-wrapper";

const AdminDashboardLiveStatusError = () => {
  return (
    <AdminDashboardLiveStatusWrapper>
      <div data-testid="admin-dashboard-live-status-error" className="text-yds-c1r text-white/60">
        에러발생
      </div>
    </AdminDashboardLiveStatusWrapper>
  );
};

export default AdminDashboardLiveStatusError;
