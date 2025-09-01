import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../api/axios";
import "./styles/MovieDetail.css";

export default function MovieDetail() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [form, setForm] = useState({ rating: "", reviewText: "" });
  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    const load = async () => {
      const res = await API.get(`/movies/${id}`);
      setMovie(res.data.movie);
      setReviews(res.data.reviews);
    };
    load();
  }, [id]);

  const addToWatchlist = async (movieId) => {
    if (!user) {
      alert("Please login to add movies to your watchlist!");
      return;
    }
    try {
      await API.post(`/users/${user.id}/watchlist`, { movieId });
      alert("Movie added to watchlist!");
    } catch (err) {
      console.error(err);
      alert("Failed to add to watchlist");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await API.post(`/reviews/${id}/reviews`, form);
    const res = await API.get(`/movies/${id}`);
    setMovie(res.data.movie);
    setReviews(res.data.reviews);
    setForm({ rating: "", reviewText: "" });
  };

  if (!movie) return <p>Loading...</p>;

  return (
    <div className="movie-detail">
      <div className="movie-header">
        <img src={movie.posterUrl} alt={movie.title} />
        <div className="movie-info">
          <h2>{movie.title}</h2>
          <p>{movie.synopsis}</p>
          <p><strong>Director:</strong> {movie.director}</p>
          <p><strong>Cast:</strong> {movie.cast?.join(", ")}</p>
          <p className="rating">⭐ {movie.averageRating?.toFixed(1) || 0}</p>

          {user && (
            <button onClick={() => addToWatchlist(movie._id)}>
              ➕ Add to Watchlist
            </button>
          )}
        </div>
      </div>

      <div className="reviews">
        <h3>Reviews</h3>
        {reviews.length === 0 && <p>No reviews yet.</p>}
        {reviews.map((r) => (
          <div key={r._id} className="review">
            <p><strong>{r.userId?.username}:</strong> {r.reviewText}</p>
            <p className="rating">⭐ {r.rating}</p>
          </div>
        ))}

        {user && (
          <form onSubmit={handleSubmit} className="review-form">
            <input
              type="number"
              min="1"
              max="5"
              step="0.1"
              placeholder="Rating (1-5)"
              value={form.rating}
              onChange={(e) => setForm({ ...form, rating: e.target.value })}
              required
            />
            <input
              type="text"
              placeholder="Your review"
              value={form.reviewText}
              onChange={(e) => setForm({ ...form, reviewText: e.target.value })}
              required
            />
            <button type="submit">Submit</button>
          </form>
        )}
      </div>
    </div>
  );
}
