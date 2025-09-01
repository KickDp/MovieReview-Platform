import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../api/axios";
import "./styles/Home.css";

export default function Home() {
  const [featured, setFeatured] = useState([]);
  const [trending, setTrending] = useState([]);

  useEffect(() => {
    const load = async () => {
      const res = await API.get("/movies");
      const movies = res.data;

      setFeatured([...movies].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 5));
      setTrending([...movies].sort((a, b) => b.averageRating - a.averageRating).slice(0, 10));
    };
    load();
  }, []);

  const MovieCard = ({ movie }) => (
    <Link to={`/movies/${movie._id}`} className="movie-card">
      <img className="pic" src={movie.posterUrl} alt={movie.title} />
      <h3>{movie.title}</h3>
      <p>⭐ {movie.averageRating?.toFixed(1) || 0}</p>
    </Link>
  );

  return (
    <div className="home">
      <section>
        <h2>🌟 Featured</h2>
        <div className="movie-row">
          {featured.map((m) => <MovieCard className="pic" key={m._id} movie={m} />)}
        </div>
      </section>

      <section>
        <h2>🔥 Trending</h2>
        <div className="movie-row">
          {trending.map((m) => <MovieCard className="pic" key={m._id} movie={m} />)}
        </div>
      </section>
    </div>
  );
}
