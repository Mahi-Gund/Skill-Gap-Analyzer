@echo off
title Skill Gap Analyzer

echo.
echo  ========================================
echo   Skill Gap Analyzer - Starting Servers
echo  ========================================
echo.

REM Get the directory of this script, removing the trailing backslash
set "ROOT_DIR=%~dp0"
if "%ROOT_DIR:~-1%"=="\" set "ROOT_DIR=%ROOT_DIR:~0,-1%"

REM --- Kill any process already using ports 8000 or 8080 ---
for /f "tokens=5" %%a in ('netstat -aon ^| find ":8000 " ^| find "LISTENING"') do taskkill /F /PID %%a >nul 2>&1
for /f "tokens=5" %%a in ('netstat -aon ^| find ":8080 " ^| find "LISTENING"') do taskkill /F /PID %%a >nul 2>&1

echo [1/2] Starting Backend API (FastAPI on http://localhost:8000) ...
start "Skill Gap - Backend" cmd /k "cd /d "%ROOT_DIR%" && backend\venv\Scripts\uvicorn backend.main:app --host 0.0.0.0 --port 8000 --reload"

timeout /t 2 /nobreak >nul 2>&1

echo [2/2] Starting Frontend (http://localhost:8080) ...
start "Skill Gap - Frontend" cmd /k "cd /d "%ROOT_DIR%" && backend\venv\Scripts\python -m http.server 8080 --directory frontend"

timeout /t 2 /nobreak >nul 2>&1

echo.
echo  ========================================
echo   Both servers are now running!
echo.
echo   Frontend : http://localhost:8080
echo   Backend  : http://localhost:8000
echo   API Docs : http://localhost:8000/docs
echo  ========================================
echo.
echo  Close the two server windows to stop.
echo.
pause
