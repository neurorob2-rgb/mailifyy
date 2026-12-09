/* eslint-env node */

const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();

const app = express();

// =================================
// MIDDLEWARE
// =================================

app.use(
  cors({
    origin: process.env.FRONTEND_URL || "http://localhost:5173",
    credentials: true,
  })
);

app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));

// =================================
// HOME ROUTE
// =================================

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Welcome to JARVIS AI Mail Assistant",
    status: "Backend is running",
  });
});

// =================================
// HEALTH CHECK
// =================================

app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    status: "Online",
    service: "JARVIS Backend",
    timestamp: new Date().toISOString(),
  });
});

// =================================
// 404 ROUTE
// =================================

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "API route not found",
  });
});

// =================================
// START SERVER
// =================================

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log("====================================");
  console.log("       JARVIS AI MAIL ASSISTANT");
  console.log("====================================");
  console.log(`Backend: http://localhost:${PORT}`);
  console.log(`Health: http://localhost:${PORT}/api/health`);
  console.log("====================================");
});