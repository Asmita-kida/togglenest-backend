const express = require("express");
const router = express.Router();
const mongoose = require("mongoose");
const ChatMessage = require("../models/ChatMessage");

router.get("/:roomName", async (req, res) => {
  try {
    const messages = await ChatMessage.find({ roomName: req.params.roomName })
      .populate("sender", "name")
      .sort({ createdAt: 1 });
    res.json(messages);
  } catch (err) {
    res.status(500).json({ message: "Error fetching chat history" });
  }
});

router.post("/:roomName", async (req, res) => {
  try {
    const { senderId, message } = req.body;
    const { roomName } = req.params;

    if (!mongoose.Types.ObjectId.isValid(senderId)) {
      return res.status(400).json({ message: "Invalid User ID" });
    }

    const chat = await ChatMessage.create({
      roomName: decodeURIComponent(roomName),
      sender: senderId,
      message,
    });

    res.status(201).json(chat);
  } catch (err) {
    console.error("POST CHAT ERROR:", err);
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;