import { Router } from "express";
import { AuthController } from "./auth.controller.js";

const controller = new AuthController();

export const authRouter = Router();

authRouter.post("/auth/login", controller.login.bind(controller));
authRouter.post("/auth/register", controller.register.bind(controller));