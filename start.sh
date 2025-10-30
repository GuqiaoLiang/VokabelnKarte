#!/bin/bash

echo "Starting VokabelnKarte..."

# Start backend server
echo "Starting FastAPI backend..."
cd backend
source ../.venv/bin/activate
python3 main.py &
BACKEND_PID=$!

# Wait a moment for backend to start
sleep 2

# Start frontend development server
echo "Starting React frontend..."
cd ..
npm run dev &
FRONTEND_PID=$!

echo ""
echo "VokabelnKarte is starting up!"
echo "Backend API: http://localhost:8000"
echo "Frontend App: http://localhost:5173"
echo ""
echo "Press Ctrl+C to stop both servers"

# Wait for user interrupt
wait