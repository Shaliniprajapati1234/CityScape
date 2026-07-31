import express from "express";
import cors from "cors";
import connectDB from "./src/config/db.js";
import cityRoutes from "./src/routes/cityRoutes.js";
import dotenv from "dotenv";

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use("/api/cities", cityRoutes);

// Test Route
app.get("/api/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "CityScape Backend is Running 🚀",
    });
});

const PORT = process.env.PORT || 5000;

connectDB();

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});