# Skill Gap Analyzer - One-Click Starter (PowerShell)
# Run: Right-click -> "Run with PowerShell"

Write-Host ""
Write-Host " ========================================" -ForegroundColor Cyan
Write-Host "   Skill Gap Analyzer - Starting Servers" -ForegroundColor Cyan
Write-Host " ========================================" -ForegroundColor Cyan
Write-Host ""

$ROOT = Split-Path -Parent $MyInvocation.MyCommand.Path

# Kill anything already on ports 8000 or 8080
@(8000, 8080) | ForEach-Object {
    $port = $_
    $conn = Get-NetTCPConnection -LocalPort $port -State Listen -ErrorAction SilentlyContinue
    if ($conn) {
        Stop-Process -Id $conn.OwningProcess -Force -ErrorAction SilentlyContinue
        Write-Host "  Freed port $port" -ForegroundColor Yellow
    }
}

# Start Backend
Write-Host "[1/2] Starting Backend API on http://localhost:8000 ..." -ForegroundColor Green
Start-Process cmd -ArgumentList "/k title Backend ^& cd /d `"$ROOT`" ^& backend\venv\Scripts\uvicorn backend.main:app --host 0.0.0.0 --port 8000 --reload"

Start-Sleep -Seconds 2

# Start Frontend
Write-Host "[2/2] Starting Frontend on http://localhost:8080 ..." -ForegroundColor Green
Start-Process cmd -ArgumentList "/k title Frontend ^& cd /d `"$ROOT`" ^& backend\venv\Scripts\python -m http.server 8080 --directory frontend"

Start-Sleep -Seconds 2

Write-Host ""
Write-Host " ========================================" -ForegroundColor Cyan
Write-Host "   READY!" -ForegroundColor Green
Write-Host ""
Write-Host "   Frontend  ->  http://localhost:8080" -ForegroundColor White
Write-Host "   Backend   ->  http://localhost:8000" -ForegroundColor White
Write-Host "   API Docs  ->  http://localhost:8000/docs" -ForegroundColor White
Write-Host " ========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "  Close the server windows to stop." -ForegroundColor Gray
Read-Host "Press Enter to exit this window"
