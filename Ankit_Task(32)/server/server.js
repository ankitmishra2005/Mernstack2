const app = require("./app");

const PORT = Number(process.env.PORT) || 3000;

const server = app.listen(PORT, () => {
  console.log(`Express server running at http://localhost:${PORT}`);
  console.log(`Health check: http://localhost:${PORT}/health`);
});

server.on("error", (error) => {
  console.error("Failed to start server:", error.message);
  process.exitCode = 1;
});
