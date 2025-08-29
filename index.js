// index.js
const express = require("express");
const bodyParser = require("body-parser");
const expenseRoutes = require("./routes/expenseRoutes");
const authRoutes = require("./routes/authRoutes");
require("dotenv").config();

const app = express();
const port = process.env.PORT || 3000;

app.use(bodyParser.json());

app.use("/api/auth", authRoutes);
app.use("/api/expenses", expenseRoutes);

app.listen(port, () => {
  console.log(`✅ Expense Tracker API running on http://localhost:${port}`);
});
