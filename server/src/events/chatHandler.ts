import { WebSocket } from "ws";
import { Message } from "../models/messageModel";
import { User } from "../models/userModel";
import { broadcastMessage } from "./connectionHandler";
import mongoose from "mongoose";

interface NewMessageData {
  sender_id: string;
  content: string;
}

const handleNewMessage = async (ws: WebSocket, data: NewMessageData) => {
  try {
    const { sender_id, content } = data;

    const senderObjectId = new mongoose.Types.ObjectId(sender_id);
    const user = await User.findById(senderObjectId);

    const message = new Message({ sender_id: senderObjectId, content });
    await message.save();

    const senderResponse = JSON.stringify({ status: "success", message: "Message sent" });
    const otherResponse = JSON.stringify({
      type: "chat",
      sender_id: sender_id,
      sender_username: user?.username || "guest",
      content: content
    });

    ws.send(senderResponse);
    broadcastMessage(otherResponse);
  } catch (error) {
    console.error("Error saving message:", error);
    ws.send(JSON.stringify({ status: "error", message: "Failed to save message" }));
  }
};

export { handleNewMessage };
