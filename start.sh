#!/bin/bash

echo "Starting Residency Student Support Portal..."

# Start backend
echo "Starting backend server..."
cd backend
npm install
npm start &
BACKEND_PID=$!

# Wait a moment for backend to start
sleep 5

# Start frontend
echo "Starting frontend..."
cd ../frontend
npm install
npm start &
FRONTEND_PID=$!

echo "Backend PID: $BACKEND_PID"
echo "Frontend PID: $FRONTEND_PID"

echo "Application is starting..."
echo "Frontend will be available at: http://localhost:3000"
echo "Backend API will be available at: http://localhost:5000"

# Wait for both processes
wait $BACKEND_PID $FRONTEND_PID
