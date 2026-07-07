import type { UserId } from "./user";

export type Message = {
  id: string;
  senderId: UserId;
  type: "text";
  content: string;
  createdAt: string;
};
