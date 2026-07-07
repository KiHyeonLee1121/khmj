import { useEffect, useState } from "react";
import { CheckCircle2, Circle } from "lucide-react";
import { LoadingSpinner } from "../components/LoadingSpinner";
import { userName } from "../data/users";
import { watchAcceptStatus } from "../services/setupService";
import type { AcceptStatus, UserId } from "../types/user";

type Props = {
  selectedUser: UserId;
  onReady: () => void;
};

export const AcceptWaitingPage = ({ onReady }: Props) => {
  const [status, setStatus] = useState<AcceptStatus>({ kihyun: false, minju: false });

  useEffect(() => watchAcceptStatus(setStatus), []);

  useEffect(() => {
    if (status.kihyun && status.minju) onReady();
  }, [onReady, status]);

  return (
    <section className="screen centered-screen fade-in">
      <LoadingSpinner />
      <div className="screen-heading">
        <p>상대방의 연결을 기다리는 중...</p>
        <h1>둘 다 Accept하면 시작해요</h1>
      </div>
      <div className="status-list">
        {(["kihyun", "minju"] as const).map((userId) => (
          <div className="status-row" key={userId}>
            {status[userId] ? <CheckCircle2 size={22} /> : <Circle size={22} />}
            <span>{userName(userId)}</span>
            <strong>{status[userId] ? "체크 완료" : "대기 중"}</strong>
          </div>
        ))}
      </div>
    </section>
  );
};
