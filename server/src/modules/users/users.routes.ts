import { Router } from "express";
import { UsersController } from "./users.controller.js";

const controller = new UsersController();

export const usersRouter = Router();

usersRouter.get("/users/profile", controller.getProfile.bind(controller));
usersRouter.put("/users/profile", controller.updateProfile.bind(controller));