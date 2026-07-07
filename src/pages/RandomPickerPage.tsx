import { useEffect, useState } from "react";
import { BackButton } from "../components/BackButton";
import { watchSharedItems } from "../services/sharedItemService";
import type { SharedItem } from "../types/sharedItem";

export const RandomPickerPage = ({ onBack }: { onBack: () => void }) => {
  const [items, setItems] = useState<SharedItem[]>([]);
  const [picked, setPicked] = useState<SharedItem | null>(null);

  useEffect(() => watchSharedItems(setItems), []);

  const pick = () => {
    const candidates = items.filter((item) => item.status !== "done");
    setPicked(candidates[Math.floor(Math.random() * candidates.length)] ?? null);
  };

  return (
    <section className="screen detail-screen fade-in">
      <BackButton onBack={onBack} />
      <div className="screen-heading compact-heading">
        <p>랜덤 뽑기</p>
        <h1>오늘 뭐할지</h1>
      </div>
      <button className="primary-button" type="button" onClick={pick}>
        뽑기
      </button>
      <div className="placeholder-panel random-result">{picked ? <strong>{picked.title}</strong> : "같이 할 것 보관함에 항목을 넣으면 뽑을 수 있어요."}</div>
    </section>
  );
};
