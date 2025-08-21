import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token"); // clear saved token
    alert("✅ Logged out successfully");
    navigate("/login"); // redirect to login
  };

  return (
    <nav className="navbar">
      <h2 className="logo">🎓 Book My Admission</h2>
      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/register">Register</Link>
        <Link to="/login">Login</Link>
        <Link to="/admission">Book Admission</Link>
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/colleges">Colleges</Link>

        <button className="logout-btn" onClick={handleLogout}>Logout</button>
      </div>
    </nav>
  );
}

export default Navbar;
