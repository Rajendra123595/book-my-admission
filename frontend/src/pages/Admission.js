import React, { useState, useEffect } from "react";

function Admission() {
  const [colleges, setColleges] = useState([]);
  const [collegeId, setCollegeId] = useState("");
  const [course, setCourse] = useState("");

  useEffect(() => {
    fetch("http://localhost:5000/api/colleges")
      .then((res) => res.json())
      .then((data) => setColleges(data));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");

    const res = await fetch("http://localhost:5000/api/admissions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}` // 👈 send JWT token
      },
      body: JSON.stringify({ collegeId, course })
    });

    const data = await res.json();
    if (res.ok) {
      alert("✅ Admission booked!");
    } else {
      alert(data.message || "❌ Failed to book");
    }
  };

  return (
    <div>
      <h2>Book Admission</h2>
      <form onSubmit={handleSubmit}>
        <select value={collegeId} onChange={(e) => setCollegeId(e.target.value)} required>
          <option value="">Select College</option>
          {colleges.map((c) => (
            <option key={c._id} value={c._id}>
              {c.name} ({c.location})
            </option>
          ))}
        </select>

        <input
          type="text"
          placeholder="Course Name"
          value={course}
          onChange={(e) => setCourse(e.target.value)}
          required
        />

        <button type="submit">Book</button>
      </form>
    </div>
  );
}

export default Admission;
