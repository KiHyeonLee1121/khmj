import type { UserId } from "./user";

export type SharedItemCategory = "movie" | "webtoon" | "music" | "game" | "place" | "food" | "date" | "etc";
export type SharedItemStatus = "wanted" | "scheduled" | "inProgress" | "done";

export type SharedItem = {
  id: string;
  category: SharedItemCategory;
  title: string;
  imageUrl: string | null;
  memo: string | null;
  link: string | null;
  status: SharedItemStatus;
  createdBy: UserId;
  createdAt: string;
  updatedAt: string;
};
