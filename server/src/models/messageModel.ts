import mongoose, { Document, Schema } from "mongoose";

interface IMessage extends Document {
  sender_id: mongoose.Schema.Types.ObjectId;
  content: string;
  createdAt: Date;
}

const messageSchema = new Schema<IMessage>({
  sender_id: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  content: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});

const Message = mongoose.model<IMessage>("Message", messageSchema);

export { Message };
