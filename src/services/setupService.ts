import { doc, onSnapshot, serverTimestamp, setDoc, type Unsubscribe } from "firebase/firestore";
import { db } from "./firebase";
import { readLocalDoc, writeLocalDoc } from "./localStorageService";
import type { AcceptStatus, UserId } from "../types/user";

const ACCEPT_PATH = "coupleSpace/main/setup/acceptStatus";
const DEFAULT_ACCEPT_STATUS: AcceptStatus = { kihyun: false, minju: false };

export const verifyIdentity = (expected: {
  birthDate: string;
  anniversaryDate: string;
  partnerBirthDate: string;
}, input: {
  birthDate: string;
  anniversaryDate: string;
  partnerBirthDate: string;
}) =>
  expected.birthDate === input.birthDate &&
  expected.anniversaryDate === input.anniversaryDate &&
  expected.partnerBirthDate === input.partnerBirthDate;

export const acceptUser = async (userId: UserId) => {
  const local = readLocalDoc<AcceptStatus>(ACCEPT_PATH, DEFAULT_ACCEPT_STATUS);
  writeLocalDoc(ACCEPT_PATH, { ...local, [userId]: true });

  if (!db) return;
  await setDoc(
    doc(db, ACCEPT_PATH),
    {
      [userId]: true,
      updatedAt: serverTimestamp(),
    },
    { merge: true },
  );
};

export const watchAcceptStatus = (callback: (status: AcceptStatus) => void): Unsubscribe => {
  callback(readLocalDoc<AcceptStatus>(ACCEPT_PATH, DEFAULT_ACCEPT_STATUS));
  if (!db) return () => undefined;

  return onSnapshot(doc(db, ACCEPT_PATH), (snapshot) => {
    callback({ ...DEFAULT_ACCEPT_STATUS, ...(snapshot.data() as Partial<AcceptStatus>) });
  });
};

export const completeInitialSetup = async (themeId: string) => {
  writeLocalDoc("coupleSpace/main/setup/initialSetupCompleted", { completed: true, themeId });
  if (!db) return;

  await setDoc(
    doc(db, "coupleSpace/main/setup/initialSetupCompleted"),
    {
      completed: true,
      themeId,
      updatedAt: serverTimestamp(),
    },
    { merge: true },
  );
};
