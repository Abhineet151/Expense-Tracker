// middleware/auth.js
module.exports = function (req, res, next) {
  // 🔹 Temporary: Assume user with id=1 is logged in
  req.userId = 1;
  next();
};
