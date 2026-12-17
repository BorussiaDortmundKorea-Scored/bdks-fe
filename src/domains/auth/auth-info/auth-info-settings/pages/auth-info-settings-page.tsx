/**
 * 작성자: KYD
 * 기능: 내 정보 설정 페이지
 */
import AuthInfoSettings from "@auth/auth-info/auth-info-settings/auth-info-settings";

import BottomNavigationBar from "@shared/components/layout/footer/bottom-navigation-bar";
import { BackButton } from "@shared/components/layout/header/buttons";
import Header from "@shared/components/layout/header/header";
import { usePageTransition } from "@shared/hooks/use-page-transition";
import LayoutWithHeaderFooter from "@shared/provider/layout-with-header-footer";

const options = {
  leftIcon: <BackButton />,
};

const AuthInfoSettingsPage = () => {
  const { pageRef } = usePageTransition();

  return (
    <div className="bdks-container" ref={pageRef}>
      <Header options={options} />
      <LayoutWithHeaderFooter>
        <AuthInfoSettings />
      </LayoutWithHeaderFooter>
      <BottomNavigationBar />
    </div>
  );
};

export default AuthInfoSettingsPage;
