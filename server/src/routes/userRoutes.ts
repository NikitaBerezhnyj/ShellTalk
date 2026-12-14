import { Router, Request, Response } from "express";
import {
  registerUser,
  loginUser,
  getUser,
  editUser,
  deleteUser
} from "../controllers/userController";

const router = Router();

router.post("/register", async (req: Request, res: Response) => {
  try {
    await registerUser(req, res);
  } catch (error) {
    console.error("Error in /register route:", error);
    res.status(500).send({ message: "Internal Server Error" });
  }
});

router.post("/login", async (req: Request, res: Response) => {
  try {
    await loginUser(req, res);
  } catch (error) {
    console.error("Error in /login route:", error);
    res.status(500).send({ message: "Internal Server Error" });
  }
});

router.get("/user/:username", async (req: Request, res: Response) => {
  try {
    await getUser(req, res);
  } catch (error) {
    console.error("Error in /profile/:username route:", error);
    res.status(500).send({ message: "Internal Server Error" });
  }
});

router.put("/user/:id", async (req: Request, res: Response) => {
  try {
    await editUser(req, res);
  } catch (error) {
    console.error("Error in /profile/:username/edit route:", error);
    res.status(500).send({ message: "Internal Server Error" });
  }
});

router.delete("/user/:id", async (req: Request, res: Response) => {
  try {
    await deleteUser(req, res);
  } catch (error) {
    console.error("Error in /user/:id route:", error);
    res.status(500).send({ message: "Internal Server Error" });
  }
});

export default router;
