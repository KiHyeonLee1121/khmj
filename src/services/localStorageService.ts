import { DEFAULT_THEME_ID } from "../data/themes";
import type { LocalSession } from "../types/user";

const SESSION_KEY = "khmj.session";
const LOCAL_COLLECTION_PREFIX = "khmj.collection.";
const LOCAL_DOC_PREFIX = "khmj.doc.";

export const defaultSession = (): LocalSession => ({
  selectedUser: null,
  coupleId: "main",
  initialSetupCompleted: false,
  currentThemeId: DEFAULT_THEME_ID,
  accepted: false,
  pushPermissionStatus: typeof Notification === "undefined" ? "unsupported" : Notification.permission,
  lastOpenedAt: new Date().toISOString(),
});

export const readSession = (): LocalSession => {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    return raw ? { ...defaultSession(), ...JSON.parse(raw) } : defaultSession();
  } catch {
    return defaultSession();
  }
};

export const writeSession = (patch: Partial<LocalSession>) => {
  const next = { ...readSession(), ...patch, lastOpenedAt: new Date().toISOString() };
  localStorage.setItem(SESSION_KEY, JSON.stringify(next));
  return next;
};

export const clearSession = () => {
  localStorage.removeItem(SESSION_KEY);
};

export const readLocalDoc = <T>(path: string, fallback: T): T => {
  try {
    const raw = localStorage.getItem(`${LOCAL_DOC_PREFIX}${path}`);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
};

export const writeLocalDoc = <T>(path: string, value: T) => {
  localStorage.setItem(`${LOCAL_DOC_PREFIX}${path}`, JSON.stringify(value));
};

export const readLocalCollection = <T>(path: string): T[] => {
  try {
    const raw = localStorage.getItem(`${LOCAL_COLLECTION_PREFIX}${path}`);
    return raw ? (JSON.parse(raw) as T[]) : [];
  } catch {
    return [];
  }
};

export const writeLocalCollection = <T>(path: string, value: T[]) => {
  localStorage.setItem(`${LOCAL_COLLECTION_PREFIX}${path}`, JSON.stringify(value));
};
