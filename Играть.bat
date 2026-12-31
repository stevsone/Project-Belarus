@echo off
chcp 65001 >nul
cd /d "%~dp0"
if not exist "scripts\server.mjs" (
  echo Snachala raspakuyte ves arhiv.
  pause
  exit /b 1
)
where node >nul 2>nul
if errorlevel 1 (
  echo Nuzhen Node.js: https://nodejs.org/
  pause
  exit /b 1
)
echo PROJECT BELARUS - Underground Edition
start "" "http://127.0.0.1:5188/"
node scripts/server.mjs
pause
