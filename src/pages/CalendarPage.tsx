import { BackButton } from "../components/BackButton";

export const CalendarPage = ({ onBack }: { onBack: () => void }) => (
  <section className="screen detail-screen fade-in">
    <BackButton onBack={onBack} />
    <div className="screen-heading compact-heading">
      <p>캘린더</p>
      <h1>약속과 기념일 자리</h1>
    </div>
    <div className="calendar-shell">
      {Array.from({ length: 35 }).map((_, index) => (
        <span className={index === new Date().getDate() - 1 ? "today" : ""} key={index}>
          {index + 1 <= 31 ? index + 1 : ""}
        </span>
      ))}
    </div>
  </section>
);
