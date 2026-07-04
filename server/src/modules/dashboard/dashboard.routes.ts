import { Router } from "express";
import { DashboardController } from "./dashboard.controller.js";

const controller = new DashboardController();

export const dashboardRouter = Router();

dashboardRouter.get("/dashboard/stats", controller.getStats.bind(controller));
dashboardRouter.get("/dashboard/overview", controller.getOverview.bind(controller));