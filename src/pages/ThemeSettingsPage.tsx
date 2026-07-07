import { useEffect, useState } from "react";
import { BackButton } from "../components/BackButton";
import { ThemeCard } from "../components/ThemeCard";
import { THEMES } from "../data/themes";
import { applyTheme, voteTheme, watchThemeVotes } from "../services/themeService";
import type { ThemeVotes } from "../types/theme";
import type { UserId } from "../types/user";

type Props = {
  selectedUser: UserId;
  onBack: () => void;
};

export const ThemeSettingsPage = ({ selectedUser, onBack }: Props) => {
  const [votes, setVotes] = useState<ThemeVotes>({});

  useEffect(() => watchThemeVotes(setVotes), []);

  useEffect(() => {
    if (votes.kihyun && votes.kihyun === votes.minju) {
      applyTheme(votes.kihyun);
    }
  }, [votes]);

  return (
    <section className="screen detail-screen fade-in">
      <BackButton onBack={onBack} />
      <div className="screen-heading compact-heading">
        <p>테마 설정</p>
        <h1>둘이 같은 색을 고르면 적용</h1>
      </div>
      <div className="theme-grid">
        {THEMES.map((theme) => (
          <ThemeCard key={theme.id} theme={theme} votes={votes} selected={votes[selectedUser] === theme.id} onSelect={() => voteTheme(selectedUser, theme.id)} />
        ))}
      </div>
    </section>
  );
};
