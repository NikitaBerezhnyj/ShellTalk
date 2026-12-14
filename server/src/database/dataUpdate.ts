import "dotenv/config";
import mongoose from "mongoose";
import connectionDB from "../configs/dbConfig";
import { User } from "../models/userModel";
import { Message } from "../models/messageModel";
type FieldType = "number" | "boolean" | "string";
type FieldValueType<T extends FieldType> = T extends "string"
  ? string
  : T extends "number"
    ? number
    : T extends "boolean"
      ? boolean
      : never;

const addFieldToUsers = async <T extends FieldType>(
  fieldType: T,
  fieldName: string,
  fieldValue: FieldValueType<T>
): Promise<void> => {
  try {
    await connectionDB();

    if (
      (fieldType === "string" && typeof fieldValue !== "string") ||
      (fieldType === "number" && typeof fieldValue !== "number") ||
      (fieldType === "boolean" && typeof fieldValue !== "boolean")
    ) {
      throw new Error(`Невідповідність типу '${fieldValue}' до '${fieldType}'.`);
    }

    const users = await User.find({});
    let updatedCount = 0;

    for (const user of users) {
      user.set(fieldName, fieldValue);
      await user.save();
      updatedCount++;
    }

    console.log(`Оновлено ${updatedCount} користувачів.`);
  } catch (error) {
    console.error("Помилка:", (error as Error).message);
  } finally {
    await mongoose.connection.close();
  }
};

const addFieldToMessages = async <T extends FieldType>(
  fieldType: T,
  fieldName: string,
  fieldValue: FieldValueType<T>
): Promise<void> => {
  try {
    await connectionDB();

    if (
      (fieldType === "string" && typeof fieldValue !== "string") ||
      (fieldType === "number" && typeof fieldValue !== "number") ||
      (fieldType === "boolean" && typeof fieldValue !== "boolean")
    ) {
      throw new Error(`Невідповідність типу '${fieldValue}' до '${fieldType}'.`);
    }

    const messages = await Message.find({});
    let updatedCount = 0;

    for (const message of messages) {
      message.set(fieldName, fieldValue);
      await message.save();
      updatedCount++;
    }

    console.log(`Оновлено ${updatedCount} повідомлень.`);
  } catch (error) {
    console.error("Помилка:", (error as Error).message);
  } finally {
    await mongoose.connection.close();
  }
};

export { addFieldToUsers, addFieldToMessages };
