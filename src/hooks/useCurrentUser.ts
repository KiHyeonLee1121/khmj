import { useCallback, useState } from "react";
import { COUPLE_USERS } from "../data/users";
import { readSession, writeSession } from "../services/localStorageService";
import type { CoupleUser, UserId } from "../types/user";

export const useCurrentUser = () => {
  const [selectedUser, setSelectedUserState] = useState<UserId | null>(() => readSession().selectedUser);

  const setSelectedUser = useCallback((userId: UserId) => {
    writeSession({ selectedUser: userId });
    setSelectedUserState(userId);
  }, []);

  return {
    selectedUser,
    currentUser: selectedUser ? (COUPLE_USERS[selectedUser] as CoupleUser) : null,
    setSelectedUser,
  };
};
