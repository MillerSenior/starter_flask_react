#!/usr/bin/env python3
"""
Flask-React-ShadcnUI Application Startup Script
This script starts both the backend and frontend with health checks
"""

import os
import sys
import time
import signal
import subprocess
import requests
import psycopg2
from psycopg2 import OperationalError
from pathlib import Path


class Colors:
    RED = '\033[0;31m'
    GREEN = '\033[0;32m'
    YELLOW = '\033[1;33m'
    BLUE = '\033[0;34m'
    PURPLE = '\033[0;35m'
    CYAN = '\033[0;36m'
    NC = '\033[0m'  # No Color


class AppManager:
    def __init__(self):
        self.backend_process = None
        self.frontend_process = None
        self.base_dir = Path(__file__).parent
        self.logs_dir = self.base_dir / 'logs'
        self.logs_dir.mkdir(exist_ok=True)

    def print_status(self, message):
        print(f"{Colors.BLUE}🔌 {message}{Colors.NC}")

    def print_success(self, message):
        print(f"{Colors.GREEN}✅ {message}{Colors.NC}")

    def print_error(self, message):
        print(f"{Colors.RED}❌ {message}{Colors.NC}")

    def print_info(self, message):
        print(f"{Colors.CYAN}ℹ️  {message}{Colors.NC}")

    def print_emoji(self, message):
        print(f"{Colors.PURPLE}🚀 {message}{Colors.NC}")

    def check_postgres(self):
        """Check if PostgreSQL is running"""
        self.print_status("Checking PostgreSQL connection...")

        try:
            conn = psycopg2.connect(
                host="localhost",
                port=5432,
                user="postgres",
                password="password",
                database="postgres"  # Connect to default database first
            )
            conn.close()
            self.print_success("PostgreSQL is running and ready")
            return True
        except OperationalError as e:
            self.print_error(f"PostgreSQL is not ready: {e}")
            return False

    def check_database(self):
        """Check if database exists, create if not"""
        self.print_status("Checking database 'flask_starter'...")

        try:
            # Try to connect to the target database
            conn = psycopg2.connect(
                host="localhost",
                port=5432,
                user="postgres",
                password="password",
                database="flask_starter"
            )
            conn.close()
            self.print_success("Database 'flask_starter' exists")
            return True
        except OperationalError:
            # Database doesn't exist, create it
            self.print_info("Database 'flask_starter' does not exist, creating it...")
            try:
                conn = psycopg2.connect(
                    host="localhost",
                    port=5432,
                    user="postgres",
                    password="password",
                    database="postgres"
                )
                conn.autocommit = True
                cursor = conn.cursor()
                cursor.execute("CREATE DATABASE flask_starter")
                conn.close()
                self.print_success("Database 'flask_starter' created successfully")
                return True
            except OperationalError as e:
                self.print_error(f"Failed to create database: {e}")
                return False

    def setup_backend(self):
        """Setup backend environment"""
        self.print_status("Setting up backend environment...")

        backend_dir = self.base_dir / 'backend'
        venv_dir = backend_dir / 'venv'

        # Create virtual environment if it doesn't exist
        if not venv_dir.exists():
            self.print_info("Creating virtual environment...")
            subprocess.run([sys.executable, '-m', 'venv', 'venv'], cwd=backend_dir, check=True)

        # Activate virtual environment and install dependencies
        pip_path = venv_dir / 'bin' / 'pip'
        requirements_path = backend_dir / 'requirements.txt'

        self.print_info("Installing Python dependencies...")
        subprocess.run([str(pip_path), 'install', '-r', str(requirements_path)], check=True)

        # Create database tables
        self.print_status("Running database migrations...")
        python_path = venv_dir / 'bin' / 'python'
        app_path = backend_dir / 'app'

        # Create a simple script to initialize the database
        init_script = f"""
import sys
sys.path.insert(0, '{app_path}')

from app import create_app, db
from app.models.user import User
from app.models.message import Message

app = create_app()
with app.app_context():
    db.create_all()
    print('Database tables created successfully')
"""

        subprocess.run([str(python_path), '-c', init_script], cwd=backend_dir, check=True)

    def start_backend(self):
        """Start the Flask backend"""
        self.print_status("Starting Flask backend...")

        backend_dir = self.base_dir / 'backend'
        venv_dir = backend_dir / 'venv'
        python_path = venv_dir / 'bin' / 'python'

        log_file = self.logs_dir / 'backend.log'

        # Start backend in background
        with open(log_file, 'w') as f:
            self.backend_process = subprocess.Popen(
                [str(python_path), 'run.py'],
                cwd=backend_dir,
                stdout=f,
                stderr=subprocess.STDOUT
            )

        self.print_success(f"Backend started (PID: {self.backend_process.pid})")

    def check_backend_health(self, max_attempts=30):
        """Check if backend is healthy"""
        self.print_status("Checking backend health...")

        for attempt in range(1, max_attempts + 1):
            try:
                response = requests.get('http://localhost:5000/api/health', timeout=5)
                if response.status_code == 200:
                    self.print_success("Backend is healthy and responding")
                    return True
            except requests.RequestException:
                pass

            self.print_info(f"Backend not ready yet (attempt {attempt}/{max_attempts})")
            time.sleep(2)

        self.print_error(f"Backend failed to become healthy after {max_attempts} attempts")
        return False

    def setup_frontend(self):
        """Setup frontend environment"""
        self.print_status("Setting up frontend environment...")

        frontend_dir = self.base_dir / 'frontend'
        node_modules_dir = frontend_dir / 'node_modules'

        # Install dependencies if node_modules doesn't exist
        if not node_modules_dir.exists():
            self.print_info("Installing Node.js dependencies...")
            subprocess.run(['npm', 'install'], cwd=frontend_dir, check=True)

    def start_frontend(self):
        """Start the React frontend"""
        self.print_status("Starting React frontend...")

        frontend_dir = self.base_dir / 'frontend'
        log_file = self.logs_dir / 'frontend.log'

        # Start frontend in background
        with open(log_file, 'w') as f:
            self.frontend_process = subprocess.Popen(
                ['npm', 'run', 'dev'],
                cwd=frontend_dir,
                stdout=f,
                stderr=subprocess.STDOUT
            )

        self.print_success(f"Frontend started (PID: {self.frontend_process.pid})")

    def check_frontend_health(self, max_attempts=30):
        """Check if frontend is healthy"""
        self.print_status("Checking frontend health...")

        for attempt in range(1, max_attempts + 1):
            try:
                response = requests.get('http://localhost:5173', timeout=5)
                if response.status_code == 200:
                    self.print_success("Frontend is healthy and responding")
                    return True
            except requests.RequestException:
                pass

            self.print_info(f"Frontend not ready yet (attempt {attempt}/{max_attempts})")
            time.sleep(2)

        self.print_error(f"Frontend failed to become healthy after {max_attempts} attempts")
        return False

    def cleanup(self):
        """Clean up processes"""
        self.print_info("Cleaning up processes...")

        if self.backend_process:
            if self.backend_process.poll() is None:
                self.print_info(f"Stopping backend (PID: {self.backend_process.pid})")
                self.backend_process.terminate()
                self.backend_process.wait()

        if self.frontend_process:
            if self.frontend_process.poll() is None:
                self.print_info(f"Stopping frontend (PID: {self.frontend_process.pid})")
                self.frontend_process.terminate()
                self.frontend_process.wait()

        self.print_success("Cleanup completed")

    def start(self):
        """Main startup sequence"""
        # Set up signal handlers
        def signal_handler(signum, frame):
            self.cleanup()
            sys.exit(0)

        signal.signal(signal.SIGINT, signal_handler)
        signal.signal(signal.SIGTERM, signal_handler)

        print(f"{Colors.PURPLE}")
        print("🎯 Flask-React-ShadcnUI Full-Stack Application")
        print("================================================")
        print(f"{Colors.NC}")

        # Check PostgreSQL
        if not self.check_postgres():
            self.print_error("Please ensure PostgreSQL is running on localhost:5432")
            sys.exit(1)

        # Check and create database
        if not self.check_database():
            self.print_error("Database setup failed")
            sys.exit(1)

        # Setup and start backend
        self.setup_backend()
        self.start_backend()

        # Wait for backend to be healthy
        if not self.check_backend_health():
            self.print_error("Backend health check failed")
            self.cleanup()
            sys.exit(1)

        # Setup and start frontend
        self.setup_frontend()
        self.start_frontend()

        # Wait for frontend to be healthy
        if not self.check_frontend_health():
            self.print_error("Frontend health check failed")
            self.cleanup()
            sys.exit(1)

        # Success message
        print(f"{Colors.GREEN}")
        print("🎉 Application started successfully!")
        print("===============================")
        print(f"{Colors.NC}")

        self.print_success("Backend URL:    http://localhost:5000")
        self.print_success("Frontend URL:   http://localhost:5173")
        self.print_success("API Health:     http://localhost:5000/api/health")

        print(f"{Colors.CYAN}")
        print("")
        print("📝 Quick Setup Instructions:")
        print("1. Visit http://localhost:5173")
        print("2. Go to http://localhost:5173/admin-setup to create first admin")
        print("3. Register regular users or login as admin")
        print("4. Enjoy your full-stack application!")
        print("")
        print("🔍 Logs:")
        print("  Backend:  logs/backend.log")
        print("  Frontend: logs/frontend.log")
        print("")
        print("⏹️  Press Ctrl+C to stop the application")
        print(f"{Colors.NC}")

        try:
            # Keep the script running
            while True:
                time.sleep(1)
        except KeyboardInterrupt:
            self.cleanup()


if __name__ == '__main__':
    manager = AppManager()
    manager.start()