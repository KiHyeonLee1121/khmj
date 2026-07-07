import { FormEvent, useEffect, useRef, useState } from "react";
import { Send } from "lucide-react";
import { BackButton } from "../components/BackButton";
import { MessageBubble } from "../components/MessageBubble";
import { sendMessage, watchMessages } from "../services/chatService";
import type { Message } from "../types/message";
import type { UserId } from "../types/user";

type Props = {
  selectedUser: UserId;
  onBack: () => void;
};

export const ChatPage = ({ selectedUser, onBack }: Props) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [content, setContent] = useState("");
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => watchMessages(setMessages), []);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [messages.length]);

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (!content.trim()) return;
    await sendMessage(selectedUser, content.trim());
    setContent("");
  };

  return (
    <section className="screen detail-screen fade-in">
      <BackButton onBack={onBack} />
      <div className="screen-heading compact-heading">
        <p>간단 채팅</p>
        <h1>흘려보내기 아까운 말</h1>
      </div>
      <div className="message-list" ref={listRef}>
        {messages.length === 0 && <p className="empty-text">아직 메시지가 없어요.</p>}
        {messages.map((message) => (
          <MessageBubble key={message.id} message={message} currentUser={selectedUser} />
        ))}
      </div>
      <form className="composer" onSubmit={submit}>
        <input value={content} onChange={(event) => setContent(event.target.value)} placeholder="메시지 입력" />
        <button className="icon-button" type="submit" aria-label="전송">
          <Send size={20} />
        </button>
      </form>
    </section>
  );
};
