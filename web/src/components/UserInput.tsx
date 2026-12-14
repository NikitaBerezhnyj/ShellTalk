import { useState, useRef } from "react";
import { IoMdSend } from "react-icons/io";
import { Container } from "react-bootstrap";
import CommandSuggestions from "./CommandSuggestions";
import "../styles/components/UserInput.css";

interface IUserInput {
  sendMessage: (message: string) => void;
}

function UserInput({ sendMessage }: IUserInput) {
  const [message, setMessage] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const handleSend = () => {
    if (message.trim() !== "") {
      sendMessage(message);
      setMessage("");
      setShowSuggestions(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleSend();
    }
  };

  const handleCommandClick = (command: string) => {
    setMessage(command);
    setShowSuggestions(false);

    if (inputRef.current) {
      const length = inputRef.current.value.length;
      inputRef.current.setSelectionRange(length, length);
      inputRef.current.focus();
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setMessage(value);
    setShowSuggestions(value.startsWith("/"));
  };

  return (
    <div className="user-input-wrap">
      {showSuggestions && (
        <CommandSuggestions input={message} onCommandClick={handleCommandClick} />
      )}
      <Container className="user-input-container">
        <input
          type="text"
          placeholder="Enter message here"
          ref={inputRef}
          value={message}
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
        />
        <button onClick={handleSend}>
          <IoMdSend />
        </button>
      </Container>
    </div>
  );
}

export default UserInput;
