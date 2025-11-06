import React, { useState } from "react";
import API from "../api";
import "../styles/upload.css";

export default function UploadEvidence({ caseId, refresh }) {
  const [file, setFile] = useState(null);

  const handleUpload = async () => {
    if (!file) return alert("Choose a file");
    const formData = new FormData();
    formData.append("file", file);
    await API.post(`/upload/${caseId}`, formData);
    refresh();
    setFile(null);
  };

  return (
    <div className="upload-box">
      <input type="file" onChange={(e) => setFile(e.target.files[0])} />
      <button onClick={handleUpload}>Upload Evidence</button>
    </div>
  );
}
