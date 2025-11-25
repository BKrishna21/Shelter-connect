

import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import cookieParser from "cookie-parser";

import connectDB from "./db.js";
import authRoutes from "./routes/authroutes.js";
import shelterRoutes from "./routes/shelterroutes.js";
import seekerRoutes from "./routes/seekerroutes.js";
import organisationRoutes from "./routes/organizationroutes.js";

dotenv.config({
  path: './.env',
  override: true,
});

const app = express();

// Middleware
app.use(cors({
  origin: process.env.CLIENT_ORIGIN || "http://localhost:5173",
  credentials: true,
}));
app.use(express.json());
app.use(cookieParser());

// Connect MongoDB
connectDB();


app.get("/", (req, res) => {
  res.send("Shelter Connect Backend is running...");
});

// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/shelters", shelterRoutes);
app.use("/api/seeker", seekerRoutes);
app.use("/api/organisations", organisationRoutes); 


app.use((err, req, res, next) => {
  console.error("Unhandled error:", err);
  res.status(500).json({ message: "Server error" });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
