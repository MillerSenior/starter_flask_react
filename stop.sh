#!/bin/bash

# Flask-React-ShadcnUI Application Stop Script
# This script stops all running backend and frontend processes

set -e

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
PURPLE='\033[0;35m'
CYAN='\033[0;36m'
NC='\033[0m' # No Color

# Print functions
print_status() {
    echo -e "${BLUE}🔍 $1${NC}"
}

print_success() {
    echo -e "${GREEN}✅ $1${NC}"
}

print_warning() {
    echo -e "${YELLOW}⚠️  $1${NC}"
}

print_error() {
    echo -e "${RED}❌ $1${NC}"
}

print_info() {
    echo -e "${CYAN}ℹ️  $1${NC}"
}

print_emoji() {
    echo -e "${PURPLE}🛑 $1${NC}"
}

# Function to stop processes by pattern
stop_processes() {
    local pattern="$1"
    local description="$2"
    local processes_found=0

    print_status "Looking for $description..."

    # Find processes matching the pattern
    local pids=$(pgrep -f "$pattern" 2>/dev/null || true)

    if [ -n "$pids" ]; then
        processes_found=$(echo "$pids" | wc -l | tr -d ' ')
        print_info "Found $processes_found $description process(es)"

        # Kill processes gracefully
        for pid in $pids; do
            if kill -0 "$pid" 2>/dev/null; then
                print_info "Stopping $description process (PID: $pid)"
                kill "$pid" 2>/dev/null || true
            fi
        done

        # Wait a moment for graceful shutdown
        sleep 2

        # Check if any processes are still running and force kill if needed
        local remaining_pids=$(pgrep -f "$pattern" 2>/dev/null || true)
        if [ -n "$remaining_pids" ]; then
            print_warning "Some $description processes didn't stop gracefully, force killing..."
            for pid in $remaining_pids; do
                if kill -0 "$pid" 2>/dev/null; then
                    kill -9 "$pid" 2>/dev/null || true
                fi
            done
        fi

        print_success "All $description processes stopped"
    else
        print_info "No $description processes found"
    fi
}

# Function to clean up PID files
cleanup_pid_files() {
    print_status "Cleaning up PID files..."

    local pid_files=("backend.pid" "frontend.pid")
    local files_removed=0

    for pid_file in "${pid_files[@]}"; do
        if [ -f "$pid_file" ]; then
            local pid=$(cat "$pid_file" 2>/dev/null || echo "")
            if [ -n "$pid" ] && kill -0 "$pid" 2>/dev/null; then
                print_info "Stopping process from PID file (PID: $pid)"
                kill "$pid" 2>/dev/null || true
                sleep 1
                if kill -0 "$pid" 2>/dev/null; then
                    kill -9 "$pid" 2>/dev/null || true
                fi
            fi
            rm -f "$pid_file"
            files_removed=$((files_removed + 1))
        fi
    done

    if [ $files_removed -gt 0 ]; then
        print_success "Removed $files_removed PID file(s)"
    else
        print_info "No PID files to clean up"
    fi
}

# Function to free up ports
free_ports() {
    print_status "Checking and freeing up ports..."

    local ports=("5001" "5173")

    for port in "${ports[@]}"; do
        local pid=$(lsof -ti :"$port" 2>/dev/null || true)
        if [ -n "$pid" ]; then
            print_info "Freeing port $port (PID: $pid)"
            kill "$pid" 2>/dev/null || true
            sleep 1
            # Force kill if still running
            if kill -0 "$pid" 2>/dev/null; then
                kill -9 "$pid" 2>/dev/null || true
            fi
            print_success "Port $port freed"
        else
            print_info "Port $port is already free"
        fi
    done
}

# Function to verify all processes are stopped
verify_stopped() {
    print_status "Verifying all processes are stopped..."

    # Check for any remaining processes
    local backend_processes=$(pgrep -f "python.*run.py" 2>/dev/null || true)
    local frontend_processes=$(pgrep -f "npm.*run.*dev" 2>/dev/null || true)
    local start_script_processes=$(pgrep -f "./start.sh" 2>/dev/null || true)

    if [ -n "$backend_processes" ] || [ -n "$frontend_processes" ] || [ -n "$start_script_processes" ]; then
        print_warning "Some processes may still be running"
        print_info "Running processes:"
        pgrep -af "python.*run.py" 2>/dev/null || true
        pgrep -af "npm.*run.*dev" 2>/dev/null || true
        pgrep -af "./start.sh" 2>/dev/null || true
        return 1
    else
        print_success "All application processes successfully stopped"
        return 0
    fi
}

# Main stop function
main() {
    echo -e "${PURPLE}"
    echo "🛑 Flask-React-ShadcnUI Application Stopper"
    echo "=========================================="
    echo -e "${NC}"

    print_info "Stopping all Flask-React application processes..."

    # Stop start script processes first
    stop_processes "./start.sh" "start script"

    # Stop backend processes
    stop_processes "python.*run.py" "Flask backend"

    # Stop frontend processes
    stop_processes "npm.*run.*dev" "React frontend"

    # Clean up PID files
    cleanup_pid_files

    # Free up ports
    free_ports

    # Verify everything is stopped
    if verify_stopped; then
        echo -e "${GREEN}"
        echo "🎉 All application processes stopped successfully!"
        echo "============================================="
        echo -e "${NC}"

        print_success "Backend stopped: http://localhost:5001"
        print_success "Frontend stopped: http://localhost:5173"
        print_success "All ports freed"
        print_success "Clean-up completed"

        echo -e "${CYAN}"
        echo ""
        echo "📝 Next Steps:"
        echo "1. Run './start.sh' to restart the application"
        echo "2. Check 'logs/backend.log' and 'logs/frontend.log' for any final messages"
        echo ""
        echo "💡 Tip: Use './stop.sh' anytime you need to cleanly stop the application"
        echo -e "${NC}"
    else
        echo -e "${YELLOW}"
        echo "⚠️  Some processes may still be running"
        echo "================================"
        echo -e "${NC}"
        print_warning "You may need to manually kill some processes"
        print_info "Try running: pkill -f 'python.*run.py|npm.*run.*dev|./start.sh'"
    fi
}

# Check if script is run with root privileges (optional warning)
if [ "$EUID" -eq 0 ]; then
    print_warning "Running as root user. This should not be necessary."
fi

# Run main function
main "$@"