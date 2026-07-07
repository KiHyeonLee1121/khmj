import { CalendarDays, Camera, Dices, Flag, MessageCircle, Palette, Sparkles } from "lucide-react";
import { DashboardCard } from "../components/DashboardCard";
import { COUPLE_USERS, userName } from "../data/users";
import { useTheme } from "../hooks/useTheme";
import type { AppRoute } from "../app/router";
import type { UserId } from "../types/user";

type Props = {
  selectedUser: UserId;
  onNavigate: (route: AppRoute) => void;
};

const calculateDDay = () => {
  const start = new Date(COUPLE_USERS.kihyun.anniversaryDate);
  const today = new Date();
  const diff = today.getTime() - start.getTime();
  return Math.max(1, Math.floor(diff / 86400000) + 1);
};

export const MainDashboardPage = ({ selectedUser, onNavigate }: Props) => {
  const { theme } = useTheme();

  return (
    <section className="screen fade-in">
      <header className="dashboard-hero">
        <p>{userName(selectedUser)}로 접속 중</p>
        <h1>기현 ♥ 민주</h1>
        <div className="hero-meta">
          <span>D+{calculateDDay()}</span>
          <span>{theme.name}</span>
        </div>
      </header>
      <div className="today-card">
        <strong>오늘의 공간</strong>
        <span>작은 계획 하나만 정리해도 우리 하루가 덜 흘러가요.</span>
      </div>
      <div className="dashboard-grid">
        <DashboardCard icon={MessageCircle} title="채팅" description="간단한 메모와 링크" onClick={() => onNavigate("chat")} />
        <DashboardCard icon={Sparkles} title="같이 할 것" description="보고 먹고 가고 싶은 것" onClick={() => onNavigate("sharedItems")} />
        <DashboardCard icon={Camera} title="사진 아카이브" description="2차 기능 준비됨" onClick={() => onNavigate("photos")} />
        <DashboardCard icon={Flag} title="목표" description="체크리스트 확장 자리" onClick={() => onNavigate("goals")} />
        <DashboardCard icon={CalendarDays} title="캘린더" description="약속과 기념일" onClick={() => onNavigate("calendar")} />
        <DashboardCard icon={Dices} title="랜덤 뽑기" description="오늘 뭐할지 고르기" onClick={() => onNavigate("random")} />
        <DashboardCard icon={Palette} title="테마 설정" description="둘이 같은 테마 고르기" onClick={() => onNavigate("themeSettings")} />
      </div>
    </section>
  );
};
