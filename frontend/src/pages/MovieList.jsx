import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../api/axios";
import "./styles/MovieList.css";

export default function MovieList() {
  const [movies, setMovies] = useState([]);
  const [search, setSearch] = useState("");
  const [genre, setGenre] = useState("");
  const [year, setYear] = useState("");
  const [rating, setRating] = useState("");

  useEffect(() => {
    API.get("/movies").then((res) => setMovies(res.data));
  }, []);

  const filteredMovies = movies.filter((m) => {
    const matchesSearch = m.title.toLowerCase().includes(search.toLowerCase());
    const matchesGenre = genre ? m.genre.includes(genre) : true;
    const matchesYear = year ? m.releaseYear === Number(year) : true;
    const matchesRating = rating ? m.averageRating >= Number(rating) : true;
    return matchesSearch && matchesGenre && matchesYear && matchesRating;
  });

  return (
    <div className="movie-list">
      <h2>Browse Movies</h2>

      <div className="filters">
        <input
          type="text"
          placeholder="Search by title..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select value={genre} onChange={(e) => setGenre(e.target.value)}>
          <option value="">All Genres</option>
          <option value="Action">Action</option>
          <option value="Drama">Drama</option>
          <option value="Comedy">Comedy</option>
          <option value="Sci-Fi">Sci-Fi</option>
        </select>
        <input
          type="number"
          placeholder="Year"
          value={year}
          onChange={(e) => setYear(e.target.value)}
        />
        <select value={rating} onChange={(e) => setRating(e.target.value)}>
          <option value="">Min Rating</option>
          <option value="1">⭐ 1+</option>
          <option value="2">⭐ 2+</option>
          <option value="3">⭐ 3+</option>
          <option value="4">⭐ 4+</option>
        </select>
      </div>

      <div className="grid">
        {filteredMovies.map((m) => (
          <Link key={m._id} to={`/movies/${m._id}`} className="movie-card">
            <img src={m.posterUrl} alt={m.title} />

            <div className="movie-meta">
              <div className="info-line">
                <h3>{m.title}</h3>
                <span className="rating">⭐ {m.averageRating}</span>
              </div>
              <p>{m.releaseYear}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
