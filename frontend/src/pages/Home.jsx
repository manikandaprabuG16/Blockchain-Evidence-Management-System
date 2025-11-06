import React, { useState, useEffect } from "react";
import API from "../api";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import CaseCard from "../components/CaseCard";
import NewCaseModal from "../components/NewCaseModal";
import "../styles/home.css";

export default function Home(){
  const [cases, setCases] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [chainStatus, setChainStatus] = useState({valid:true, issues:[]});

  const fetchCases = async () => {
    const res = await API.get("/cases");
    setCases(res.data);
  };

  const fetchChainStatus = async () => {
    const res = await API.get("/chain/verify");
    setChainStatus(res.data);
  };

  useEffect(()=>{ fetchCases(); fetchChainStatus(); }, []);

  return (
    <div className="app-shell">
      <Sidebar onNewCase={()=>setShowModal(true)} />
      <div className="main-area">
        <Topbar title="Digital Evidence — Chain-of-Custody" />
        <main className="content">
          <section className="cards-row">
            <div className="card big">
              <h4>Total Cases</h4>
              <div className="stat">{cases.length}</div>
            </div>
            <div className="card big">
              <h4>Total Evidence</h4>
              <div className="stat">{cases.reduce((s,c)=>s+(c.evidences?.length||0),0)}</div>
            </div>
            <div className={`card big ${chainStatus.valid? 'ok':'bad'}`}>
              <h4>Chain Integrity</h4>
              <div className="stat">{chainStatus.valid? 'Healthy':'Issues'}</div>
            </div>
          </section>

          <section className="cases-grid">
            {cases.map(c => <CaseCard key={c.id} data={c} />)}
          </section>
        </main>
      </div>

      {showModal && <NewCaseModal onClose={()=>setShowModal(false)} refresh={fetchCases} />}
    </div>
  );
}
