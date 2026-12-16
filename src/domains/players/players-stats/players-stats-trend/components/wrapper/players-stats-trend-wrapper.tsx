/**
 * 작성자: KYD
 * 기능: 선수 통합 평점 추이 영역 레이아웃 쉘
 * 프로세스 설명: 본체·스켈레톤·에러가 같은 제목과 여백을 쓰도록 공통으로 감싼다
 */
interface IPlayersStatsTrendWrapperProps {
  children: React.ReactNode;
}

const PlayersStatsTrendWrapper = ({ children }: IPlayersStatsTrendWrapperProps) => {
  return (
    <section className="flex w-full flex-col gap-4">
      <h3 className="text-yds-s2 text-primary-100 font-semibold">평점 추이</h3>
      {children}
    </section>
  );
};

export default PlayersStatsTrendWrapper;
