import { Request, Response } from "express";
import { Message } from "../models/messageModel";
import { User } from "../models/userModel";
import { getActiveUsers, getUserStatus } from "../events/connectionHandler";

export const getMessages = async (req: Request, res: Response): Promise<Response> => {
  try {
    const { limit } = req.query;

    let messages;

    if (limit === "all") {
      messages = await Message.find();
    } else {
      const numericLimit = Number(limit) || 10;
      messages = await Message.find().sort({ createdAt: -1 }).limit(numericLimit);
      messages = messages.reverse();
    }

    const formattedMessages = await Promise.all(
      messages.map(async message => {
        const sender = await User.findById(message.sender_id);
        return {
          sender_id: message.sender_id,
          sender_username: sender ? sender.username : "Unknown User",
          content: message.content
        };
      })
    );

    return res.status(200).json({
      success: true,
      data: formattedMessages
    });
  } catch (err) {
    console.error("Error fetching messages:", err);
    return res.status(500).send({ message: "Internal Server Error" });
  }
};

export const getActiveUsersInfo = (req: Request, res: Response): Response => {
  const { flag } = req.query;

  try {
    if (!flag) {
      const activeUsers = getActiveUsers();
      return res.status(200).json({
        success: true,
        count: activeUsers.length
      });
    }

    if (flag === "all") {
      const activeUsers = getActiveUsers();
      return res.status(200).json({
        success: true,
        count: activeUsers.length,
        users: activeUsers
      });
    }

    const status = getUserStatus(flag as string);
    return res.status(200).json({
      success: true,
      status: status
    });
  } catch (error) {
    console.error("Error fetching active users info:", error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};
