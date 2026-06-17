# Skill Gap Analyzer

An AI-powered skill gap analyser that extracts skills from your resume, compares them against target roles, and lets you assess your proficiency with a custom quiz.

---

## 🚀 How to Run (3 Ways)

### Option 1 — Double-click (Easiest)
Double-click **`start.bat`** in the project root.  
Two console windows open (Backend + Frontend). Done.

### Option 2 — PowerShell
Right-click **`start.ps1`** → **"Run with PowerShell"**.

### Option 3 — VS Code (Recommended for development)
Press **`Ctrl + Shift + B`** inside VS Code.  
This runs the **"🚀 Start All Servers"** build task which starts both servers in parallel terminal tabs.

---

## 🌐 URLs

| Service    | URL                          |
|------------|------------------------------|
| Frontend   | http://localhost:8080        |
| Backend API| http://localhost:8000        |
| API Docs   | http://localhost:8000/docs   |

---

## 🛑 How to Stop

- **Option 1:** Close the two server console windows.
- **Option 2:** Right-click **`stop.ps1`** → "Run with PowerShell".

---

## 📁 Project Structure

```
skill gap/
├── backend/
│   ├── main.py          # FastAPI app (entry point)
│   ├── database.py      # SQLite setup
│   ├── models.py        # SQLAlchemy models
│   └── services/
│       ├── parser.py    # PDF text + skill extraction
│       └── analyzer.py  # Skill gap analysis
├── frontend/
│   ├── index.html       # Main dashboard
│   ├── app.js           # Dashboard React app
│   ├── quiz.html        # Assessment page
│   ├── quiz.js          # Quiz React app (quizBank + 30+ skill sets)
│   └── styles.css
├── start.bat            # ← One-click starter (Windows)
├── start.ps1            # ← PowerShell starter
├── stop.ps1             # ← Stops both servers
└── .vscode/
    ├── tasks.json       # VS Code build tasks (Ctrl+Shift+B)
    └── launch.json      # VS Code browser launch configs
```

---

## ⚙️ Technical Notes

- The backend is a **FastAPI** app running on Python 3.9 inside `backend/venv/`.
- The frontend is plain **HTML + React** (via CDN) served by Python's built-in HTTP server.
- The SQLite database (`backend/sql_app.db`) path is resolved **absolutely** so it is always created in the right place regardless of where you run the server from.
- `backend/main.py` automatically adds its own directory to `sys.path` at startup, so all imports (`database`, `services.*`) work from any launch directory — no more `ModuleNotFoundError`.
