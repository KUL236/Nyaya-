#!/bin/bash

echo "============================================="
echo "     NYAYA AI - Legal Document Analyzer"
echo "============================================="
echo ""

# Check Node.js
if ! command -v node &> /dev/null; then
    echo "ERROR: Node.js not found. Download from https://nodejs.org"
    exit 1
fi
echo "✅ Node.js $(node --version) found"

# Install backend
echo ""
echo "📦 Installing backend dependencies..."
cd backend
if [ ! -d "node_modules" ]; then
    npm install
fi
echo "✅ Backend ready"

# Install frontend
echo ""
echo "📦 Installing frontend dependencies..."
cd ../frontend
if [ ! -d "node_modules" ]; then
    npm install
fi
echo "✅ Frontend ready"

echo ""
echo "============================================="
echo "  Starting Nyaya AI..."
echo "  Backend:  http://localhost:5000"
echo "  Frontend: http://localhost:3000"
echo "============================================="
echo ""

# Start backend
cd ../backend
npm run dev &
BACKEND_PID=$!
echo "🚀 Backend started (PID: $BACKEND_PID)"

# Wait a bit then start frontend
sleep 3
cd ../frontend
npm start &
FRONTEND_PID=$!
echo "🚀 Frontend started (PID: $FRONTEND_PID)"

echo ""
echo "✅ Nyaya AI is running!"
echo "   Open: http://localhost:3000"
echo ""
echo "Press Ctrl+C to stop all servers"

# Wait and cleanup on exit
trap "echo 'Stopping...'; kill $BACKEND_PID $FRONTEND_PID 2>/dev/null" EXIT
wait
