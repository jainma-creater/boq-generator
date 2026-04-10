@echo off
echo Installing dependencies...
call npm install

echo.
echo Starting BOQ Generator Backend...
echo.
echo The backend will run on http://localhost:3000
echo Please wait for the server to start...
echo.

call npm start
