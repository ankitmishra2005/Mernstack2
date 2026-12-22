require("dotenv").config();
const app = require("./app");
const PORT = Number(process.env.PORT) || 5000;

app.listen(PORT, () => {
  console.log(`JWT Authentication API running at http://localhost:${PORT}`);
  console.log(`Health check: http://localhost:${PORT}/api/health`);
});
