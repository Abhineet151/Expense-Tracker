// controllers/authController.js
const bcrypt = require("bcrypt");
const User = require("../models/userModel");

exports.signup = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password)
      return res.status(400).json({ success: false, message: "Name, email, and password are required" });

    const exists = await User.findByEmail(email);
    if (exists.rows.length)
      return res.status(409).json({ success: false, message: "Email already in use" });

    const password_hash = await bcrypt.hash(password, 10);
    const result = await User.create(name, email, password_hash);

    res.status(201).json({ success: true, user: result.rows[0] });
  } catch (e) {
    res.status(500).json({ success: false, message: e.message });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password)
      return res.status(400).json({ success: false, message: "Email and password required" });

    const userRes = await User.findByEmail(email);
    if (!userRes.rows.length)
      return res.status(401).json({ success: false, message: "Invalid credentials" });

    const user = userRes.rows[0];
    const ok = await bcrypt.compare(password, user.password_hash);
    if (!ok)
      return res.status(401).json({ success: false, message: "Invalid credentials" });

    res.json({
      success: true,
      user: { id: user.id, name: user.name, email: user.email }
    });
  } catch (e) {
    res.status(500).json({ success: false, message: e.message });
  }
};
