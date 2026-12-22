/**
 * 작성자: KYD
 * 기능: 마이페이지 프로필 섹션 - 프로필 이미지, 닉네임, 보유 포인트 표시
 */
import { useNavigate } from "react-router-dom";

import { useOverlay } from "@youngduck/yd-ui/Overlays";
import { Settings } from "lucide-react";

import { useGetProfileSummarySuspense } from "@auth/auth-info/auth-info-profile-card/api/react-query-api/use-get-profile";
import { useAuth } from "@auth/contexts/AuthContext";

import PlayerAvatar from "@shared/components/player-avatar/player-avatar";
import { ROUTES } from "@shared/constants/routes";
import { SUPABASE_STORAGE_URL } from "@shared/constants/supabse-storage";

const DEFAULT_PROFILE_IMAGE = `${SUPABASE_STORAGE_URL}/players/head/head_brandt_anime.png`;

const AuthInfoProfileCard = () => {
  //SECTION HOOK호출 영역
  const navigate = useNavigate();
  const { toast } = useOverlay();
  const { user, profile } = useAuth();
  const profileSummary = useGetProfileSummarySuspense(user!.id);
  //!SECTION HOOK호출 영역

  //SECTION 상태값 영역
  const userName = profile?.nickname || user?.email?.split("@")[0] || "회원";
  const profileImage = profileSummary?.favorite_player_image_url ?? DEFAULT_PROFILE_IMAGE;
  //!SECTION 상태값 영역

  return (
    <div className="flex w-full flex-col items-center gap-3">
      <PlayerAvatar src={profileImage} alt="좋아하는 선수" size="lg" />
      <div className="flex flex-col items-center gap-1">
        <h2 className="text-yds-s1 text-white">{userName}</h2>
        <div className="flex items-center gap-2">
          <button
            type="button"
            className="text-yds-c1m cursor-pointer rounded-full bg-(--color-primary-400) px-3 py-1 text-(--color-secondary-400)"
            onClick={() => {
              if (user?.is_anonymous) {
                toast({ content: "익명 로그인 유저는 이용할 수 없어요" });
                return;
              }
              navigate(ROUTES.EDIT_PROFILE);
            }}
          >
            프로필 수정
          </button>
          <button
            type="button"
            aria-label="설정"
            className="text-yds-c1m border-secondary-100 bg-background-secondary text-primary-100 hover:border-primary-100 inline-flex cursor-pointer items-center gap-1 rounded-full border px-3 py-1 transition-colors hover:text-white"
            onClick={() => navigate(ROUTES.SETTINGS)}
          >
            <Settings size={14} aria-hidden="true" />
            설정
          </button>
        </div>
      </div>
    </div>
  );
};

export default AuthInfoProfileCard;
