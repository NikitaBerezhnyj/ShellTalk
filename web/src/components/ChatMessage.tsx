import { Container } from "react-bootstrap";
import "../styles/components/ChatMessage.css";

interface IChatMessage {
  username: string;
  message: string;
}

function ChatMessage({ username, message }: IChatMessage) {
  return (
    <Container className="chat-message-wrap">
      <div className="chat-message-container">
        <div className="chat-message-username">
          <p>{username}</p>
        </div>{" "}
        <div className="chat-message-message">
          <p>{message}</p>
        </div>
      </div>
    </Container>
  );
}

export default ChatMessage;
