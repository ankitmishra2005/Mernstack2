require("dotenv").config();

const app = require("./app");
const mongoose = require("mongoose");

let isConnected = false;

async function connectDB() {
    if (isConnected) return;

    await mongoose.connect(process.env.MONGODB_URI);
    isConnected = true;

    console.log("MongoDB connected");
}

module.exports = async (req, res) => {
    try {
        await connectDB();
        return app(req, res);
    } catch (error) {
        console.error("Backend error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Database connection failed"
        });
    }
};