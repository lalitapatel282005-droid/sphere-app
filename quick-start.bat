@echo off
echo Starting Sphere Server...
echo.

echo Checking if dependencies are installed...
if not exist "node_modules" (
    echo Installing dependencies...
    call npm install
)

echo.
echo Starting server on http://127.0.0.1:4000
echo.

call npm run dev