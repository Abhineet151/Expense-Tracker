// models/userModel.js
const pool = require("../config/db");

const createUsersTable = async () => {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS users (
      id SERIAL PRIMARY KEY,
      name VARCHAR(100) NOT NULL,
      email VARCHAR(120) UNIQUE NOT NULL,
      password_hash VARCHAR(200) NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
  `);
};
createUsersTable();

const User = {
  findByEmail: (email) => pool.query("SELECT * FROM users WHERE email=$1", [email]),
  create: (name, email, password_hash) =>
    pool.query(
      "INSERT INTO users (name, email, password_hash) VALUES ($1,$2,$3) RETURNING id, name, email, created_at",
      [name, email, password_hash]
    ),
};

module.exports = User;
