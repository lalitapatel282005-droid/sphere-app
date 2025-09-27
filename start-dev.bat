@echo off
echo Starting Sphere Development Environment...
echo.

echo Installing dependencies...
call npm install

echo.
echo Starting development servers...
echo Server will run on http://127.0.0.1:4000
echo Client will run on http://127.0.0.1:5173
echo.

start "Sphere Server" cmd /k "npm run dev:server"
timeout /t 3 /nobreak > nul
start "Sphere Client" cmd /k "npm run dev:client"

echo.
echo Development servers are starting...
echo Open http://127.0.0.1:4000 in your browser
echo.
pause