import type { UserId } from "./user";

export type Goal = {
  id: string;
  title: string;
  description: string | null;
  startDate: string;
  endDate: string | null;
  status: "active" | "done" | "paused";
  createdBy: UserId;
  createdAt: string;
  updatedAt: string;
};

export type GoalCheckItem = {
  id: string;
  text: string;
  isDone: boolean;
  checkedBy: UserId | null;
  checkedAt: string | null;
};
