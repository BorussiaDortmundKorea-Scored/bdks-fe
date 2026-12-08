/**
 * 작성자: KYD
 * 기능: 회원가입 초기 프로필 설정 페이지
 * 프로세스 설명: Funnel 스텝에 따라 기존 공용 Header의 좌측 아이콘만 전환한다.
 *  - Step 1 (nickname): LogoutButton
 *  - Step 2 (favoritePlayer): BackButton (navigate(-1)로 Step 1 복귀)
 */
import { useMemo, useState } from "react";

import AuthProfile, { type OnboardingStep } from "@auth-profile/components/auth-profile";

import { BackButton } from "@shared/components/layout/header/buttons";
import LogoutButton from "@shared/components/layout/header/buttons/logout-button";
import Header from "@shared/components/layout/header/header";
import { usePageTransition } from "@shared/hooks/use-page-transition";
import ReactQueryBoundary from "@shared/provider/react-query-boundary";

const AuthProfilePage = () => {
  const { pageRef } = usePageTransition();
  const [step, setStep] = useState<OnboardingStep>("nickname");

  const headerOptions = useMemo(
    () => ({
      leftIcon: step === "favoritePlayer" ? <BackButton /> : <LogoutButton />,
    }),
    [step],
  );

  return (
    <div className="bdks-container" ref={pageRef}>
      <Header options={headerOptions} />
      <ReactQueryBoundary
        skeleton={<div className="text-primary-100 flex h-40 w-full items-center justify-center">불러오는 중...</div>}
        errorFallback={() => (
          <div className="text-primary-100 flex h-40 w-full items-center justify-center">
            선수 정보를 불러올 수 없습니다.
          </div>
        )}
      >
        <AuthProfile onStepChange={setStep} />
      </ReactQueryBoundary>
    </div>
  );
};

export default AuthProfilePage;
