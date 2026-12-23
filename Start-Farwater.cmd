@echo off
cd /d "%~dp0"
where node >nul 2>nul || (echo Install Node.js 22 or newer, then try again. & pause & exit /b 1)
if not defined PORT set "PORT=8787"
start "Farwater host" cmd /k node server.mjs
timeout /t 2 /nobreak >nul
start "" "http://127.0.0.1:%PORT%/"
