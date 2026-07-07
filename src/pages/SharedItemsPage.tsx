import { FormEvent, useEffect, useMemo, useState } from "react";
import { Plus } from "lucide-react";
import { BackButton } from "../components/BackButton";
import { SharedItemCard } from "../components/SharedItemCard";
import { createSharedItem, updateSharedItemStatus, watchSharedItems } from "../services/sharedItemService";
import type { SharedItem, SharedItemCategory, SharedItemStatus } from "../types/sharedItem";
import type { UserId } from "../types/user";

type Props = {
  selectedUser: UserId;
  onBack: () => void;
};

export const CATEGORIES: Record<SharedItemCategory | "all", string> = {
  all: "전체",
  movie: "영화",
  webtoon: "웹툰",
  music: "음악",
  game: "게임",
  place: "장소",
  food: "음식",
  date: "데이트",
  etc: "기타",
};

export const STATUS_LABELS: Record<SharedItemStatus, string> = {
  wanted: "하고 싶음",
  scheduled: "예정됨",
  inProgress: "진행 중",
  done: "완료",
};

export const SharedItemsPage = ({ selectedUser, onBack }: Props) => {
  const [items, setItems] = useState<SharedItem[]>([]);
  const [category, setCategory] = useState<SharedItemCategory | "all">("all");
  const [title, setTitle] = useState("");
  const [memo, setMemo] = useState("");
  const [link, setLink] = useState("");
  const [newCategory, setNewCategory] = useState<SharedItemCategory>("movie");

  useEffect(() => watchSharedItems(setItems), []);

  const filteredItems = useMemo(
    () => (category === "all" ? items : items.filter((item) => item.category === category)),
    [category, items],
  );

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (!title.trim()) return;
    await createSharedItem({
      title: title.trim(),
      category: newCategory,
      memo: memo.trim() || null,
      link: link.trim() || null,
      imageUrl: null,
      createdBy: selectedUser,
    });
    setTitle("");
    setMemo("");
    setLink("");
  };

  return (
    <section className="screen detail-screen fade-in">
      <BackButton onBack={onBack} />
      <div className="screen-heading compact-heading">
        <p>같이 하고 싶은 것</p>
        <h1>우리 취향 보관함</h1>
      </div>
      <form className="inline-form" onSubmit={submit}>
        <select value={newCategory} onChange={(event) => setNewCategory(event.target.value as SharedItemCategory)} aria-label="카테고리">
          {Object.entries(CATEGORIES)
            .filter(([value]) => value !== "all")
            .map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
        </select>
        <input value={title} onChange={(event) => setTitle(event.target.value)} placeholder="제목" />
        <input value={memo} onChange={(event) => setMemo(event.target.value)} placeholder="메모" />
        <input value={link} onChange={(event) => setLink(event.target.value)} placeholder="링크" />
        <button className="primary-button" type="submit">
          <Plus size={18} />
          추가
        </button>
      </form>
      <div className="tabs" role="tablist" aria-label="카테고리">
        {Object.entries(CATEGORIES).map(([value, label]) => (
          <button className={category === value ? "active" : ""} key={value} type="button" onClick={() => setCategory(value as SharedItemCategory | "all")}>
            {label}
          </button>
        ))}
      </div>
      <div className="item-list">
        {filteredItems.length === 0 && <p className="empty-text">아직 저장된 항목이 없어요.</p>}
        {filteredItems.map((item) => (
          <SharedItemCard key={item.id} item={item} onStatusChange={(status) => updateSharedItemStatus(item.id, status)} />
        ))}
      </div>
    </section>
  );
};
