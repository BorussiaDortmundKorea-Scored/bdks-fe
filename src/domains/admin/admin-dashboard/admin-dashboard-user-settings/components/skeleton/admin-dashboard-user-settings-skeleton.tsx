/**
 * 작성자: KYD
 * 기능: 유저 설정 현황 대시보드 카드 스켈레톤 (PagedCard + 2행 h-[120px] 파이 차트 높이 일치)
 */
import AdminDashboardUserSettingsWrapper from "../wrapper/admin-dashboard-user-settings-wrapper";

const AdminDashboardUserSettingsSkeleton = () => {
  return (
    <AdminDashboardUserSettingsWrapper>
      <div
        data-testid="admin-dashboard-user-settings-skeleton"
        className="flex h-[120px] items-center justify-center gap-6"
      >
        <div className="h-24 w-24 animate-pulse rounded-full bg-white/10" />
        <div className="flex flex-col gap-2.5">
          <div className="h-3.5 w-20 animate-pulse rounded bg-white/10" />
          <div className="h-3.5 w-20 animate-pulse rounded bg-white/10" />
        </div>
      </div>
    </AdminDashboardUserSettingsWrapper>
  );
};

export default AdminDashboardUserSettingsSkeleton;
