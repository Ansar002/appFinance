import { Response } from "express";
import { AuthRequest } from "../middleware/authMiddleware";
import prisma from "../prisma/client";

export const getExpenses = async (req: AuthRequest, res: Response) => {
  try {
    const { month, year } = req.query;
    const where: any = { userId: req.userId! };

    if (month && year) {
      const start = new Date(Number(year), Number(month) - 1, 1);
      const end = new Date(Number(year), Number(month), 1);
      where.date = { gte: start, lt: end };
    }

    const expenses = await prisma.expense.findMany({
      where,
      include: { category: true },
      orderBy: { date: "desc" },
    });
    res.json(expenses);
  } catch {
    res.status(500).json({ error: "Greška pri dohvatanju troškova" });
  }
};

export const createExpense = async (req: AuthRequest, res: Response) => {
  try {
    const { amount, description, date, categoryId } = req.body;
    const expense = await prisma.expense.create({
      data: {
        amount: Number(amount),
        description,
        date: new Date(date),
        categoryId: Number(categoryId),
        userId: req.userId!,
      },
      include: { category: true },
    });
    res.status(201).json(expense);
  } catch {
    res.status(500).json({ error: "Greška pri kreiranju troška" });
  }
};

export const updateExpense = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const { amount, description, date, categoryId } = req.body;
    const expense = await prisma.expense.updateMany({
      where: { id: Number(id), userId: req.userId! },
      data: {
        amount: Number(amount),
        description,
        date: new Date(date),
        categoryId: Number(categoryId),
      },
    });
    if (expense.count === 0) {
      res.status(404).json({ error: "Trošak nije pronađen" });
      return;
    }
    res.json({ message: "Trošak ažuriran" });
  } catch {
    res.status(500).json({ error: "Greška pri ažuriranju troška" });
  }
};

export const deleteExpense = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const deleted = await prisma.expense.deleteMany({
      where: { id: Number(id), userId: req.userId! },
    });
    if (deleted.count === 0) {
      res.status(404).json({ error: "Trošak nije pronađen" });
      return;
    }
    res.json({ message: "Trošak obrisan" });
  } catch {
    res.status(500).json({ error: "Greška pri brisanju troška" });
  }
};

export const getStats = async (req: AuthRequest, res: Response) => {
  try {
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 1);

    const expenses = await prisma.expense.findMany({
      where: {
        userId: req.userId!,
        date: { gte: startOfMonth, lt: endOfMonth },
      },
      include: { category: true },
    });

    const total = expenses.reduce((sum, e) => sum + e.amount, 0);

    const byCategory: Record<string, { name: string; color: string; total: number }> = {};
    expenses.forEach((e) => {
      const key = e.category.name;
      if (!byCategory[key]) {
        byCategory[key] = { name: key, color: e.category.color, total: 0 };
      }
      byCategory[key].total += e.amount;
    });

    const byDay: Record<string, number> = {};
    expenses.forEach((e) => {
      const day = e.date.toISOString().split("T")[0];
      byDay[day] = (byDay[day] || 0) + e.amount;
    });

    res.json({
      total,
      byCategory: Object.values(byCategory),
      byDay: Object.entries(byDay)
        .map(([date, amount]) => ({ date, amount }))
        .sort((a, b) => a.date.localeCompare(b.date)),
    });
  } catch {
    res.status(500).json({ error: "Greška pri dohvatanju statistike" });
  }
};
