const express = require("express");
const User = require("../models/User");
const Review = require("../models/Review");
const { authMiddleware } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/:id", authMiddleware, async (req, res) => {
  try {
    if (req.user.userId !== req.params.id && !req.user.isAdmin) {
      return res.status(403).json({ error: "Forbidden" });
    }
    const user = await User.findById(req.params.id).select("-password");
    const reviews = await Review.find({ userId: req.params.id }).populate("movieId", "title");
    res.json({ user, reviews });
  } catch {
    res.status(404).json({ error: "User not found" });
  }
});

router.put("/:id", authMiddleware, async (req, res) => {
  try {
    if (req.user.userId !== req.params.id && !req.user.isAdmin) {
      return res.status(403).json({ error: "Forbidden" });
    }
    const updated = await User.findByIdAndUpdate(req.params.id, req.body, { new: true }).select("-password");
    res.json(updated);
  } catch {
    res.status(400).json({ error: "Update failed" });
  }
});

module.exports = router;
