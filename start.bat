@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo.
echo   Sahm AI - local preview
echo   http://127.0.0.1:5173
echo.
start "" http://127.0.0.1:5173
node server.js
pause