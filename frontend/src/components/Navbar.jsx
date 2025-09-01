import { Link, useNavigate } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <Link to="/">KReviewMovie</Link>
      </div>

      <div className="navbar-links">
        <Link to="/">Home</Link>
        <Link to="/movies">Movies</Link>
        {user && <Link to="/watchlist">Watchlist</Link>}
        {user?.isAdmin && <Link to="/admin">Admin</Link>}
      </div>
      <div className="navbar-user">
        {user ? (
          <>
            <Link to="/profile" className="navbar-username">{user.username}</Link>
            <button onClick={handleLogout} className="logout-btn">Logout</button>
          </>
        ) : (
          <>
            <Link to="/login" className="navbar-auth">Login</Link>
            <Link to="/register" className="navbar-auth">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
