#!/bin/bash

echo "🚀 Starting Flask Starter Application"
echo "===================================="

# Check if PostgreSQL is running
if ! pgrep -x "postgres" > /dev/null; then
    echo "⚠️  PostgreSQL is not running. Please start PostgreSQL first."
    echo "   On macOS with Homebrew: brew services start postgresql"
    exit 1
fi

# Navigate to backend directory
cd backend

# Activate virtual environment
if [ ! -d "venv" ]; then
    echo "📦 Creating virtual environment..."
    python3 -m venv venv
fi

echo "🔧 Activating virtual environment..."
source venv/bin/activate

# Install dependencies if needed
echo "📚 Installing dependencies..."
pip install -r requirements.txt > /dev/null 2>&1

# Initialize database
echo "🗄️  Initializing database..."
python create_database.py

# Start Flask server
echo "🌐 Starting Flask backend server..."
python run.py &
FLASK_PID=$!

# Navigate to frontend directory
cd ../frontend

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo "📦 Installing frontend dependencies..."
    npm install
fi

# Start React development server
echo "⚛️  Starting React frontend server..."
npm run dev &
REACT_PID=$!

echo ""
echo "✅ Application started successfully!"
echo "🌐 Frontend: http://localhost:5173"
echo "🔗 Backend API: http://localhost:5001"
echo ""
echo "📋 Next steps:"
echo "   1. Open http://localhost:5173 in your browser"
echo "   2. Register a new account or create an admin user"
echo "   3. All data is saved to your local PostgreSQL database"
echo ""
echo "🛑 To stop: Ctrl+C or run: kill $FLASK_PID $REACT_PID"

# Wait for user to stop
trap "echo '🛑 Stopping servers...'; kill $FLASK_PID $REACT_PID; exit" INT
wait