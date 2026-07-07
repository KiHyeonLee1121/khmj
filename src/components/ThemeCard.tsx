import { Check } from "lucide-react";
import { userName } from "../data/users";
import type { CoupleTheme, ThemeVotes } from "../types/theme";

type Props = {
  theme: CoupleTheme;
  votes: ThemeVotes;
  selected: boolean;
  onSelect: () => void;
};

export const ThemeCard = ({ theme, votes, selected, onSelect }: Props) => {
  const votedUsers = Object.entries(votes)
    .filter(([, themeId]) => themeId === theme.id)
    .map(([userId]) => userName(userId as "kihyun" | "minju"));

  return (
    <button className={`theme-card ${selected ? "theme-card--selected" : ""}`} type="button" onClick={onSelect}>
      <span className="theme-card__preview" style={{ background: theme.backgroundColor, borderColor: theme.borderColor }}>
        <i style={{ background: theme.primaryColor }} />
        <i style={{ background: theme.secondaryColor }} />
        <i style={{ background: theme.bubbleOtherColor }} />
      </span>
      <span className="theme-card__content">
        <strong>{theme.name}</strong>
        <small>{theme.description}</small>
        <em>{votedUsers.length ? `${votedUsers.join(", ")} 선택` : "아직 선택 없음"}</em>
      </span>
      {selected && <Check className="theme-card__check" size={18} />}
    </button>
  );
};
