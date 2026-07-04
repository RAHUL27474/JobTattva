import { Router } from "express";
import { ApplicationController } from "./application.controller.js";

const controller = new ApplicationController();

export const applicationRouter = Router();

applicationRouter.post("/applications", controller.create.bind(controller));
applicationRouter.get("/applications", controller.findAll.bind(controller));
applicationRouter.get("/applications/:id", controller.findById.bind(controller));
applicationRouter.put("/applications/:id", controller.update.bind(controller));
applicationRouter.delete("/applications/:id", controller.delete.bind(controller));