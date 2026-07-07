import { addDoc, collection, doc, onSnapshot, orderBy, query, serverTimestamp, updateDoc, type Unsubscribe } from "firebase/firestore";
import type { SharedItem, SharedItemCategory, SharedItemStatus } from "../types/sharedItem";
import type { UserId } from "../types/user";
import { db } from "./firebase";
import { readLocalCollection, writeLocalCollection } from "./localStorageService";

const SHARED_ITEMS_PATH = "coupleSpace/main/sharedItems";

export const createSharedItem = async (input: {
  category: SharedItemCategory;
  title: string;
  memo: string | null;
  link: string | null;
  imageUrl: string | null;
  createdBy: UserId;
}) => {
  const now = new Date().toISOString();
  const item: SharedItem = {
    id: crypto.randomUUID(),
    status: "wanted",
    createdAt: now,
    updatedAt: now,
    ...input,
  };

  const local = readLocalCollection<SharedItem>(SHARED_ITEMS_PATH);
  writeLocalCollection(SHARED_ITEMS_PATH, [item, ...local]);

  if (!db) return;
  await addDoc(collection(db, SHARED_ITEMS_PATH), {
    ...input,
    status: "wanted",
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
};

export const updateSharedItemStatus = async (itemId: string, status: SharedItemStatus) => {
  const local = readLocalCollection<SharedItem>(SHARED_ITEMS_PATH);
  writeLocalCollection(
    SHARED_ITEMS_PATH,
    local.map((item) => (item.id === itemId ? { ...item, status, updatedAt: new Date().toISOString() } : item)),
  );

  if (!db) return;
  await updateDoc(doc(db, SHARED_ITEMS_PATH, itemId), { status, updatedAt: serverTimestamp() });
};

export const watchSharedItems = (callback: (items: SharedItem[]) => void): Unsubscribe => {
  callback(readLocalCollection<SharedItem>(SHARED_ITEMS_PATH));
  if (!db) return () => undefined;

  return onSnapshot(query(collection(db, SHARED_ITEMS_PATH), orderBy("updatedAt", "desc")), (snapshot) => {
    callback(
      snapshot.docs.map((item) => ({
        id: item.id,
        category: item.data().category,
        title: item.data().title,
        imageUrl: item.data().imageUrl ?? null,
        memo: item.data().memo ?? null,
        link: item.data().link ?? null,
        status: item.data().status,
        createdBy: item.data().createdBy,
        createdAt: item.data().createdAt?.toDate?.().toISOString?.() ?? new Date().toISOString(),
        updatedAt: item.data().updatedAt?.toDate?.().toISOString?.() ?? new Date().toISOString(),
      })),
    );
  });
};
