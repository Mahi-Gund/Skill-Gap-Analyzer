import sys
import os

# --- Permanent path fix ---
# Ensure backend/ directory is always on sys.path so that
# 'database', 'services.parser', and 'services.analyzer' are
# importable regardless of which directory uvicorn is launched from.
_BACKEND_DIR = os.path.dirname(os.path.abspath(__file__))
if _BACKEND_DIR not in sys.path:
    sys.path.insert(0, _BACKEND_DIR)

import json
from fastapi import FastAPI, Depends, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from database import init_db, get_db
from pydantic import BaseModel
from typing import List, Optional
import sqlite3
from services.parser import extract_text_from_pdf, extract_skills, extract_name
from services.analyzer import calculate_gap, generate_recommendations

# Initialize db
init_db()

app = FastAPI(title="Skill Gap Analyzer API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class ProfileCreate(BaseModel):
    name: str = "User"
    current_role: Optional[str] = None
    target_role: Optional[str] = None
    skills: List[str] = []

class TargetRoleCreate(BaseModel):
    role_name: str
    required_skills: List[str]

@app.get("/")
def read_root():
    return {"message": "Welcome to the Skill Gap Analyzer API"}

@app.post("/profiles/")
def create_profile(profile: ProfileCreate, db: sqlite3.Connection = Depends(get_db)):
    cursor = db.cursor()
    cursor.execute(
        "INSERT INTO user_profiles (name, current_role, target_role, skills) VALUES (?, ?, ?, ?)",
        (profile.name, profile.current_role, profile.target_role, json.dumps(profile.skills))
    )
    db.commit()
    return {"id": cursor.lastrowid, **profile.dict()}

@app.get("/profiles/{profile_id}")
def get_profile(profile_id: int, db: sqlite3.Connection = Depends(get_db)):
    cursor = db.cursor()
    cursor.execute("SELECT * FROM user_profiles WHERE id = ?", (profile_id,))
    row = cursor.fetchone()
    if not row:
        raise HTTPException(status_code=404, detail="Profile not found")
    
    result = dict(row)
    result['skills'] = json.loads(result['skills']) if result['skills'] else []
    return result

@app.post("/roles/")
def create_role(role: TargetRoleCreate, db: sqlite3.Connection = Depends(get_db)):
    cursor = db.cursor()
    try:
        cursor.execute(
            "INSERT INTO target_roles (role_name, required_skills) VALUES (?, ?)",
            (role.role_name, json.dumps(role.required_skills))
        )
        db.commit()
        return {"id": cursor.lastrowid, **role.dict()}
    except sqlite3.IntegrityError:
        raise HTTPException(status_code=400, detail="Role already exists")

@app.get("/roles/")
def get_roles(db: sqlite3.Connection = Depends(get_db)):
    cursor = db.cursor()
    cursor.execute("SELECT * FROM target_roles")
    rows = cursor.fetchall()
    results = []
    for row in rows:
        r = dict(row)
        r['required_skills'] = json.loads(r['required_skills']) if r['required_skills'] else []
        results.append(r)
    return results

@app.post("/upload/")
async def upload_resume(file: UploadFile = File(...)):
    if file.content_type != "application/pdf":
        raise HTTPException(status_code=400, detail="Only PDF files are supported")
    
    file_bytes = await file.read()
    text = extract_text_from_pdf(file_bytes)
    skills = extract_skills(text)
    name = extract_name(text)
    
    return {"filename": file.filename, "extracted_name": name, "extracted_skills": skills, "text_preview": text[:200]}

@app.get("/analyze/{profile_id}")
def analyze_gap(profile_id: int, db: sqlite3.Connection = Depends(get_db)):
    cursor = db.cursor()
    # Get profile
    cursor.execute("SELECT * FROM user_profiles WHERE id = ?", (profile_id,))
    row = cursor.fetchone()
    if not row:
        raise HTTPException(status_code=404, detail="Profile not found")
    profile = dict(row)
    current_skills = json.loads(profile['skills']) if profile['skills'] else []
    
    # Get target role
    if not profile['target_role']:
        raise HTTPException(status_code=400, detail="Profile has no target role assigned")
    
    cursor.execute("SELECT * FROM target_roles WHERE role_name = ?", (profile['target_role'],))
    role_row = cursor.fetchone()
    if not role_row:
        raise HTTPException(status_code=404, detail=f"Target role '{profile['target_role']}' not found in database")
    target_role = dict(role_row)
    required_skills = json.loads(target_role['required_skills']) if target_role['required_skills'] else []
    
    # Calculate gap
    gap_analysis = calculate_gap(current_skills, required_skills)
    recommendations = generate_recommendations(gap_analysis["missing_skills"])
    
    return {
        "profile_id": profile_id,
        "target_role": target_role["role_name"],
        "gap_analysis": gap_analysis,
        "recommendations": recommendations
    }
