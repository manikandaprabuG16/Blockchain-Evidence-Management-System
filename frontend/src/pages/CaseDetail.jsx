import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import API from "../api";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import "../styles/case.css";

export default function CaseDetail(){
  const { id } = useParams();
  const [caseData, setCaseData] = useState(null);
  const [files, setFiles] = useState([]);

  const fetchCase = async () => {
    const res = await API.get("/cases");
    const found = res.data.find(c => c.id === parseInt(id));
    setCaseData(found);
  };

  useEffect(()=>{ fetchCase(); }, []);

  const upload = async () => {
    if(!files.length) return alert("Select files");
    const fd = new FormData();
    for(let i=0;i<files.length;i++) fd.append("files", files[i]);
    await API.post(`/upload/${id}`, fd);
    alert("Uploaded");
    setFiles([]);
    fetchCase();
  };

  if(!caseData) return <div>Loading...</div>;

  return (
    <div className="app-shell">
      <Sidebar onNewCase={()=>{}} />
      <div className="main-area">
        <Topbar title={`Case: ${caseData.name}`} />
        <main className="content">
          <Link to="/" className="back-link">← Back</Link>
          <div className="case-head">
            <h2>{caseData.name}</h2>
            <p className="muted">{caseData.description}</p>
          </div>

          <div className="upload-panel">
            <input type="file" multiple onChange={e=>setFiles(Array.from(e.target.files))} />
            <button onClick={upload} className="btn primary">Upload Evidence</button>
          </div>

          <h3>Evidence Timeline</h3>
          <div className="evidence-timeline">
            {caseData.evidences.map((ev,i)=>(
              <div className="evidence-item" key={i}>
                <div className="ev-left">
                  <div className="ev-file">{ev.file}</div>
                  <div className="ev-ts">{ev.timestamp}</div>
                </div>
                <div className="ev-right">
                  <div className="ev-hash">{ev.hash}</div>
                  <a href={`/api/download/${caseData.id}/${ev.file}`} target="_blank" rel="noreferrer" className="download">Download</a>
                </div>
              </div>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}
