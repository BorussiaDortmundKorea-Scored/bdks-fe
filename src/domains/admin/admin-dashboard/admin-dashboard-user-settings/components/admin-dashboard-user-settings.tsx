/**
 * 작성자: KYD
 * 기능: 관리자 대시보드 - 유저 설정 현황 PagedCard (이미지 스타일 / 스포일러 방지 / 미운영 경기 숨기기)
 * 프로세스 설명: 기존 회원 유형 파이 차트와 완전히 동일한 레이아웃(h-[120px] Pie + 우측 범례)을 유지하며,
 *                각 슬라이드의 범례 라벨 자체로 설정 항목을 구분해 별도 제목 없이 2행 높이에 깔끔하게 수용한다.
 *                Default Bias를 피하기 위해 설정을 1회 이상 변경한 유저(configured_users)를 모수로 집계한다.
 */
import { Pie } from "react-chartjs-2";

import { useGetAdminUserSettingsStatsSuspense } from "../api/react-query-api/use-get-admin-user-settings-stats-suspense";
import { USER_SETTINGS_CARD_CLASS, USER_SETTINGS_TITLE } from "./wrapper/admin-dashboard-user-settings-wrapper";
import { PagedCard } from "@youngduck/yd-ui/Cards";
import { ArcElement, Chart as ChartJS, Legend, Tooltip } from "chart.js";

import { CHART_COLOR, CHART_TOOLTIP_STYLE } from "@shared/constants/chart-palette";

ChartJS.register(ArcElement, Tooltip, Legend);

interface ISettingPieSlideProps {
  labels: [string, string];
  values: [number, number];
  configuredUsers: number;
}

const PIE_OPTIONS = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      position: "right" as const,
      labels: {
        color: CHART_COLOR.text,
        font: { size: 14 },
        padding: 16,
        pointStyle: "rect",
        usePointStyle: true,
      },
    },
    tooltip: {
      ...CHART_TOOLTIP_STYLE,
      callbacks: {
        label: (context: { label: string; parsed: number; dataset: { data: number[] } }) => {
          const count = context.parsed;
          const sum = context.dataset.data.reduce((a, b) => a + b, 0);
          const pct = sum > 0 ? Math.round((count / sum) * 100) : 0;
          return `${context.label}: ${count}명 (${pct}%)`;
        },
      },
    },
  },
};

const SettingPieSlide = ({ labels, values, configuredUsers }: ISettingPieSlideProps) => {
  if (configuredUsers === 0) {
    return (
      <div className="text-yds-c1r flex h-[120px] items-center justify-center text-center text-white/55">
        아직 설정을 변경한 유저가 없어요
      </div>
    );
  }

  const chartData = {
    labels,
    datasets: [
      {
        data: values,
        // 회원 유형 파이 차트와 동일한 규칙: 면은 연하게, 테두리는 진하게 2px (inner 정렬)
        backgroundColor: [CHART_COLOR.primaryFill, CHART_COLOR.secondaryFill],
        borderColor: [CHART_COLOR.primaryLine, CHART_COLOR.secondaryLine],
        borderWidth: 2,
        borderAlign: "inner" as const,
      },
    ],
  };

  return (
    <div className="h-[120px] w-full">
      <Pie data={chartData} options={PIE_OPTIONS} />
    </div>
  );
};

const AdminDashboardUserSettings = () => {
  //SECTION HOOK호출 영역
  const { data: stats } = useGetAdminUserSettingsStatsSuspense();
  //!SECTION HOOK호출 영역

  //SECTION 상태값 영역
  const spoilerOffCount = Math.max(0, stats.configured_users - stats.spoiler_prevention_count);
  const hideNonOperatedOffCount = Math.max(0, stats.configured_users - stats.hide_non_operated_count);
  //!SECTION 상태값 영역

  return (
    <PagedCard variant="outlined" className={USER_SETTINGS_CARD_CLASS}>
      <PagedCard.Header>{USER_SETTINGS_TITLE}</PagedCard.Header>

      <PagedCard.Page className="flex h-full flex-col justify-center">
        <SettingPieSlide
          labels={["실사 스킨", "애니메이션 스킨"]}
          values={[stats.real_count, stats.anime_count]}
          configuredUsers={stats.configured_users}
        />
      </PagedCard.Page>

      <PagedCard.Page className="flex h-full flex-col justify-center">
        <SettingPieSlide
          labels={["스포일러 ON", "스포일러 OFF"]}
          values={[stats.spoiler_prevention_count, spoilerOffCount]}
          configuredUsers={stats.configured_users}
        />
      </PagedCard.Page>

      <PagedCard.Page className="flex h-full flex-col justify-center">
        <SettingPieSlide
          labels={["미운영 숨김 ON", "미운영 숨김 OFF"]}
          values={[stats.hide_non_operated_count, hideNonOperatedOffCount]}
          configuredUsers={stats.configured_users}
        />
      </PagedCard.Page>
    </PagedCard>
  );
};

export default AdminDashboardUserSettings;
