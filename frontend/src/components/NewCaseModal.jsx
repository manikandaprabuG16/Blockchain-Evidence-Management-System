import React, { useState } from "react";
import API from "../api";
import "../styles/modal.css";

export default function NewCaseModal({ onClose, refresh }) {
  const [form, setForm] = useState({ name:"", officers:"", description:"" });

  const submit = async () => {
    if(!form.name) return alert("Enter case name");
    await API.post("/cases", form);
    refresh();
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal-box">
        <h3>Create New Case</h3>
        <input placeholder="Case name" onChange={e=>setForm({...form,name:e.target.value})} />
        <input placeholder="Number of officers" onChange={e=>setForm({...form,officers:e.target.value})} />
        <textarea placeholder="Description" onChange={e=>setForm({...form,description:e.target.value})} />
        <div className="modal-actions">
          <button className="btn" onClick={submit}>Create</button>
          <button className="btn ghost" onClick={onClose}>Cancel</button>
        </div>
      </div>
    </div>
  );
}
