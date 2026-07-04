import { Request, Response } from "express";

export class DashboardController {
  async getStats(req: Request, res: Response) {
    res.json({ message: "Dashboard stats" });
  }

  async getOverview(req: Request, res: Response) {
    res.json({ message: "Dashboard overview" });
  }
}