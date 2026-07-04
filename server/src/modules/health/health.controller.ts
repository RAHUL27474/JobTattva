import { Request, Response } from "express";

export class HealthController {
  async check(req: Request, res: Response) {
    res.json({ ok: true, message: "healthy", time: new Date().toISOString() });
  }
}