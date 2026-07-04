import { Router } from "express";
import { ResumesController } from "./resumes.controller.js";

const controller = new ResumesController();

export const resumesRouter = Router();

resumesRouter.post("/resumes", controller.upload.bind(controller));
resumesRouter.get("/resumes", controller.getAll.bind(controller));
resumesRouter.get("/resumes/:id", controller.findById.bind(controller));
resumesRouter.delete("/resumes/:id", controller.delete.bind(controller));