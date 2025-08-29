// controllers/expenseController.js
const Expense = require("../models/expenseModel");

exports.getExpenses = async (req, res) => {
  try {
    const { userId } = req.body;
    if (!userId) return res.status(400).json({ success: false, message: "userId required" });

    const result = await Expense.getAllByUser(userId);
    res.json({ success: true, data: result.rows });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getExpenseById = async (req, res) => {
  try {
    const { userId } = req.body;
    if (!userId) return res.status(400).json({ success: false, message: "userId required" });

    const result = await Expense.getByIdForUser(req.params.id, userId);
    if (!result.rows.length) return res.status(404).json({ success: false, message: "Expense not found" });
    res.json({ success: true, data: result.rows[0] });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.createExpense = async (req, res) => {
  try {
    const { title, amount, category, userId } = req.body;
    if (!title || amount === undefined || !userId) {
      return res.status(400).json({ success: false, message: "Title, amount, and userId are required" });
    }
    const result = await Expense.createForUser(title, amount, category ?? null, userId);
    res.status(201).json({ success: true, data: result.rows[0] });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.updateExpense = async (req, res) => {
  try {
    const { title, amount, category, userId } = req.body;
    if (!userId) return res.status(400).json({ success: false, message: "userId required" });

    const result = await Expense.updateForUser(req.params.id, title, amount, category, userId);
    if (!result.rows.length) return res.status(404).json({ success: false, message: "Expense not found" });
    res.json({ success: true, data: result.rows[0] });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.deleteExpense = async (req, res) => {
  try {
    const { userId } = req.body;
    if (!userId) return res.status(400).json({ success: false, message: "userId required" });

    const result = await Expense.deleteForUser(req.params.id, userId);
    if (!result.rows.length) return res.status(404).json({ success: false, message: "Expense not found" });
    res.json({ success: true, message: "Expense deleted", data: result.rows[0] });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
