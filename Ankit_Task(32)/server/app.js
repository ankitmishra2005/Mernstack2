const express = require("express");

const app = express();

// Built-in middleware for JSON request bodies.
app.use(express.json());

// Simple health endpoint to verify that Express starts correctly.
// Task 32 asks for API planning only; To-Do CRUD routes are documented,
// not implemented in this scaffold.
app.get("/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Task 32 Express server is running."
  });
});

// JSON 404 response for unknown API paths.
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route ${req.method} ${req.originalUrl} not found.`
  });
});

// Central error handler.
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({
    success: false,
    message: "Internal server error."
  });
});

module.exports = app;
