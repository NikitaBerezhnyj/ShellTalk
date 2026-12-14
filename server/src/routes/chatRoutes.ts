import { Router, Request, Response } from "express";
import { getMessages, getActiveUsersInfo } from "../controllers/chatController";

const router = Router();

router.get("/messages", async (req: Request, res: Response) => {
  try {
    await getMessages(req, res);
  } catch (error) {
    console.error("Error in /messages route:", error);
    res.status(500).send({ message: "Internal Server Error" });
  }
});

router.get("/active", async (req: Request, res: Response) => {
  try {
    await getActiveUsersInfo(req, res);
  } catch (error) {
    console.error("Error in /active route:", error);
    res.status(500).send({ message: "Internal Server Error" });
  }
});

export default router;
