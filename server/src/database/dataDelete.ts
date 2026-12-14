import "dotenv/config";
import mongoose from "mongoose";
import connectionDB from "../configs/dbConfig";
import { User } from "../models/userModel";
import { Message } from "../models/messageModel";

const deleteRecords = async (target: "all" | "messages" | "users"): Promise<void> => {
  try {
    await connectionDB();

    if (target === "all") {
      const userResult = await User.deleteMany({});
      const messageResult = await Message.deleteMany({});
      console.log(
        `${userResult.deletedCount} користувач(ів) та ${messageResult.deletedCount} повідомлень успішно видалено.`
      );
    } else if (target === "messages") {
      const messageResult = await Message.deleteMany({});
      console.log(`${messageResult.deletedCount} повідомлень успішно видалено.`);
    } else if (target === "users") {
      const userResult = await User.deleteMany({});
      console.log(`${userResult.deletedCount} користувач(ів) успішно видалено.`);
    } else {
      console.log("Невідомий параметр. Використовуйте 'all', 'messages' або 'users'.");
    }
  } catch (error) {
    console.error("Помилка при видаленні записів:", (error as Error).message);
  } finally {
    await mongoose.connection.close();
  }
};

export { deleteRecords };
