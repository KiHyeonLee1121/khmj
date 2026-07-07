import { addDoc, collection, onSnapshot, orderBy, query, serverTimestamp, type Unsubscribe } from "firebase/firestore";
import type { Message } from "../types/message";
import type { UserId } from "../types/user";
import { db } from "./firebase";
import { readLocalCollection, writeLocalCollection } from "./localStorageService";

const MESSAGES_PATH = "coupleSpace/main/messages";

export const sendMessage = async (senderId: UserId, content: string) => {
  const message: Message = {
    id: crypto.randomUUID(),
    senderId,
    type: "text",
    content,
    createdAt: new Date().toISOString(),
  };

  const local = readLocalCollection<Message>(MESSAGES_PATH);
  writeLocalCollection(MESSAGES_PATH, [...local, message]);

  if (!db) return;
  await addDoc(collection(db, MESSAGES_PATH), {
    senderId,
    type: "text",
    content,
    createdAt: serverTimestamp(),
  });
};

export const watchMessages = (callback: (messages: Message[]) => void): Unsubscribe => {
  callback(readLocalCollection<Message>(MESSAGES_PATH));
  if (!db) return () => undefined;

  return onSnapshot(query(collection(db, MESSAGES_PATH), orderBy("createdAt", "asc")), (snapshot) => {
    callback(
      snapshot.docs.map((item) => ({
        id: item.id,
        senderId: item.data().senderId,
        type: "text",
        content: item.data().content,
        createdAt: item.data().createdAt?.toDate?.().toISOString?.() ?? new Date().toISOString(),
      })),
    );
  });
};
