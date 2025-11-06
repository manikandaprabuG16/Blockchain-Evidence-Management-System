# backend/app.py
from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS
import os, json, time
from blockchain import Blockchain

app = Flask(__name__)
CORS(app)

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
UPLOAD_DIR = os.path.join(BASE_DIR, "uploads")
STORAGE_DIR = os.path.join(BASE_DIR, "storage")
CASES_FILE = os.path.join(STORAGE_DIR, "cases.json")

os.makedirs(UPLOAD_DIR, exist_ok=True)
os.makedirs(STORAGE_DIR, exist_ok=True)

# Initialize blockchain
blockchain = Blockchain(storage_file=os.path.join(STORAGE_DIR, "chain.json"))

# Helpers
def load_cases():
    if not os.path.exists(CASES_FILE):
        with open(CASES_FILE, "w") as f:
            json.dump([], f)
    with open(CASES_FILE, "r") as f:
        try:
            return json.load(f)
        except json.JSONDecodeError:
            return []

def save_cases(cases):
    with open(CASES_FILE, "w") as f:
        json.dump(cases, f, indent=2)

# -------------------------------------------------------
# ROUTES
# -------------------------------------------------------

@app.route("/api/cases", methods=["GET"])
def get_cases():
    """Get all cases"""
    return jsonify(load_cases())

@app.route("/api/cases", methods=["POST"])
def create_case():
    """Create a new case"""
    data = request.json
    name = data.get("name")
    officers = data.get("officers")
    description = data.get("description", "")

    cases = load_cases()
    new_case = {
        "id": len(cases) + 1,
        "name": name,
        "officers": officers,
        "description": description,
        "created_at": time.strftime("%Y-%m-%d %H:%M:%S"),
        "evidences": []
    }

    cases.append(new_case)
    save_cases(cases)

    # Make upload folder
    os.makedirs(os.path.join(UPLOAD_DIR, str(new_case["id"])), exist_ok=True)

    return jsonify(new_case), 201

@app.route("/api/upload/<int:case_id>", methods=["POST"])
def upload_evidence(case_id):
    """Upload evidence files"""
    if "file" not in request.files and "files" not in request.files:
        return jsonify({"error": "No file uploaded"}), 400

    cases = load_cases()
    case = next((c for c in cases if c["id"] == case_id), None)
    if not case:
        return jsonify({"error": "Case not found"}), 404

    files = request.files.getlist("files") or [request.files.get("file")]
    saved = []
    folder = os.path.join(UPLOAD_DIR, str(case_id))
    os.makedirs(folder, exist_ok=True)

    for f in files:
        filename = f.filename.replace(" ", "_")
        path = os.path.join(folder, filename)
        f.save(path)

        # Record in blockchain
        block = blockchain.add_block({
            "case_id": case_id,
            "file": filename,
            "uploaded_by": "Officer",
            "timestamp": time.strftime("%Y-%m-%d %H:%M:%S")
        })

        evidence = {
            "file": filename,
            "hash": block.hash,
            "timestamp": block.timestamp
        }
        case["evidences"].append(evidence)
        saved.append(evidence)

    save_cases(cases)
    return jsonify({"message": "Files uploaded", "saved": saved})

@app.route("/api/chain", methods=["GET"])
def get_chain():
    """Return full blockchain"""
    with open(blockchain.storage_file, "r") as f:
        return jsonify(json.load(f))

@app.route("/api/chain/verify", methods=["GET"])
def verify_chain():
    """Verify blockchain"""
    return jsonify(blockchain.verify())

@app.route("/api/download/<int:case_id>/<path:filename>", methods=["GET"])
def download_evidence(case_id, filename):
    """Download evidence"""
    folder = os.path.join(UPLOAD_DIR, str(case_id))
    return send_from_directory(folder, filename, as_attachment=True)

if __name__ == "__main__":
    app.run(debug=True, port=5000)
