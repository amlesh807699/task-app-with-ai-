import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "../css/navbar.css"; // ✅ Import external CSS

const Navbar = () => {
  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userId");
    localStorage.removeItem("role");
    alert("Logged out successfully!");
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <div className="logo">Task Manager</div>

      <div className="nav-links">
        {token ? (
          <>
            <Link className="nav-link" to="/">
              Home
            </Link>
            <Link className="nav-link" to="/ai-chat">
              AI Help
            </Link>
            <Link className="nav-link" to="/add-task">
              Add Task
            </Link>
           
            <button className="logout-btn" onClick={handleLogout}>
              Logout
            </button>
          </>
        ) : (
          <>
            <Link className="nav-link" to="/login">
              Login
            </Link>
            <Link className="nav-link" to="/register">
              Register
            </Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
