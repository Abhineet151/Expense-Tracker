// models/expenseModel.js
const pool = require("../config/db");

const createTable = async () => {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS expenses (
      id SERIAL PRIMARY KEY,
      title VARCHAR(100) NOT NULL,
      amount NUMERIC(10,2) NOT NULL,
      category VARCHAR(50),
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      user_id INTEGER REFERENCES users(id)
    );
  `);
};
createTable();

const Expense = {
  getAllByUser: (userId) =>
    pool.query("SELECT * FROM expenses WHERE user_id=$1 ORDER BY created_at DESC", [userId]),

  getByIdForUser: (id, userId) =>
    pool.query("SELECT * FROM expenses WHERE id=$1 AND user_id=$2", [id, userId]),

  createForUser: (title, amount, category, userId) =>
    pool.query(
      "INSERT INTO expenses (title, amount, category, user_id) VALUES ($1,$2,$3,$4) RETURNING *",
      [title, amount, category, userId]
    ),

  updateForUser: (id, title, amount, category, userId) =>
    pool.query(
      "UPDATE expenses SET title=$1, amount=$2, category=$3 WHERE id=$4 AND user_id=$5 RETURNING *",
      [title, amount, category, id, userId]
    ),

  deleteForUser: (id, userId) =>
    pool.query("DELETE FROM expenses WHERE id=$1 AND user_id=$2 RETURNING *", [id, userId]),
};

module.exports = Expense;
