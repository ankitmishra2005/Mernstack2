const express = require("express");
const router = express.Router();
const controller = require("../controllers/authController");
const requireAuth = require("../middleware/authMiddleware");

router.post("/register", controller.register);
router.post("/login", controller.login);
router.get("/protected", requireAuth, controller.protected);

module.exports = router;
