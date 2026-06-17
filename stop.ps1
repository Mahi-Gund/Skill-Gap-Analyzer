# Skill Gap Analyzer — Stop All Servers
# Run this to kill both backend (8000) and frontend (8080) processes.

@(8000, 8080) | ForEach-Object {
    $port = $_
    $conn = Get-NetTCPConnection -LocalPort $port -State Listen -ErrorAction SilentlyContinue
    if ($conn) {
        Stop-Process -Id $conn.OwningProcess -Force -ErrorAction SilentlyContinue
        Write-Host "Stopped server on port $port" -ForegroundColor Yellow
    } else {
        Write-Host "Nothing running on port $port" -ForegroundColor Gray
    }
}
Write-Host ""
Write-Host "All servers stopped." -ForegroundColor Green
Read-Host "Press Enter to close"
