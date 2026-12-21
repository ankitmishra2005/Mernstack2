const User = require("../models/User");

exports.createUser = async (req, res, next) => {
  try {
    const { name, email } = req.body;
    if (typeof name !== "string" || !name.trim() ||
        typeof email !== "string" || !email.trim()) {
      return res.status(400).json({
        success: false,
        message: "Both name and email are required."
      });
    }

    const user = await User.create({ name: name.trim(), email: email.trim() });
    return res.status(201).json({
      success: true,
      message: "User created successfully.",
      data: user
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "A user with this email already exists."
      });
    }
    next(error);
  }
};
