import express from "express";
import Memory from "../models/Memory.js";
import authMiddleware from "../utils/authMiddleware.js";

const router = express.Router();

// add memory (protected)
router.post("/add", authMiddleware, async (req, res) => {
  try {
    const { text, sentiment, emotionScore } = req.body;
    if (!text) return res.status(400).json({ msg: "Text required" });

    const mem = await Memory.create({
      userId: req.userId,
      text,
      sentiment: sentiment || "neutral",
      emotionScore: emotionScore || 0
    });

    res.json({ msg: "Memory saved", mem });
  } catch (err) {
    res.status(500).json({ msg: "Error", error: err.message });
  }
});

// get memories for user (protected)
router.get("/all", authMiddleware, async (req, res) => {
  try {
    const mems = await Memory.find({ userId: req.userId }).sort({ createdAt: -1 }).limit(200);
    res.json({ mems });
  } catch (err) {
    res.status(500).json({ msg: "Error", error: err.message });
  }
});

// delete memory (protected)
router.delete("/:id", authMiddleware, async (req, res) => {
  try {
    const { id } = req.params;
    const mem = await Memory.findOneAndDelete({ _id: id, userId: req.userId });
    if (!mem) return res.status(404).json({ msg: "Not found" });
    res.json({ msg: "Deleted", mem });
  } catch (err) {
    res.status(500).json({ msg: "Error", error: err.message });
  }
});

export default router;
