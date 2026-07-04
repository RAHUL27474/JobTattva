import { Request, Response } from "express";

export class UsersController {
  async getProfile(req: Request, res: Response) {
    res.json({ message: "Get user profile" });
  }

  async updateProfile(req: Request, res: Response) {
    res.json({ message: "Update user profile" });
  }
}