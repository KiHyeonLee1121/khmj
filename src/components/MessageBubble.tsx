import { userName } from "../data/users";
import type { Message } from "../types/message";
import type { UserId } from "../types/user";

type Props = {
  message: Message;
  currentUser: UserId;
};

export const MessageBubble = ({ message, currentUser }: Props) => {
  const isMine = message.senderId === currentUser;
  const time = new Intl.DateTimeFormat("ko-KR", { hour: "2-digit", minute: "2-digit" }).format(new Date(message.createdAt));

  return (
    <div className={`message-row ${isMine ? "message-row--mine" : ""}`}>
      <div className={`message-bubble ${isMine ? "message-bubble--mine" : ""}`}>
        <span className="message-bubble__sender">{userName(message.senderId)}</span>
        <p>{message.content}</p>
        <time>{time}</time>
      </div>
    </div>
  );
};
