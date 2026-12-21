const mongoose = require("mongoose");

async function connectDB(uri) {
  if (!uri) {
    throw new Error("MONGODB_URI is missing. Create backend/.env from .env.example.");
  }

  await mongoose.connect(uri);
  console.log("MongoDB connected successfully.");
}

module.exports = connectDB;
