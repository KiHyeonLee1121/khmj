export type ThemeId = "minimalWhite" | "blackHeart" | "nightSky" | "pinkBeige" | "cinema" | "gameRoom";

export type CoupleTheme = {
  id: ThemeId;
  name: string;
  description: string;
  backgroundColor: string;
  primaryColor: string;
  secondaryColor: string;
  textColor: string;
  mutedTextColor: string;
  cardColor: string;
  borderColor: string;
  bubbleMineColor: string;
  bubbleOtherColor: string;
  calendarAccentColor: string;
};

export type ThemeVotes = Partial<Record<"kihyun" | "minju", ThemeId>>;
