# Firestore Data Spec

## Root

```txt
coupleSpace/main
```

## Setup

```ts
coupleSpace/main/setup/acceptStatus {
  kihyun: boolean;
  minju: boolean;
  updatedAt: Timestamp;
}
```

```ts
coupleSpace/main/setup/themeVotes {
  kihyun?: ThemeId;
  minju?: ThemeId;
  updatedAt: Timestamp;
}
```

```ts
coupleSpace/main/setup/initialSetupCompleted {
  completed: boolean;
  themeId: ThemeId;
  updatedAt: Timestamp;
}
```

## Settings

```ts
coupleSpace/main/settings/currentTheme {
  currentThemeId: ThemeId;
  updatedAt: Timestamp;
}
```

## Messages

```ts
coupleSpace/main/messages/{messageId} {
  senderId: "kihyun" | "minju";
  type: "text";
  content: string;
  createdAt: Timestamp;
}
```

## Shared Items

```ts
coupleSpace/main/sharedItems/{itemId} {
  category: "movie" | "webtoon" | "music" | "game" | "place" | "food" | "date" | "etc";
  title: string;
  imageUrl: string | null;
  memo: string | null;
  link: string | null;
  status: "wanted" | "scheduled" | "inProgress" | "done";
  createdBy: "kihyun" | "minju";
  createdAt: Timestamp;
  updatedAt: Timestamp;
}
```

## Photo Archive

```ts
coupleSpace/main/photoArchive/{photoId} {
  imageUrl: string;
  thumbnailUrl: string | null;
  title: string;
  memo: string | null;
  date: string;
  uploadedBy: "kihyun" | "minju";
  createdAt: Timestamp;
}
```

## Goals

```ts
coupleSpace/main/goals/{goalId} {
  title: string;
  description: string | null;
  startDate: string;
  endDate: string | null;
  status: "active" | "done" | "paused";
  createdBy: "kihyun" | "minju";
  createdAt: Timestamp;
  updatedAt: Timestamp;
}
```

```ts
coupleSpace/main/goals/{goalId}/checkItems/{checkItemId} {
  text: string;
  isDone: boolean;
  checkedBy: "kihyun" | "minju" | null;
  checkedAt: Timestamp | null;
}
```

```ts
coupleSpace/main/goals/{goalId}/dailyRecords/{date} {
  date: "YYYY-MM-DD";
  completed: boolean;
  completedBy: Array<"kihyun" | "minju">;
  reflectedAt: Timestamp;
}
```

## Calendar Events

```ts
coupleSpace/main/calendarEvents/{eventId} {
  title: string;
  date: string;
  startTime: string | null;
  endTime: string | null;
  location: string | null;
  memo: string | null;
  reminderEnabled: boolean;
  reminderTime: string | null;
  createdBy: "kihyun" | "minju";
  createdAt: Timestamp;
  updatedAt: Timestamp;
}
```
