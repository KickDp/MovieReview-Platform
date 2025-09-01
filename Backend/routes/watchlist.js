const express = require("express");
const Watchlist = require("../models/Watchlist");
const { authMiddleware } = require("../middleware/authMiddleware");

const router = express.Router();


router.get("/users/:id/watchlist", authMiddleware, async (req, res) => {
  try {
    if (req.user.userId !== req.params.id && !req.user.isAdmin) {
      return res.status(403).json({ error: "Forbidden" });
    }
    const list = await Watchlist.find({ userId: req.params.id }).populate("movieId");
    res.json(list);
  } catch {
    res.status(500).json({ error: "Server error" });
  }
});

router.post("/users/:id/watchlist", authMiddleware, async (req, res) => {
  try {
    if (req.user.userId !== req.params.id) return res.status(403).json({ error: "Forbidden" });
    const item = new Watchlist({ userId: req.params.id, movieId: req.body.movieId });
    await item.save();
    res.status(201).json(item);
  } catch {
    res.status(400).json({ error: "Invalid data" });
  }
});

router.delete("/users/:id/watchlist/:movieId", authMiddleware, async (req, res) => {
  try {
    if (req.user.userId !== req.params.id) return res.status(403).json({ error: "Forbidden" });
    await Watchlist.findOneAndDelete({ userId: req.params.id, movieId: req.params.movieId });
    res.json({ message: "Removed" });
  } catch {
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;
