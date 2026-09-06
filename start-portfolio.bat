@echo off
title Mantavya Portfolio Dev Server
echo ===================================================
echo   Starting Mantavya Sharma's Portfolio Server...
echo ===================================================
cd /d "C:\Users\manta\OneDrive\Desktop\resume"

:: Open the browser automatically after 2 seconds in background
start "" cmd /c "timeout /t 2 /nobreak >nul & start http://127.0.0.1:1910"

:: Start the Vite local server
npm run dev
pause
