import type { UserId } from "./user";

export type CalendarEvent = {
  id: string;
  title: string;
  date: string;
  startTime: string | null;
  endTime: string | null;
  location: string | null;
  memo: string | null;
  reminderEnabled: boolean;
  reminderTime: string | null;
  createdBy: UserId;
  createdAt: string;
  updatedAt: string;
};
