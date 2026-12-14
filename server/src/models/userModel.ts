import mongoose, { Document, Schema } from "mongoose";
import jwt from "jsonwebtoken";
import Joi from "joi";
import passwordComplexity from "joi-password-complexity";

interface IUser extends Document {
  username: string;
  email: string;
  password: string;
  createdAt: Date;
  generateAuthToken: () => string;
}

const userSchema = new Schema<IUser>({
  username: { type: String, required: true, unique: true, trim: true },
  email: { type: String, required: true, unique: true, trim: true },
  password: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});

userSchema.methods.generateAuthToken = function (): string {
  const token = jwt.sign(
    { _id: this._id, username: this.username },
    process.env.JWT_PRIVATE_TOKEN as string,
    { expiresIn: "7d" }
  );
  return token;
};

const User = mongoose.model<IUser>("User", userSchema);

const validateRegistration = (data: { username: string; email: string; password: string }) => {
  const schema = Joi.object({
    username: Joi.string().required().label("Username"),
    email: Joi.string().email().required().label("Email"),
    password: passwordComplexity().required().label("Password")
  });
  return schema.validate(data);
};

const validateLogin = (data: { email: string; password: string }) => {
  const schema = Joi.object({
    email: Joi.string().email().required().label("Email"),
    password: Joi.string().required().label("Password")
  });
  return schema.validate(data);
};

export { User, validateRegistration, validateLogin };
