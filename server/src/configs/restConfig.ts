import express, { Express } from "express";
import cors from "cors";
import userRoutes from "../routes/userRoutes";
import chatRoutes from "../routes/chatRoutes";

const createRestServer = (): Express => {
  const app = express();
  app.use(express.json());

  const requiredEnvVars: string[] = ["PORT", "HOST", "DB", "SALT", "JWT_PRIVATE_TOKEN"];

  const missingVars: string[] = requiredEnvVars.filter(key => !process.env[key]);

  if (missingVars.length > 0) {
    console.error(`Missing necessary environment variables: ${missingVars.join(", ")}`);
    process.exit(1);
  }

  app.use(cors({ origin: process.env.ORIGIN_WEBSITE || "http://localhost:5173" }));
  app.use(express.json());

  app.use("/api", userRoutes);
  app.use("/api", chatRoutes);

  app.use("/uploads", express.static("uploads"));

  return app;
};

export default createRestServer;
