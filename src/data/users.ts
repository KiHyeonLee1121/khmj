import type { CoupleUser } from "../types/user";

export const COUPLE_USERS: Record<CoupleUser["id"], CoupleUser> = {
  kihyun: {
    id: "kihyun",
    name: "기현",
    birthDate: "2000-11-21",
    partnerBirthDate: "2000-01-01",
    anniversaryDate: "2024-01-01",
  },
  minju: {
    id: "minju",
    name: "민주",
    birthDate: "2000-01-01",
    partnerBirthDate: "2000-11-21",
    anniversaryDate: "2024-01-01",
  },
};

export const userName = (id: CoupleUser["id"]) => COUPLE_USERS[id].name;
