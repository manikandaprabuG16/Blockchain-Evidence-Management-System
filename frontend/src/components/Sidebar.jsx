import React from "react";
import "../styles/sidebar.css";

export default function Sidebar({ onNewCase }) {
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="badge">PD</div>
        <div className="title">Police Dashboard</div>
      </div>

      <nav className="nav">
        <button className="nav-btn active">Dashboard</button>
        <button className="nav-btn" onClick={onNewCase}>+ New Case</button>
        <a className="nav-link" href="/api/chain" target="_blank" rel="noreferrer">View Chain (raw)</a>
      </nav>

      <footer className="sidebar-foot">Officer: <b>Manikanda Prabu</b></footer>
    </aside>
  );
}
