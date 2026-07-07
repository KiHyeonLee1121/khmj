import { useEffect, useState } from "react";
import { doc, onSnapshot } from "firebase/firestore";
import { db } from "../services/firebase";

export const useRealtimeDocument = <T,>(path: string, fallback: T) => {
  const [value, setValue] = useState<T>(fallback);

  useEffect(() => {
    if (!db) return undefined;
    return onSnapshot(doc(db, path), (snapshot) => {
      setValue((snapshot.data() as T | undefined) ?? fallback);
    });
  }, [fallback, path]);

  return value;
};
