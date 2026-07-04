import express from "express";
import cors from "cors";
import {
  healthRouter,
  authRouter,
  applicationRouter,
  dashboardRouter,
  usersRouter,
  resumesRouter
} from "./modules/index.js";

export function createApp() {
  const app = express();

  app.use(cors());
  app.use(express.json());

  app.get("/", (req, res) => {
    res.json({ name: "jobtattva-server" });
  });

  app.use("/api", healthRouter);
  app.use("/api", authRouter);
  app.use("/api", applicationRouter);
  app.use("/api", dashboardRouter);
  app.use("/api", usersRouter);
  app.use("/api", resumesRouter);

  return app;
}