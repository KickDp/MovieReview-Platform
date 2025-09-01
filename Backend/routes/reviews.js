const express = require("express");
const Review = require("../models/Review");
const Movie = require("../models/Movie");
const { authMiddleware } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/:id/reviews", async (req, res) => {
  try {
    const reviews = await Review.find({ movieId: req.params.id }).populate("userId", "username");
    res.json(reviews);
  } catch {
    res.status(500).json({ error: "Server error" });
  }
});

router.post("/:id/reviews", authMiddleware, async (req, res) => {
  try {
    const { rating, reviewText } = req.body;

    const review = new Review({
      userId: req.user.userId,
      movieId: req.params.id,
      rating: Number(rating),
      reviewText,
    });

    await review.save();

    const all = await Review.find({ movieId: req.params.id });
    const avg = all.length === 0 ? 0 : all.reduce((acc, r) => acc + (r.rating || 0), 0) / all.length;

    await Movie.findByIdAndUpdate(req.params.id, { averageRating: avg });

    res.status(201).json(review);
  } catch {
    res.status(400).json({ error: "Invalid review data" });
  }
});

module.exports = router;
