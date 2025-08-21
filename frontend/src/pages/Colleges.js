import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Colleges.css";

function Colleges() {
  const [colleges, setColleges] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetch("http://localhost:5000/api/colleges")
      .then((res) => res.json())
      .then((data) => setColleges(data))
      .catch((err) => console.error("Error fetching colleges:", err));
  }, []);

  const handleBook = (college) => {
    // Save selected college in localStorage so AdmissionForm can use it
    localStorage.setItem("selectedCollege", JSON.stringify(college));
    navigate("/admission");
  };

  return (
    <div className="colleges-page">
      <h2>🏫 Available Colleges</h2>
      <div className="college-grid">
        {colleges.map((c) => (
          <div key={c._id} className="college-card">
            <h3>{c.name}</h3>
            <p><strong>📍 Location:</strong> {c.location}</p>
            <p><strong>📅 Established:</strong> {c.established}</p>
            <p><strong>⭐ Rating:</strong> {c.rating}</p>
            <button className="book-btn" onClick={() => handleBook(c)}>
              🎟 Book Now
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Colleges;
