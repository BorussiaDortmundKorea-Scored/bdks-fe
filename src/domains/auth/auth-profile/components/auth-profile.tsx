/**
 * 작성자: KYD
 * 기능: 회원가입 초기 프로필 설정 — Toss @use-funnel 기반 2단계 Funnel (닉네임 → 최애 선수)
 * 프로세스 설명:
 *  - Step 1 (nickname): zod 형식 검증 + check_nickname_available RPC 중복 확인 통과 후 Step 2로 push
 *  - Step 2 (favoritePlayer): 이미지 카드 그리드에서 최애 선수 선택(미선택 시 없이 시작) 후 프로필 생성
 *  - 브라우저/모바일 뒤로가기 및 상단 Header BackButton(navigate(-1))은 @use-funnel/react-router-dom이 자동 동기화한다.
 *  - 최종 제출 시점에 닉네임 중복 경합이 발생하면 Step 1로 복귀해 인라인 에러를 표시한다.
 */
import React, { useEffect, useState } from "react";

import { useFunnel } from "@use-funnel/react-router-dom";
import { Button, Field, Input } from "@youngduck/yd-ui";
import { useOverlay } from "@youngduck/yd-ui/Overlays";

import { useGetAllPlayersSuspense } from "@admin/admin-player/api/react-query-api/use-get-all-players-suspense";

import { getCreateProfileErrorMessage, isNicknameFieldError } from "@auth/auth-profile/api/auth-profile-error";
import { useCheckNicknameAvailable } from "@auth/auth-profile/api/react-query-api/use-check-nickname-available";
import { useCreateAuthProfile } from "@auth/auth-profile/api/react-query-api/use-create-auth-profile";
import { nicknameSchema } from "@auth/auth-profile/schemas/auth-profile-schema";
import FavoritePlayerPicker from "@auth/components/favorite-player-picker/favorite-player-picker";

import LayoutWithHeaderFooter from "@shared/provider/layout-with-header-footer";

type OnboardingFunnelSteps = {
  nickname: { nickname?: string };
  favoritePlayer: { nickname: string };
};

export type OnboardingStep = keyof OnboardingFunnelSteps;

interface IAuthProfileProps {
  onStepChange?: (step: OnboardingStep) => void;
}

const AuthProfile = ({ onStepChange }: IAuthProfileProps) => {
  //SECTION HOOK호출 영역
  const { data: players } = useGetAllPlayersSuspense();
  const { mutateAsync: checkNicknameAvailable, isPending: isCheckingNickname } = useCheckNicknameAvailable();
  const { mutateAsync: createAuthProfile, isPending: isCreateAuthProfileLoading } = useCreateAuthProfile();
  const { toast } = useOverlay();

  const funnel = useFunnel<OnboardingFunnelSteps>({
    id: "auth-profile",
    initial: {
      step: "nickname",
      context: {},
    },
  });
  //!SECTION HOOK호출 영역

  //SECTION 상태값 영역
  const [nickname, setNickname] = useState(funnel.context.nickname ?? "");
  const [nicknameError, setNicknameError] = useState<string>();
  const [favoritePlayerId, setFavoritePlayerId] = useState<string | undefined>();
  //!SECTION 상태값 영역

  useEffect(() => {
    onStepChange?.(funnel.step);
  }, [funnel.step, onStepChange]);

  //SECTION 메서드 영역
  const handleChangeNickname = (e: React.ChangeEvent<HTMLInputElement>) => {
    setNickname(e.target.value);
    setNicknameError(undefined);
  };

  const handleNextFromNickname = async (e: React.FormEvent) => {
    e.preventDefault();

    const parsed = nicknameSchema.safeParse(nickname);
    if (!parsed.success) {
      setNicknameError(parsed.error.issues[0].message);
      return;
    }

    try {
      await checkNicknameAvailable(parsed.data);
      setNickname(parsed.data);
      setNicknameError(undefined);
      await funnel.history.push("favoritePlayer", { nickname: parsed.data });
    } catch (error) {
      const message = getCreateProfileErrorMessage(error);
      if (isNicknameFieldError(error)) {
        setNicknameError(message);
      } else {
        toast({ content: message });
      }
    }
  };

  const submitProfile = async (currentNickname: string, selectedFavoritePlayerId: string | undefined) => {
    const parsed = nicknameSchema.safeParse(currentNickname);
    if (!parsed.success) {
      const message = parsed.error.issues[0].message;
      setNicknameError(message);
      await funnel.history.replace("nickname", { nickname: currentNickname });
      return;
    }

    try {
      await createAuthProfile({
        nickname: parsed.data,
        favorite_player: selectedFavoritePlayerId || undefined,
      });
    } catch (error) {
      if (isNicknameFieldError(error)) {
        const message = getCreateProfileErrorMessage(error);
        setNickname(parsed.data);
        setNicknameError(message);
        await funnel.history.replace("nickname", { nickname: parsed.data });
      }
    }
  };
  //!SECTION 메서드 영역

  return (
    <funnel.Render
      nickname={() => (
        <form className="w-full" onSubmit={handleNextFromNickname}>
          <LayoutWithHeaderFooter>
            <div className="flex flex-col pt-2">
              <Field label="닉네임" required error={nicknameError}>
                <Input
                  name="nickname"
                  type="text"
                  color="primary-100"
                  size="full"
                  value={nickname}
                  onChange={handleChangeNickname}
                  placeholder="최대 20자"
                  disabled={isCheckingNickname}
                  autoFocus
                />
              </Field>
            </div>
          </LayoutWithHeaderFooter>

          <div className="layout-footer-height flex w-full items-center justify-center">
            <Button type="submit" size="full" disabled={isCheckingNickname}>
              {isCheckingNickname ? "확인 중..." : "다음"}
            </Button>
          </div>
        </form>
      )}
      favoritePlayer={({ context }) => (
        <form
          className="w-full"
          onSubmit={(e) => {
            e.preventDefault();
            void submitProfile(context.nickname, favoritePlayerId);
          }}
        >
          <LayoutWithHeaderFooter>
            <div className="flex flex-col pt-2 pb-4">
              <FavoritePlayerPicker
                players={players}
                selectedPlayerId={favoritePlayerId}
                onSelect={setFavoritePlayerId}
                disabled={isCreateAuthProfileLoading}
              />
            </div>
          </LayoutWithHeaderFooter>

          <div className="layout-footer-height flex w-full items-center justify-center">
            <Button type="submit" size="full" disabled={isCreateAuthProfileLoading}>
              {isCreateAuthProfileLoading ? "설정 중..." : "시작하기"}
            </Button>
          </div>
        </form>
      )}
    />
  );
};

export default AuthProfile;
