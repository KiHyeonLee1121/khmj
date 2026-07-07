import { useEffect, useMemo, useState } from "react";
import { DEFAULT_THEME_ID, getTheme } from "../data/themes";
import { readSession } from "../services/localStorageService";
import { watchCurrentTheme } from "../services/themeService";
import type { ThemeId } from "../types/theme";

export const useTheme = () => {
  const [themeId, setThemeId] = useState<ThemeId>(() => (readSession().currentThemeId as ThemeId) || DEFAULT_THEME_ID);
  const theme = useMemo(() => getTheme(themeId), [themeId]);

  useEffect(() => watchCurrentTheme(setThemeId), []);

  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty("--background", theme.backgroundColor);
    root.style.setProperty("--primary", theme.primaryColor);
    root.style.setProperty("--secondary", theme.secondaryColor);
    root.style.setProperty("--text", theme.textColor);
    root.style.setProperty("--muted-text", theme.mutedTextColor);
    root.style.setProperty("--card", theme.cardColor);
    root.style.setProperty("--border", theme.borderColor);
    root.style.setProperty("--bubble-mine", theme.bubbleMineColor);
    root.style.setProperty("--bubble-other", theme.bubbleOtherColor);
    root.style.setProperty("--calendar-accent", theme.calendarAccentColor);
    document.querySelector("meta[name='theme-color']")?.setAttribute("content", theme.backgroundColor);
  }, [theme]);

  return { theme, themeId };
};
