import { BackButton } from "../components/BackButton";

export const GoalsPage = ({ onBack }: { onBack: () => void }) => (
  <section className="screen detail-screen fade-in">
    <BackButton onBack={onBack} />
    <div className="screen-heading compact-heading">
      <p>목표</p>
      <h1>같이 체크할 목표 자리</h1>
    </div>
    <div className="placeholder-panel">목표, 체크리스트, 일일 기록 컬렉션 경로와 타입을 먼저 잡아두었습니다.</div>
  </section>
);
