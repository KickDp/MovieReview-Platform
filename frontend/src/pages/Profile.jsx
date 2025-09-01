import { useEffect, useState } from "react";
import API from "../api/axios";
import "./styles/Profile.css";

export default function Profile() {
  const user = JSON.parse(localStorage.getItem("user"));
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    API.get(`/users/${user.id}`).then((res) => setProfile(res.data));
  }, [user.id]);

  if (!profile) return <p>Loading...</p>;

  return (
    <div className="profile-page">
      <div className="profile-card">
        <h2>{profile.user.username}</h2>
        <p>Email: {profile.user.email}</p>
        <h3>My Reviews</h3>
        {profile.reviews.map((r) => (
          <div key={r._id} className="review-card">
            <p><strong>{r.movieId.title}</strong>: {r.reviewText} ⭐ {r.rating}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
