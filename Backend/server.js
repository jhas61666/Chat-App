import path from "path";
import express from "express";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";

import authRoutes from "./routes/auth.routes.js";
import messageRoutes from "./routes/message.routes.js";
import userRoutes from "./routes/user.routes.js";
import connectToMongoDB from "./db/connectToMongoDB.js";
import { app, server } from "./socket/socket.js"; // App and HTTP server (with WebSocket support)

// Fix __dirname for ES Modules
import { fileURLToPath } from "url";
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load environment variables
dotenv.config();

const PORT = process.env.PORT || 5000;

// Middleware
app.use(express.json());
app.use(cookieParser());

// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/messages", messageRoutes);
app.use("/api/users", userRoutes);

// Serve static frontend files
app.use(express.static(path.join(__dirname,"..", "Frontend", "dist")));

// Fallback route to handle SPA routing
app.get("/*splat", (req, res) => {
  res.sendFile(path.join(__dirname,"..", "Frontend", "dist", "index.html"));
});

// Start server
server.listen(PORT, () => {
  connectToMongoDB();
  console.log(`🚀 Server is running on port ${PORT}`);
});
