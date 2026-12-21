const mongoose = require("mongoose");
const app = require("./app");
const { port, mongoUri } = require("./config");

async function startServer() {
  if (!mongoUri) {
    console.error("MONGODB_URI is missing. Create server/.env using server/.env.example.");
    process.exit(1);
  }

  try {
    await mongoose.connect(mongoUri);
    console.log("MongoDB connected successfully.");

    app.listen(port, () => {
      console.log(`API server running at http://localhost:${port}`);
      console.log(`Health check: http://localhost:${port}/api/health`);
    });
  } catch (error) {
    console.error("Unable to connect to MongoDB:", error.message);
    process.exit(1);
  }
}

startServer();
