import React from "react";
import "./Stats.css";

function Stats() {
  return (
    <div className="stats">
      <div className="box">
        <h3>120</h3>
        <p>Total Students</p>
      </div>

      <div className="box">
        <h3>85</h3>
        <p>Running</p>
      </div>

      <div className="box">
        <h3>35</h3>
        <p>Completed</p>
      </div>
    </div>
  );
}

export default Stats;
