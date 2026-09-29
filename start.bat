@echo off
chcp 65001 >nul
setlocal
cd /d "%~dp0"
title Calculus Expression - dev server

set PORT=5173

rem --- Node.js PATH refresh (installed after this window may have opened) ---
set "PATH=%PATH%;%ProgramFiles%\nodejs;%APPDATA%\npm"
where node >nul 2>nul
if errorlevel 1 (
  echo [ERROR] Node.js not found. Install it with:  winget install OpenJS.NodeJS.LTS
  pause
  exit /b 1
)

rem --- Restart: stop whatever is already listening on the dev-server port ---
for /f "tokens=5" %%p in ('netstat -ano ^| findstr /r /c:":%PORT% .*LISTENING"') do (
  echo Stopping previous server on port %PORT% ^(PID %%p^)...
  taskkill /F /T /PID %%p >nul 2>nul
)

rem --- Install dependencies on first run ---
if not exist node_modules (
  echo Installing dependencies...
  call npm install
  if errorlevel 1 (
    echo [ERROR] npm install failed.
    pause
    exit /b 1
  )
)

echo.
node -v
call npm -v
echo Starting dev server at http://localhost:%PORT%  ^(Ctrl+C to stop^)
echo.

rem --- Open the browser shortly after the server comes up (skip with: start.bat nobrowser) ---
if /i not "%~1"=="nobrowser" start "" /b cmd /c "timeout /t 3 /nobreak >nul & start http://localhost:%PORT%"

call npm run dev -- --port %PORT% --strictPort
pause
