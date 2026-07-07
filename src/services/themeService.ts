import { doc, onSnapshot, serverTimestamp, setDoc, type Unsubscribe } from "firebase/firestore";
import { DEFAULT_THEME_ID } from "../data/themes";
import type { ThemeId, ThemeVotes } from "../types/theme";
import type { UserId } from "../types/user";
import { db } from "./firebase";
import { readLocalDoc, writeLocalDoc, writeSession } from "./localStorageService";

const VOTES_PATH = "coupleSpace/main/setup/themeVotes";
const SETTINGS_PATH = "coupleSpace/main/settings/currentTheme";

export const voteTheme = async (userId: UserId, themeId: ThemeId) => {
  const localVotes = readLocalDoc<ThemeVotes>(VOTES_PATH, {});
  writeLocalDoc(VOTES_PATH, { ...localVotes, [userId]: themeId });

  if (!db) return;
  await setDoc(doc(db, VOTES_PATH), { [userId]: themeId, updatedAt: serverTimestamp() }, { merge: true });
};

export const watchThemeVotes = (callback: (votes: ThemeVotes) => void): Unsubscribe => {
  callback(readLocalDoc<ThemeVotes>(VOTES_PATH, {}));
  if (!db) return () => undefined;

  return onSnapshot(doc(db, VOTES_PATH), (snapshot) => {
    callback((snapshot.data() ?? {}) as ThemeVotes);
  });
};

export const applyTheme = async (themeId: ThemeId) => {
  writeLocalDoc(SETTINGS_PATH, { currentThemeId: themeId });
  writeSession({ currentThemeId: themeId, initialSetupCompleted: true });

  if (!db) return;
  await setDoc(
    doc(db, SETTINGS_PATH),
    {
      currentThemeId: themeId,
      updatedAt: serverTimestamp(),
    },
    { merge: true },
  );
};

export const watchCurrentTheme = (callback: (themeId: ThemeId) => void): Unsubscribe => {
  callback(readLocalDoc<{ currentThemeId: ThemeId }>(SETTINGS_PATH, { currentThemeId: DEFAULT_THEME_ID }).currentThemeId);
  if (!db) return () => undefined;

  return onSnapshot(doc(db, SETTINGS_PATH), (snapshot) => {
    callback(((snapshot.data()?.currentThemeId as ThemeId | undefined) ?? DEFAULT_THEME_ID));
  });
};
