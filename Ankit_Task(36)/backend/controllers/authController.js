const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const crypto = require("crypto");

// The assignment explicitly requests an array for user storage.
const users = [];

exports.register = async (req, res, next) => {
  try {
    const username = typeof req.body.username === "string" ? req.body.username.trim() : "";
    const password = typeof req.body.password === "string" ? req.body.password : "";

    if (!username || !password) {
      return res.status(400).json({ success: false, message: "Username and password are required." });
    }
    if (username.length < 3 || username.length > 30) {
      return res.status(400).json({ success: false, message: "Username must be 3–30 characters." });
    }
    if (password.length < 6) {
      return res.status(400).json({ success: false, message: "Password must contain at least 6 characters." });
    }
    if (users.some(u => u.username.toLowerCase() === username.toLowerCase())) {
      return res.status(409).json({ success: false, message: "Username is already registered." });
    }

    const passwordHash = await bcrypt.hash(password, 12);
    const user = { id: crypto.randomUUID(), username, passwordHash, createdAt: new Date().toISOString() };
    users.push(user);

    return res.status(201).json({
      success: true,
      message: "Registration successful. You can now log in.",
      user: { id: user.id, username: user.username }
    });
  } catch (error) {
    next(error);
  }
};

exports.login = async (req, res, next) => {
  try {
    const username = typeof req.body.username === "string" ? req.body.username.trim() : "";
    const password = typeof req.body.password === "string" ? req.body.password : "";
    if (!username || !password) {
      return res.status(400).json({ success: false, message: "Username and password are required." });
    }

    const user = users.find(u => u.username.toLowerCase() === username.toLowerCase());
    if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
      return res.status(401).json({ success: false, message: "Invalid username or password." });
    }
    if (!process.env.JWT_SECRET) {
      return res.status(500).json({ success: false, message: "JWT_SECRET is not configured." });
    }

    const token = jwt.sign(
      { sub: user.id, username: user.username },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || "1d" }
    );

    return res.status(200).json({
      success: true,
      message: "Login successful.",
      token,
      user: { id: user.id, username: user.username }
    });
  } catch (error) {
    next(error);
  }
};

exports.protected = (req, res) => res.status(200).json({
  success: true,
  message: `Welcome, ${req.user.username}. You accessed protected content.`,
  user: req.user
});
