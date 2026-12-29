@echo off
cd /d "%~dp0"
where node >nul 2>nul || (echo Install Node.js 22 or newer, then try again. & pause & exit /b 1)
if not defined PORT set "PORT=8787"
set "BRANCH="
for /f "delims=" %%b in ('git branch --show-current 2^>nul') do set "BRANCH=%%b"
rem One block, because an update may replace this very file while it runs.
(
  if "%BRANCH%"=="main" (
    echo Looking for a newer Farwater...
    git -c http.lowSpeedLimit=1000 -c http.lowSpeedTime=8 pull --ff-only --quiet || echo Could not update just now. Opening the one you have.
  )
  start "Farwater host" cmd /k node server.mjs
  timeout /t 2 /nobreak >nul
  start "" "http://127.0.0.1:%PORT%/"
  exit /b
)
