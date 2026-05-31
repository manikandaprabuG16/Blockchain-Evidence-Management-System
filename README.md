#  Blockchain Evidence Management System

A secure and transparent **Police Evidence Management & Case Tracking System** built with **React + Python (Flask)**, leveraging **blockchain technology** to ensure tamper-proof record-keeping for criminal cases, evidence submissions, and digital verification.

---

##  Overview

This project is designed to **digitize and secure the criminal case management process** for police departments.  
Every case, piece of evidence, and officer activity is stored in a **blockchain ledger**, ensuring **immutability**, **traceability**, and **authenticity**.

Built using a **modern stack**:
- **Frontend**: React (Vite)
- **Backend**: Python Flask
- **Database**: JSON-based storage (expandable to MongoDB or MySQL)
- **File Uploads**: Secure file handling system
- **Blockchain**: Custom lightweight proof-of-integrity mechanism

---

## ⚙️ Tech Stack

| Layer           | Technology                |         Purpose                            |
|-----------------|---------------------------|--------------------------------------------| 
| **Frontend**    | React + Vite              | UI and user interaction                    | 
| **Styling**     | Pure CSS (no Tailwind)    | Custom police dashboard design             |
| **Backend**     | Flask (Python)            | API and blockchain logic                   |
| **Database**    | JSON storage / file-based | Lightweight storage (extendable)           |
| **HTTP Client** | Axios                     | Communication between frontend and backend |

---

## ---------------------------------- Current Features -------------------------------------------------

###  Case Management
- Create, view, and list all **criminal cases**.
- Each case automatically receives a **unique blockchain ID**.
- All case creation data is timestamped and stored securely.

###  Evidence Upload
- Upload and attach **images, videos, or documents** to a case.
- Each upload is linked to its blockchain block for traceability.
- Supports multiple uploads per case.

###  Blockchain Verification
- Each record is hashed and linked to the previous block.
- **Blockchain verification** endpoint ensures no tampering.
- Can validate chain integrity on demand.

###  Secure API Layer
- RESTful Flask API using routes such as:
  - `POST /api/cases` → Create new case  
  - `GET /api/cases` → List all cases  
  - `POST /api/upload/<case_id>` → Upload evidence  
  - `GET /api/chain/verify` → Verify blockchain integrity  

###  Developer-Friendly
- Configurable via `api.jsx` for easy frontend-backend connection.
- Clean separation of frontend and backend for modular development.

---

## ------------------------  Future Features (Next Roadmap) ----------------------------------

###  Role-Based Officer Access System
When a case is created:
  - The system automatically **assigns 5 officers** (based on department availability).
  - Each officer receives an **auto-generated ID and password**.
  - Officers get **limited access** based on their rank:
  - **SI (Sub-Inspector)** → Full read/write access for assigned cases.  
  - **Inspector** → View + Approve evidence access.  
  - **Head Constable** → Upload evidence & submit reports only.  
  - **PC (Police Constable)** → Read-only access to assigned case.  
  - **DSP** → Administrative oversight and chain verification privileges.

**All officer credentials will be auto-emailed / messaged via internal communication module.**

---

###  AI-Powered Evidence Analysis
- Integrate AI models to detect fake or duplicate evidence.
- Auto-tag evidence files with metadata (faces, license plates, etc.).

###  Dashboard Analytics
- Live charts showing active cases, pending verifications, and officer activity.
- Case trend analytics by district or category.

###  Cloud Integration
- Store encrypted evidence on AWS S3 or IPFS for decentralized backups.
- Blockchain checkpoints will sync with cloud-based verification.

###  Real-Time Notifications
- Officers get instant alerts when a case is assigned or evidence is uploaded.
- WebSockets or Firebase will enable push notifications.

###  Case Chain Visualization
- Interactive chain graph showing each block with hash, timestamp, and officer ID.

---

## -------------------------------- PROJECT STARTING SETUP --------------------------------------------

## 🧩 Folder Structure
blockchain_evidence_system/
│
├── backend/
│ ├── app.py              # Flask main server
│ ├── blockchain.py       # Blockchain core logic
│ ├── storage/chain.json  # Persistent blockchain storage
│ └── uploads/            # Evidence file uploads
│
├── frontend/
│ ├── src/
│ │ ├── api.jsx             # Axios API setup
│ │ ├── components/         # React UI components
│ │ ├── pages/              # Case dashboard pages
│ │ ├── App.jsx             # Main router
│ │ └── styles/             # Individual CSS files
│ └── index.html
│
└── README.md

##  Running Locally

### 1️ Backend
```bash
>>> cd backend
>>> pip install flask flask-cors requests pymongo
>>>python app.py

Server runs on → http://127.0.0.1:5000


### 1️ frontend

```bash
>>> cd frontend
>>> npm install
>>> npm run dev