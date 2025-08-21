import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Dashboard.css";

function Dashboard() {
  const [admissions, setAdmissions] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      // 🔐 If no token, redirect to login
      navigate("/login");
      return;
    }

    fetch("http://localhost:5000/api/admissions", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setAdmissions(data);
        } else {
          setAdmissions([]);
        }
      })
      .catch((err) => console.error("Error fetching admissions:", err));
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    alert("✅ Logged out successfully");
    navigate("/login");
  };

  const handleRefresh = () => {
    window.location.reload();
  };

  return (
    <div className="dashboard">
      <h2>📋 My Admissions</h2>

      <div className="dashboard-actions">
        <button onClick={handleRefresh}>🔄 Refresh</button>
        <button onClick={handleLogout} className="logout-btn">🚪 Logout</button>
      </div>

      {admissions.length === 0 ? (
        <p>No admissions booked yet.</p>
      ) : (
        <div className="admission-grid">
          {admissions.map((a) => (
            <div key={a._id} className="admission-card">
              <h3>{a.collegeId?.name}</h3>
              <p><strong>📍 Location:</strong> {a.collegeId?.location}</p>
              <p><strong>🏫 Established:</strong> {a.collegeId?.established}</p>
              <p><strong>⭐ Rating:</strong> {a.collegeId?.rating}</p>
              <p><strong>📚 Course:</strong> {a.course}</p>
              <p><strong>📅 Date:</strong> {new Date(a.date).toLocaleDateString()}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Dashboard;
