export type UserId = "kihyun" | "minju";

export type CoupleUser = {
  id: UserId;
  name: string;
  birthDate: string;
  partnerBirthDate: string;
  anniversaryDate: string;
};

export type LocalSession = {
  selectedUser: UserId | null;
  coupleId: "main";
  initialSetupCompleted: boolean;
  currentThemeId: string;
  accepted: boolean;
  pushPermissionStatus: NotificationPermission | "unsupported";
  lastOpenedAt: string;
};

export type AcceptStatus = Record<UserId, boolean>;
