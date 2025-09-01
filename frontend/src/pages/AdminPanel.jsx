import { useState, useEffect } from "react";
import API from "../api/axios";
import "./styles/AdminPanel.css";

export default function AdminAddMovie() {
  const [form, setForm] = useState({
    title: "",
    genre: "",
    releaseYear: "",
    director: "",
    cast: "",
    synopsis: "",
    posterUrl: ""
  });

  const [movies, setMovies] = useState([]);

  const loadMovies = () => {
    API.get("/movies").then((res) => setMovies(res.data));
  };

  useEffect(() => {
    loadMovies();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      ...form,
      genre: form.genre.split(",").map((g) => g.trim()),
      cast: form.cast.split(",").map((c) => c.trim()),
    };
    await API.post("/movies", payload);
    alert("Movie added successfully!");
    setForm({
      title: "",
      genre: "",
      releaseYear: "",
      director: "",
      cast: "",
      synopsis: "",
      posterUrl: ""
    });
    loadMovies();
  };

  return (
    <div className="admin-page">
      <div className="admin-top">
        <form className="admin-form" onSubmit={handleSubmit}>
          <h2>Add New Movie</h2>
          {Object.keys(form).map((field) => (
            <input
              key={field}
              type="text"
              placeholder={field}
              value={form[field]}
              onChange={(e) => setForm({ ...form, [field]: e.target.value })}
            />
          ))}
          <button type="submit">Add Movie</button>
        </form>

        <div className="admin-image">
          <img
            src="https://assets.thehansindia.com/h-upload/2025/08/01/1572472-epiq.webp"
            alt="Admin Banner"
          />
        </div>
      </div>

      <div className="movie-list-admin">
        <h3>All Movies</h3>
        {movies.map((m) => (
          <div key={m._id} className="movie-card">
            <h4>{m.title} ({m.releaseYear})</h4>
            <p><strong>Director:</strong> {m.director}</p>
            <p><strong>Genre:</strong> {m.genre.join(", ")}</p>
            <p><strong>⭐ Rating:</strong> {m.averageRating?.toFixed(1) || 0}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
