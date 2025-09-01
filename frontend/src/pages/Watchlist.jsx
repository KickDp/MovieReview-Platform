import { useEffect, useState } from "react";
import API from "../api/axios";
import "./styles/Watchlist.css";

export default function Watchlist() {
  const user = JSON.parse(localStorage.getItem("user"));
  const [list, setList] = useState([]);

  const load = () => {
    API.get(`/users/${user.id}/watchlist`).then((res) => setList(res.data));
  };

  useEffect(() => {
    load();
  }, []);

  const remove = async (movieId) => {
    await API.delete(`/users/${user.id}/watchlist/${movieId}`);
    load();
  };

  return (
    <div className="watchlist-page">
      <h2>My Watchlist</h2>
      {list.map((item) => (
        <div key={item._id} className="watch-card">
          <span>{item.movieId.title}</span>
          <p>{item.movieId.synopsis}</p>
          <p><strong>Director:</strong> {item.movieId.director}</p>
          <p><strong>Cast:</strong> {item.movieId.cast?.join(", ")}</p>
          <p className="rating">⭐ {item.movieId.averageRating?.toFixed(1.0) || 0.0}</p>
          <button onClick={() => remove(item.movieId._id)}>Remove</button>
        </div>
      ))}
    </div>
  );
}
