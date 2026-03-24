import express from "express";
import Message from "../models/Message.js";
import protect from "../middleware/protect.js";
import { getReceiverSocketId } from "../socket/socket.js";
import { io } from "../server.js";

const router = express.Router();

// ─────────────────────────────────────────
// GET /api/messages/:userId
// Get conversation history between two users
// ─────────────────────────────────────────
router.get("/:userId", protect, async (req, res) => {
  try {
    const myId = req.user._id;
    const otherUserId = req.params.userId;

    const messages = await Message.find({
      $or: [
        { senderId: myId, receiverId: otherUserId },
        { senderId: otherUserId, receiverId: myId },
      ],
    }).sort({ createdAt: 1 }); // oldest first

    res.json(messages);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ─────────────────────────────────────────
// POST /api/messages/send/:receiverId
// Send a new message
// ─────────────────────────────────────────
router.post("/send/:receiverId", protect, async (req, res) => {
  try {
    const { message } = req.body;
    const senderId = req.user._id;
    const { receiverId } = req.params;

    if (!message || message.trim() === "") {
      return res.status(400).json({ message: "Message cannot be empty" });
    }

    // Save to DB
    const newMessage = await Message.create({ senderId, receiverId, message });

    // Emit real-time to receiver if online
    const receiverSocketId = getReceiverSocketId(receiverId);
    if (receiverSocketId) {
      io.to(receiverSocketId).emit("newMessage", newMessage);
    }

    res.status(201).json(newMessage);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
