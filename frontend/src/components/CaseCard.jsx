import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/card.css";

export default function CaseCard({ data }) {
  const nav = useNavigate();
  return (
    <div className="case-card" onClick={() => nav(`/case/${data.id}`)}>
      <div className="case-header">
        <h3>{data.name}</h3>
        <span className="pill">{data.evidences?.length || 0} evidence</span>
      </div>
      <p className="muted">{data.description}</p>
      <div className="meta">Officers: {data.officers} • {data.created_at}</div>
    </div>
  );
}
