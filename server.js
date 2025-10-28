import express from "express";
import http from "http";
import { Server } from "socket.io";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import authRoutes from "./routes/authRoutes.js";

dotenv.config();

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: "http://localhost:3000", methods: ["GET", "POST"] },
});

app.use(cors());
app.use(express.json());
app.use("/api/auth", authRoutes);

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch(err => console.error(err));

io.on("connection", (socket) => {
  console.log("🟢 User connected");

  socket.on("sendMessage", (data) => {
    io.emit("receiveMessage", data);
  });

  socket.on("sendImage", (data) => {
    io.emit("receiveImage", data);
  });
  socket.on("deleteMessage", async (messageId) => {
    try {
      await Message.findByIdAndDelete(messageId);
      io.emit("messageDeleted", messageId); // notify everyone
    } catch (error) {
      console.error("Delete message error:", error);
    }
  });

  socket.on("disconnect", () => console.log("🔴 User disconnected"));
});

server.listen(process.env.PORT, () =>
  console.log(`🚀 Server running on port ${process.env.PORT}`)
);
