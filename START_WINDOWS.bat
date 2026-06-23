@echo off
echo =============================================
echo      NYAYA AI - Legal Document Analyzer
echo =============================================
echo.

echo [1/3] Checking Node.js...
node --version > nul 2>&1
if errorlevel 1 (
    echo ERROR: Node.js not found. Download from https://nodejs.org
    pause
    exit /b 1
)
echo Node.js found!

echo.
echo [2/3] Installing backend dependencies...
cd backend
if not exist node_modules (
    call npm install
)
echo Backend ready!

echo.
echo [3/3] Installing frontend dependencies...
cd ..\frontend
if not exist node_modules (
    call npm install
)
echo Frontend ready!

echo.
echo =============================================
echo  Starting Nyaya AI...
echo  Backend:  http://localhost:5000
echo  Frontend: http://localhost:3000
echo =============================================
echo.

cd ..\backend
start "Nyaya AI Backend" cmd /k "npm run dev"
timeout /t 3
cd ..\frontend
start "Nyaya AI Frontend" cmd /k "npm start"

echo Both servers starting. Opening browser in 10 seconds...
timeout /t 10
start http://localhost:3000

echo.
echo Nyaya AI is running!
echo Close the terminal windows to stop.
pause
