import React from "react";
import "./StudentCard.css";

function StudentCard({ name, course, progress, status }) {
  return (
    <div className="card">
      <h2>{name}</h2>
      <p><strong>Course:</strong> {course}</p>
      <p><strong>Progress:</strong> {progress}</p>
      <p><strong>Status:</strong> {status}</p>

      <button>View Details</button>
    </div>
  );
}

export default StudentCard;
