import { useEffect, useState } from "react";
import { ThemeCard } from "../components/ThemeCard";
import { THEMES } from "../data/themes";
import { completeInitialSetup } from "../services/setupService";
import { applyTheme, voteTheme, watchThemeVotes } from "../services/themeService";
import { writeSession } from "../services/localStorageService";
import type { ThemeId, ThemeVotes } from "../types/theme";
import type { UserId } from "../types/user";

type Props = {
  selectedUser: UserId;
  onComplete: () => void;
};

export const ThemeVotePage = ({ selectedUser, onComplete }: Props) => {
  const [votes, setVotes] = useState<ThemeVotes>({});

  useEffect(() => watchThemeVotes(setVotes), []);

  useEffect(() => {
    if (votes.kihyun && votes.kihyun === votes.minju) {
      applyTheme(votes.kihyun).then(() => {
        completeInitialSetup(votes.kihyun as ThemeId);
        writeSession({ initialSetupCompleted: true, currentThemeId: votes.kihyun, accepted: true });
        onComplete();
      });
    }
  }, [onComplete, votes]);

  return (
    <section className="screen fade-in">
      <div className="screen-heading">
        <p>초기 공동 테마</p>
        <h1>같은 분위기를 고르면 열려요</h1>
      </div>
      <div className="theme-grid">
        {THEMES.map((theme) => (
          <ThemeCard
            key={theme.id}
            theme={theme}
            votes={votes}
            selected={votes[selectedUser] === theme.id}
            onSelect={() => voteTheme(selectedUser, theme.id)}
          />
        ))}
      </div>
    </section>
  );
};
