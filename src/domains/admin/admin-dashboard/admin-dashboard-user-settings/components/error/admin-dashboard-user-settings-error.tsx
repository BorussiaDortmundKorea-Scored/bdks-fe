/**
 * 작성자: KYD
 * 기능: 유저 설정 현황 대시보드 카드 에러 폴백
 */
import AdminDashboardUserSettingsWrapper from "../wrapper/admin-dashboard-user-settings-wrapper";

const AdminDashboardUserSettingsError = () => {
  return (
    <AdminDashboardUserSettingsWrapper>
      <div
        data-testid="admin-dashboard-user-settings-error"
        className="text-yds-c1r flex flex-1 items-center justify-center text-white/60"
      >
        유저 설정 현황을 불러오지 못했어요
      </div>
    </AdminDashboardUserSettingsWrapper>
  );
};

export default AdminDashboardUserSettingsError;
