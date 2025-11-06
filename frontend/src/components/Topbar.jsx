import React from "react";
import "../styles/topbar.css";

export default function Topbar({ title }) {
  return (
    <header className="topbar">
      <div className="top-left">
        <h2>{title}</h2>
      </div>
      <div className="top-right">
        <div className="user">Officer_Manikanda Prabu</div>
      </div>
    </header>
  );
}
