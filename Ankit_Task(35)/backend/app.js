const express = require("express");
const cors = require("cors");
const workoutRoutes = require("./routes/workoutRoutes");
const { notFound, errorHandler } = require("./middleware/errorHandler");

const app = express();

const allowedOrigin = process.env.CLIENT_URL || "http://localhost:5173";
app.use(cors({ origin: allowedOrigin }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Workout Buddy API is running."
  });
});

app.use("/api/workouts", workoutRoutes);

app.use(notFound);
app.use(errorHandler);

module.exports = app;
