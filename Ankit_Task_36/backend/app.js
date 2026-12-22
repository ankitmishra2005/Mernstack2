const express = require("express");
const cors = require("cors");
const authRoutes = require("./routes/authRoutes");

const app = express();
const origins = (process.env.CLIENT_URL || "http://localhost:5173").split(",").map(x => x.trim());

app.use(cors({
  origin(origin, callback) {
    if (!origin || origins.includes(origin)) return callback(null, true);
    return callback(new Error("Origin is not allowed by CORS."));
  }
}));
app.use(express.json({ limit: "10kb" }));

app.get("/api/health", (req, res) => {
  res.status(200).json({ success: true, message: "JWT Auth API is running." });
});
app.use("/api", authRoutes);

app.use((req, res) => res.status(404).json({
  success: false, message: `Route ${req.method} ${req.originalUrl} not found.`
}));
app.use((error, req, res, next) => {
  console.error(error.message);
  if (error instanceof SyntaxError && error.status === 400 && "body" in error) {
    return res.status(400).json({ success: false, message: "Invalid JSON request body." });
  }
  return res.status(500).json({ success: false, message: "An unexpected server error occurred." });
});

module.exports = app;
