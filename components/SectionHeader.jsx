import React from "react";

export default function SectionHeader({ icon, title, subtitle, right }) {
  return (
    <div className="card" style={{ display: "flex", justifyContent: "space-between" }}>
      <div>
        <h2 style={{ margin: 0, fontSize: "26px", color: "#2b59ff" }}>{title}</h2>
        <p style={{ margin: 0, marginTop: "4px", color: "#555" }}>{subtitle}</p>
      </div>

      {right}
    </div>
  );
}
