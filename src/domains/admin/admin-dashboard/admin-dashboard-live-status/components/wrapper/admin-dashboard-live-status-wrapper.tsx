/**
 * 작성자: KYD
 * 기능: 관리자 대시보드 - 라이브 평점 상태 카드 래퍼 (1행 단일 KPI 규격)
 */
import React from "react";

import { Card } from "@youngduck/yd-ui/Cards";

interface IAdminDashboardLiveStatusWrapperProps {
  children: React.ReactNode;
}

const AdminDashboardLiveStatusWrapper = ({ children }: IAdminDashboardLiveStatusWrapperProps) => {
  return (
    <Card variant="outlined" className="text-primary-100 flex h-full w-full flex-col justify-between">
      <h2 className="text-yds-b2 font-semibold">라이브 평점</h2>
      {children}
    </Card>
  );
};

export default AdminDashboardLiveStatusWrapper;
