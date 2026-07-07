import { BackButton } from "../components/BackButton";

export const PhotoArchivePage = ({ onBack }: { onBack: () => void }) => (
  <section className="screen detail-screen fade-in">
    <BackButton onBack={onBack} />
    <div className="screen-heading compact-heading">
      <p>사진 아카이브</p>
      <h1>추억 기록 준비 중</h1>
    </div>
    <div className="placeholder-panel">Firebase Storage와 썸네일 압축 흐름을 붙일 수 있도록 서비스 파일을 준비해두었어요.</div>
  </section>
);
