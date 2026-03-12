@echo off
echo Starting Residency Student Support Portal...

echo Starting backend server...
cd backend
start /B npm install
start /B npm start

echo Waiting for backend to start...
timeout /t 10 /nobreak

echo Starting frontend...
cd ../frontend
start /B npm install
start npm start

echo.
echo Application is starting...
echo Frontend will be available at: http://localhost:3000
echo Backend API will be available at: http://localhost:5000
echo.
echo Press any key to exit...
pause
