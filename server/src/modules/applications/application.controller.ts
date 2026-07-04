import { Request, Response } from "express";

export class ApplicationController {
  async create(req: Request, res: Response) {
    res.json({ message: "Create application" });
  }

  async findAll(req: Request, res: Response) {
    res.json({ message: "Get all applications" });
  }

  async findById(req: Request, res: Response) {
    res.json({ message: "Get application by id" });
  }

  async update(req: Request, res: Response) {
    res.json({ message: "Update application" });
  }

  async delete(req: Request, res: Response) {
    res.json({ message: "Delete application" });
  }
}