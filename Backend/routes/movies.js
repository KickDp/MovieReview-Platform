const express = require("express");
const Movie = require("../models/Movie");
const Review = require("../models/Review");
const { authMiddleware, adminMiddleware } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const { page = 1, limit = 30, genre } = req.query;
    const filter = genre ? { genre } : {};

    const movies = await Movie.find(filter)
      .skip((page - 1) * limit)
      .limit(Number(limit));

    res.json(movies);
  } catch {
    res.status(500).json({ error: "Server error" });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const movie = await Movie.findById(req.params.id);
    const reviews = await Review.find({ movieId: req.params.id }).populate("userId", "username");
    res.json({ movie, reviews });
  } catch {
    res.status(404).json({ error: "Movie not found" });
  }
});

router.post("/", authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const movie = new Movie(req.body);
    await movie.save();
    res.status(201).json(movie);
  } catch {
    res.status(400).json({ error: "Invalid movie data" });
  }
});

module.exports = router;
