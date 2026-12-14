import { useState, useEffect, useRef } from "react";
import Header from "../components/Header";
import ChatHistory from "../components/ChatHistory";
import UserInput from "../components/UserInput";
import AccountAction from "../components/AccountAction";
import WsService from "../services/wsServices";
import { getUserIDFromToken, getUserNameFromToken } from "../utils/getUserFromToken";
import { getUserByUsername } from "../api/userApi";
import { getChatHistory, getActiveUsers } from "../api/chatApi";

interface ChatMessage {
  type: "chat";
  sender_id: string;
  sender_username: string;
  content: string;
}

function Chat() {
  const [isAccountActionActive, setIsAccountActionActive] = useState(false);
  const [messages, setMessages] = useState<{ username: string; message: string }[]>([]);
  const wsService = useRef(new WsService("ws://localhost:5000")).current;

  useEffect(() => {
    const token = localStorage.getItem("jwtToken") || "";
    if (!token) {
      console.warn("No auth token found in localStorage");
      return;
    }

    if (!wsService.isConnected()) {
      try {
        wsService.connect(token, onMessage, onError);
      } catch (error) {
        console.error("Failed to connect WebSocket:", error);
      }
    }

    return () => {
      if (wsService.isConnected()) {
        wsService.disconnect();
      }
    };
  }, [wsService]);

  const onMessage = (data: ChatMessage) => {
    if (data.type === "chat") {
      const token = localStorage.getItem("jwtToken") || "";
      const user_id = getUserIDFromToken(token);

      if (user_id) {
        const { sender_username, sender_id, content } = data as ChatMessage;
        const displayedSenderUsername =
          sender_id === user_id ? `${sender_username} (you)` : sender_username;

        setMessages(prevMessages => [
          ...prevMessages,
          {
            username: displayedSenderUsername,
            message: content
          }
        ]);
      }
    }
  };

  const onError = (error: Event) => {
    console.error("WebSocket error:", error);
  };

  const commands: Record<string, (args: string[]) => void> = {
    "/help": () => handleHelpCommand(),
    "/history": args => handleHistoryCommand(args),
    "/user": args => handleUserCommand(args),
    "/active": args => handleActiveCommand(args),
    "/settings": () => setIsAccountActionActive(true),
    "/clear": () => setMessages([]),
    "/exit": () => localStorage.removeItem("jwtToken")
  };

  const handleHelpCommand = () => {
    const helpMessage = {
      username: "SYSTEM",
      message: `
      Welcome to the chat! Here are some commands you can use:

      /help        - Shows this help message.
      /history     - Fetches the chat history (you can specify a number or "all").
      /user <name> - Fetches information about a user.
      /users       - Fetches the count of alive users.
      /settings    - Opens your account settings.
      /clear       - Clears the chat history.

      Type your message and press enter to send it! Have fun chatting!
    `
    };
    setMessages(prevMessages => [...prevMessages, helpMessage]);
  };

  const handleHistoryCommand = async (args: string[]) => {
    const limit: number | "all" =
      args[0]?.toLowerCase() === "all" ? "all" : parseInt(args[0], 10) || 10;

    try {
      const token = localStorage.getItem("jwtToken") || "";
      const user_id = getUserIDFromToken(token);

      const response = await getChatHistory(limit);
      if (response.success) {
        const newMessages = response.data.map(({ sender_id, sender_username, content }) => {
          const displayedSenderUsername =
            sender_id === user_id ? `${sender_username} (you)` : sender_username;

          return {
            username: displayedSenderUsername,
            message: content
          };
        });

        setMessages(prevMessages => [...prevMessages, ...newMessages]);
      }
    } catch (error) {
      console.error("Failed to fetch chat history:", error);
    }
  };

  const handleUserCommand = async (args: string[]) => {
    if (args.length === 0) {
      console.log("User about whom to tell is not specified");
      return;
    }

    const param = args[0];
    const response = await getUserByUsername(param);
    const userInformationMessage = {
      username: "SYSTEM",
      message: `username: ${response.username}, email: ${response.email}`
    };
    setMessages(prevMessages => [...prevMessages, userInformationMessage]);
  };

  const handleActiveCommand = async (args: string[]) => {
    try {
      if (args.length === 0) {
        console.log("Fetching count of active users");
        const response = await getActiveUsers();

        if (response.success) {
          if ("count" in response) {
            const message = response.count
              ? `There are ${response.count} active users.`
              : "No active users at the moment.";
            setMessages(prevMessages => [...prevMessages, { username: "SYSTEM", message }]);
          } else {
            setMessages(prevMessages => [
              ...prevMessages,
              { username: "SYSTEM", message: "Invalid response format." }
            ]);
          }
        } else {
          setMessages(prevMessages => [
            ...prevMessages,
            { username: "SYSTEM", message: "Failed to fetch active users count." }
          ]);
        }
        return;
      }

      const param = args[0];
      if (param === "all") {
        console.log("Fetching count of active users and their nicknames");
        const response = await getActiveUsers("all");
        if (response.success && "users" in response && response.users) {
          const usersList = response.users.join(", ");
          const message = `Active users: ${usersList}`;
          setMessages(prevMessages => [...prevMessages, { username: "SYSTEM", message }]);
        } else {
          setMessages(prevMessages => [
            ...prevMessages,
            { username: "SYSTEM", message: "Failed to fetch active users and their nicknames." }
          ]);
        }
      } else {
        console.log(`Fetching if ${param} is active or not`);
        const response = await getActiveUsers(param);

        if (response.success && "status" in response) {
          const message = response.status
            ? `${param} is currently active.`
            : `${param} is not active.`;
          setMessages(prevMessages => [...prevMessages, { username: "SYSTEM", message }]);
        } else {
          setMessages(prevMessages => [
            ...prevMessages,
            { username: "SYSTEM", message: `Failed to fetch activity status for ${param}.` }
          ]);
        }
      }
    } catch (error) {
      console.error("Failed to handle active command:", error);
      setMessages(prevMessages => [
        ...prevMessages,
        { username: "SYSTEM", message: "An error occurred while fetching active users." }
      ]);
    }
  };

  const handleUserMessage = async (message: string) => {
    if (message.startsWith("/")) {
      const [command, ...args] = message.split(" ");
      const commandHandler = commands[command];
      if (commandHandler) {
        const token = localStorage.getItem("jwtToken") || "";
        const displayedUsername = getUserNameFromToken(token) + " (you)";
        setMessages(prevMessages => [
          ...prevMessages,
          {
            username: displayedUsername,
            message: message
          }
        ]);
        commandHandler(args);
      } else {
        sendMessage(command);
      }
    } else {
      sendMessage(message);
    }
  };

  const sendMessage = async (message: string) => {
    const token = localStorage.getItem("jwtToken") || "";
    const user_id = getUserIDFromToken(token);

    if (wsService.isConnected() && user_id) {
      const jsonMessage = {
        sender_id: user_id,
        content: message
      };

      try {
        await wsService.sendMessage({
          type: "message",
          ...jsonMessage
        });
      } catch (error) {
        console.error("Error sending message:", error);
      }
    } else {
      console.error("WebSocket is not connected or user ID is invalid");
    }
  };

  return (
    <div>
      <Header setIsAccountActionActive={setIsAccountActionActive} />
      <ChatHistory messages={messages} />
      <UserInput sendMessage={handleUserMessage} />
      {isAccountActionActive && (
        <AccountAction setIsAccountActionActive={setIsAccountActionActive} />
      )}
    </div>
  );
}

export default Chat;
