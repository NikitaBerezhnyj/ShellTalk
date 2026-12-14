import dotenv from "dotenv";
import bcrypt from "bcrypt";
import { Request, Response } from "express";
import { User, validateRegistration, validateLogin } from "../models/userModel";

dotenv.config();

export const registerUser = async (req: Request, res: Response): Promise<Response> => {
  try {
    const { error } = validateRegistration(req.body);
    if (error) return res.status(400).send({ message: error.details[0].message });

    const userEmail = await User.findOne({ email: req.body.email });
    if (userEmail)
      return res.status(409).send({ message: "User with given email already exists!" });

    const userUsername = await User.findOne({ username: req.body.username });
    if (userUsername)
      return res.status(409).send({ message: "User with given username already exists!" });

    const salt = await bcrypt.genSalt(Number(process.env.SALT));
    const hashPassword = await bcrypt.hash(req.body.password, salt);

    const newUser = new User({ ...req.body, password: hashPassword });
    await newUser.save();

    const token = newUser.generateAuthToken();

    return res.status(201).send({ message: "User created successfully", token: token });
  } catch (err) {
    console.error("Error during user registration:", err);
    return res.status(500).send({ message: "Internal Server Error" });
  }
};

export const loginUser = async (req: Request, res: Response): Promise<Response> => {
  try {
    const { error } = validateLogin(req.body);
    if (error) return res.status(400).send({ message: error.details[0].message });

    const user = await User.findOne({ email: req.body.email });
    if (!user) return res.status(401).send({ message: "Invalid Email or Password" });

    const validPassword = await bcrypt.compare(req.body.password, user.password);
    if (!validPassword) return res.status(401).send({ message: "Invalid Email or Password" });

    const token = user.generateAuthToken();
    return res.status(200).send({
      message: "Logged in successfully",
      token: token
    });
  } catch {
    return res.status(500).send({ message: "Internal Server Error" });
  }
};

export const getUser = async (req: Request, res: Response): Promise<Response> => {
  const { username } = req.params;

  try {
    const user = await User.findOne({ username }).select("username email");
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    return res.status(200).json({
      username: user.username,
      email: user.email
    });
  } catch (error) {
    console.error("Error fetching user by username:", error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

export const editUser = async (req: Request, res: Response): Promise<Response> => {
  const userId = req.params.id;
  const { username, email, password } = req.body;

  try {
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const updatedData: Record<string, string | undefined> = {};

    if (username) {
      updatedData.username = username;
    }

    if (email) {
      updatedData.email = email;
    }

    if (password) {
      const hashedPassword = await bcrypt.hash(password, 10);
      updatedData.password = hashedPassword;
    }

    const updatedUser = await User.findOneAndUpdate(
      { _id: userId },
      { $set: updatedData },
      { new: true }
    );

    if (!updatedUser) {
      return res.status(404).json({ message: "User not found" });
    }

    return res.status(200).json({
      message: "Profile updated successfully",
      data: updatedUser
    });
  } catch (error) {
    console.error("Error updating profile:", error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

export const deleteUser = async (req: Request, res: Response): Promise<Response> => {
  const userId = req.params.id;

  try {
    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    await User.deleteOne({ _id: userId });

    return res.status(200).json({ message: "User deleted successfully" });
  } catch (error) {
    console.error("Error deleting user:", error);
    return res.status(500).json({ message: "Error deleting user" });
  }
};
