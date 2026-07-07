import { CATEGORIES, STATUS_LABELS } from "../pages/SharedItemsPage";
import type { SharedItem, SharedItemStatus } from "../types/sharedItem";

type Props = {
  item: SharedItem;
  onStatusChange: (status: SharedItemStatus) => void;
};

export const SharedItemCard = ({ item, onStatusChange }: Props) => (
  <article className="item-card">
    <div className="item-card__thumb">{item.imageUrl ? <img src={item.imageUrl} alt="" /> : <span>{CATEGORIES[item.category]}</span>}</div>
    <div className="item-card__body">
      <div className="item-card__top">
        <strong>{item.title}</strong>
        <span className={`status-badge status-badge--${item.status}`}>{STATUS_LABELS[item.status]}</span>
      </div>
      {item.memo && <p>{item.memo}</p>}
      {item.link && (
        <a href={item.link} target="_blank" rel="noreferrer">
          링크 열기
        </a>
      )}
      <select value={item.status} onChange={(event) => onStatusChange(event.target.value as SharedItemStatus)} aria-label="상태 변경">
        {Object.entries(STATUS_LABELS).map(([value, label]) => (
          <option key={value} value={value}>
            {label}
          </option>
        ))}
      </select>
    </div>
  </article>
);
