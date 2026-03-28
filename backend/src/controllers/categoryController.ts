import { Response } from "express";
import { AuthRequest } from "../middleware/authMiddleware";
import prisma from "../prisma/client";

export const getCategories = async (req: AuthRequest, res: Response) => {
  try {
    const categories = await prisma.category.findMany({
      where: { userId: req.userId! },
      orderBy: { name: "asc" },
    });
    res.json(categories);
  } catch {
    res.status(500).json({ error: "Greška pri dohvatanju kategorija" });
  }
};

export const createCategory = async (req: AuthRequest, res: Response) => {
  try {
    const { name, color } = req.body;
    const category = await prisma.category.create({
      data: { name, color: color || "#6366f1", userId: req.userId! },
    });
    res.status(201).json(category);
  } catch {
    res.status(500).json({ error: "Greška pri kreiranju kategorije" });
  }
};

export const updateCategory = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const { name, color } = req.body;
    const category = await prisma.category.updateMany({
      where: { id: Number(id), userId: req.userId! },
      data: { name, color },
    });
    if (category.count === 0) {
      res.status(404).json({ error: "Kategorija nije pronađena" });
      return;
    }
    res.json({ message: "Kategorija ažurirana" });
  } catch {
    res.status(500).json({ error: "Greška pri ažuriranju kategorije" });
  }
};

export const deleteCategory = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const deleted = await prisma.category.deleteMany({
      where: { id: Number(id), userId: req.userId! },
    });
    if (deleted.count === 0) {
      res.status(404).json({ error: "Kategorija nije pronađena" });
      return;
    }
    res.json({ message: "Kategorija obrisana" });
  } catch {
    res.status(500).json({ error: "Greška pri brisanju kategorije" });
  }
};
