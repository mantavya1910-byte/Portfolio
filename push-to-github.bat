@echo off
title Push to GitHub - Mantavya Portfolio
echo ===================================================
echo   Pushing Portfolio Code to GitHub (mantavya1910-byte)...
echo ===================================================
cd /d "C:\Users\manta\OneDrive\Desktop\resume"

set "GIT_CMD=C:\Users\manta\AppData\Local\GitHubDesktop\app-3.6.4\resources\app\git\cmd\git.exe"

"%GIT_CMD%" add .
"%GIT_CMD%" commit -m "Update portfolio: Mantavya Sharma developer portfolio and interactive showcase"
"%GIT_CMD%" branch -M main
"%GIT_CMD%" push -u origin main

echo ===================================================
echo   Done! Check https://github.com/mantavya1910-byte/portfolio
echo ===================================================
pause
