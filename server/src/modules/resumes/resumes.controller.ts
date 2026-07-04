import { Request, Response } from "express";

export class ResumesController {
  async upload(req: Request, res: Response) {
    res.json({ message: "Upload resume" });
  }

  async getAll(req: Request, res: Response) {
    res.json({ message: "Get all resumes" });
  }

  async findById(req: Request, res: Response) {
    res.json({ message: "Get resume by id" });
  }

  async delete(req: Request, res: Response) {
    res.json({ message: "Delete resume" });
  }
}