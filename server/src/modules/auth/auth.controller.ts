import { Request, Response } from "express";

export class AuthController {
  async login(req: Request, res: Response) {
    res.json({ message: "Login endpoint" });
  }

  async register(req: Request, res: Response) {
    res.json({ message: "Register endpoint" });
  }
}