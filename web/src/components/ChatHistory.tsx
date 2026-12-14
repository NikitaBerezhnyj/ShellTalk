import { Container } from "react-bootstrap";
import { useEffect, useRef, useState } from "react";
import ChatMessage from "./ChatMessage";
import ToBottomButton from "./ToBottomButton";
import "../styles/components/ChatHistory.css";

interface IChatHistory {
  messages: { username: string; message: string }[];
}

function ChatHistory({ messages }: IChatHistory) {
  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const chatContainerRef = useRef<HTMLDivElement | null>(null);
  const [showButton, setShowButton] = useState(false);

  useEffect(() => {
    scrollToLastMessage();
  }, [messages]);

  const scrollToLastMessage = () => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleScroll = () => {
    if (chatContainerRef.current) {
      const container = chatContainerRef.current;
      const scrolledDistanceFromBottom =
        container.scrollHeight - container.scrollTop - container.clientHeight;

      const scrollThreshold = 250;
      setShowButton(scrolledDistanceFromBottom > scrollThreshold);
    }
  };

  useEffect(() => {
    const chatContainer = chatContainerRef.current;
    if (chatContainer) {
      chatContainer.addEventListener("scroll", handleScroll);
    }

    return () => {
      if (chatContainer) {
        chatContainer.removeEventListener("scroll", handleScroll);
      }
    };
  }, []);

  return (
    <div className="chat-history-wrap">
      <Container>
        {messages.length === 0 ? (
          <div>
            <h3>
              There's nothing here right now. Write a message to start communicating with everyone
            </h3>
          </div>
        ) : (
          <div className="chat-history-container" ref={chatContainerRef}>
            {messages.map((msg, index) => (
              <ChatMessage key={index} username={msg.username} message={msg.message} />
            ))}
            <div ref={messagesEndRef} />
          </div>
        )}
      </Container>
      <ToBottomButton showButton={showButton} onScrollClick={scrollToLastMessage} />
    </div>
  );
}

export default ChatHistory;
