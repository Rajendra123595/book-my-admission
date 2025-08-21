import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./AdmissionForm.css";

function AdmissionForm() {
  const [college, setCollege] = useState(null);
  const [course, setCourse] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const savedCollege = localStorage.getItem("selectedCollege");
    if (savedCollege) {
      setCollege(JSON.parse(savedCollege));
    }
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");

    fetch("http://localhost:5000/api/admissions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        collegeId: college?._id,
        course,
      }),
    })
      .then((res) => res.json())
      .then((data) => {
        alert("✅ Admission booked successfully!");
        localStorage.removeItem("selectedCollege"); 
        navigate("/dashboard"); // 👈 redirect after booking
      })
      .catch((err) => console.error("Error:", err));
  };

  return (
    <div className="admission-form">
      <h2>🎓 Book Admission</h2>
      <form onSubmit={handleSubmit}>
        {college && (
          <p>
            <strong>College:</strong> {college.name} ({college.location})
          </p>
        )}
        <label>Course:</label>
        <input
          type="text"
          value={course}
          onChange={(e) => setCourse(e.target.value)}
          required
        />
        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default AdmissionForm;
