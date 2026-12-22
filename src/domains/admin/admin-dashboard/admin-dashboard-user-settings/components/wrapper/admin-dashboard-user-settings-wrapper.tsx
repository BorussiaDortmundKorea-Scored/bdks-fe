/**
 * 작성자: KYD
 * 기능: 유저 설정 현황 대시보드 카드 공통 래퍼(스켈레톤/에러용) + 카드 모양 클래스 공유
 * 프로세스 설명: 본체는 PagedCard를 직접 사용하므로 동일한 카드 제목·모양 클래스를 상수로 공유한다.
 *                그리드 배치는 admin-dashboard-page에서 관리한다.
 */
import React from "react";

import { Card } from "@youngduck/yd-ui/Cards";

/** 카드 제목 (본체 PagedCard.Header / 스켈레톤 / 에러 공통) */
export const USER_SETTINGS_TITLE = "유저 설정 현황";

/** 카드 모양 클래스 (본체 PagedCard / 스켈레톤 / 에러 공통). 그리드 위치는 대시보드 페이지가 정한다 */
export const USER_SETTINGS_CARD_CLASS = "text-primary-100 h-full w-full";

interface IAdminDashboardUserSettingsWrapperProps {
  children: React.ReactNode;
}

const AdminDashboardUserSettingsWrapper = ({ children }: IAdminDashboardUserSettingsWrapperProps) => {
  return (
    <Card variant="outlined" className={`${USER_SETTINGS_CARD_CLASS} flex flex-col justify-center`}>
      <span className="text-yds-s2 text-primary-100 mb-2">{USER_SETTINGS_TITLE}</span>
      {children}
    </Card>
  );
};

export default AdminDashboardUserSettingsWrapper;
