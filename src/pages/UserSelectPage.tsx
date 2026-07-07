import { Heart } from "lucide-react";
import { COUPLE_USERS } from "../data/users";
import type { UserId } from "../types/user";

type Props = {
  onSelect: (userId: UserId) => void;
};

export const UserSelectPage = ({ onSelect }: Props) => (
  <section className="screen centered-screen fade-in">
    <div className="brand-mark">
      <Heart size={28} fill="currentColor" />
    </div>
    <div className="screen-heading">
      <p>우리 둘만의 공간</p>
      <h1>기현 민주</h1>
    </div>
    <div className="select-grid">
      {Object.values(COUPLE_USERS).map((user) => (
        <button className="person-card" key={user.id} type="button" onClick={() => onSelect(user.id)}>
          <span>{user.name}</span>
          <small>나로 시작하기</small>
        </button>
      ))}
    </div>
  </section>
);
