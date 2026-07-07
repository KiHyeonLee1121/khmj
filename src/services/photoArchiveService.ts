import type { UserId } from "../types/user";

export type PhotoArchiveItem = {
  id: string;
  imageUrl: string;
  thumbnailUrl: string | null;
  title: string;
  memo: string | null;
  date: string;
  uploadedBy: UserId;
  createdAt: string;
};

export const photoArchiveCollectionPath = "coupleSpace/main/photoArchive";
