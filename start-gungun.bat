@echo off
chcp 65001 >nul
cd /d "%~dp0"

echo ==================================================
echo   GUNGUN JOUTATSU! N5 - Local Learning Web App
echo   URL: http://localhost:5173
echo ==================================================

if not exist "node_modules" (
  echo [1/2] Installing dependencies...
  call npm install
  if errorlevel 1 (
    echo Failed to install dependencies. Check Node.js installation.
    pause
    exit /b 1
  )
)

echo [2/2] Starting Vite dev server on fixed port 5173...
start "" cmd /c "timeout /t 2 /nobreak >nul && start http://localhost:5173"
call npm run dev
