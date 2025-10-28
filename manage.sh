#!/bin/bash

# TechTeacherHub Management Script for Casa OS
# This script helps manage the application (start, stop, restart, logs, etc.)

set -e

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    echo -e "${GREEN}[INFO]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

print_command() {
    echo -e "${BLUE}[CMD]${NC} $1"
}

# Show help
show_help() {
    echo "TechTeacherHub Management Script"
    echo ""
    echo "Usage: $0 [command] [options]"
    echo ""
    echo "Commands:"
    echo "  start [profile]     - Start services (profile: with-nginx, default: without nginx)"
    echo "  stop               - Stop all services"
    echo "  restart [profile]  - Restart services (profile: with-nginx, default: without nginx)"
    echo "  logs [service]     - Show logs (service: app, postgres, nginx, all)"
    echo "  status             - Show service status"
    echo "  update             - Pull latest changes and rebuild"
    echo "  backup             - Create backup of database and uploads"
    echo "  restore [file]     - Restore from backup file"
    echo "  reset              - Reset all data (WARNING: This will delete all data!)"
    echo "  shell [service]    - Open shell in service container"
    echo "  help               - Show this help message"
    echo ""
    echo "Examples:"
    echo "  $0 start with-nginx    # Start with nginx reverse proxy"
    echo "  $0 logs app           # Show app logs"
    echo "  $0 backup             # Create backup"
    echo ""
}

# Start services
start_services() {
    local profile=$1
    print_status "Starting services..."
    
    if [ "$profile" = "with-nginx" ]; then
        print_command "docker-compose --profile with-nginx up -d"
        docker-compose --profile with-nginx up -d
    else
        print_command "docker-compose up -d"
        docker-compose up -d
    fi
    
    print_status "Services started successfully!"
    sleep 5
    show_status
}

# Stop services
stop_services() {
    print_status "Stopping services..."
    print_command "docker-compose down"
    docker-compose down
    print_status "Services stopped successfully!"
}

# Restart services
restart_services() {
    local profile=$1
    print_status "Restarting services..."
    stop_services
    sleep 3
    start_services $profile
}

# Show logs
show_logs() {
    local service=$1
    if [ -z "$service" ] || [ "$service" = "all" ]; then
        print_command "docker-compose logs --tail=50 -f"
        docker-compose logs --tail=50 -f
    else
        print_command "docker-compose logs --tail=50 -f $service"
        docker-compose logs --tail=50 -f $service
    fi
}

# Show status
show_status() {
    print_status "Service Status:"
    print_command "docker-compose ps"
    docker-compose ps
}

# Update application
update_application() {
    print_status "Updating application..."
    
    # Pull latest changes
    print_command "git pull origin main"
    git pull origin main
    
    # Rebuild and restart
    print_command "docker-compose up -d --build"
    docker-compose up -d --build
    
    print_status "Application updated successfully!"
}

# Create backup
create_backup() {
    local backup_dir="./backups"
    local timestamp=$(date +%Y%m%d_%H%M%S)
    local backup_file="techteacherhub_backup_$timestamp.tar.gz"
    
    print_status "Creating backup..."
    
    # Create backup directory
    mkdir -p $backup_dir
    
    # Stop services
    stop_services
    
    # Create backup
    print_command "tar -czf $backup_dir/$backup_file uploads/ .env"
    tar -czf $backup_dir/$backup_file uploads/ .env
    
    # Backup database
    print_command "docker-compose run --rm postgres pg_dump -U techteacher techteacherhub > $backup_dir/db_backup_$timestamp.sql"
    docker-compose run --rm postgres pg_dump -U techteacher techteacherhub > $backup_dir/db_backup_$timestamp.sql
    
    # Add database dump to backup
    print_command "tar -rf $backup_dir/$backup_file $backup_dir/db_backup_$timestamp.sql"
    tar -rf $backup_dir/$backup_file $backup_dir/db_backup_$timestamp.sql
    
    # Remove temporary sql file
    rm $backup_dir/db_backup_$timestamp.sql
    
    # Start services
    start_services
    
    print_status "Backup created successfully: $backup_dir/$backup_file"
}

# Restore from backup
restore_backup() {
    local backup_file=$1
    if [ -z "$backup_file" ]; then
        print_error "Please specify backup file"
        exit 1
    fi
    
    if [ ! -f "$backup_file" ]; then
        print_error "Backup file not found: $backup_file"
        exit 1
    fi
    
    print_status "Restoring from backup: $backup_file"
    
    # Stop services
    stop_services
    
    # Extract backup
    print_command "tar -xzf $backup_file"
    tar -xzf $backup_file
    
    # Restore database
    if [ -f "db_backup_*.sql" ]; then
        print_command "docker-compose run --rm postgres psql -U techteacher -d techteacherhub < db_backup_*.sql"
        docker-compose run --rm postgres psql -U techteacher -d techteacherhub < db_backup_*.sql
        rm db_backup_*.sql
    fi
    
    # Start services
    start_services
    
    print_status "Backup restored successfully!"
}

# Reset all data
reset_data() {
    print_warning "This will delete all data including database and uploads!"
    read -p "Are you sure? (y/N): " -n 1 -r
    echo
    if [[ $REPLY =~ ^[Yy]$ ]]; then
        print_status "Resetting all data..."
        
        # Stop and remove containers
        print_command "docker-compose down -v"
        docker-compose down -v
        
        # Remove uploads
        print_command "rm -rf uploads/*"
        rm -rf uploads/*
        
        # Remove logs
        print_command "rm -rf logs/*"
        rm -rf logs/*
        
        print_status "All data has been reset!"
    else
        print_status "Reset cancelled"
    fi
}

# Open shell in container
open_shell() {
    local service=$1
    if [ -z "$service" ]; then
        service="app"
    fi
    
    print_command "docker-compose exec $service sh"
    docker-compose exec $service sh
}

# Main script logic
case "$1" in
    start)
        start_services $2
        ;;
    stop)
        stop_services
        ;;
    restart)
        restart_services $2
        ;;
    logs)
        show_logs $2
        ;;
    status)
        show_status
        ;;
    update)
        update_application
        ;;
    backup)
        create_backup
        ;;
    restore)
        restore_backup $2
        ;;
    reset)
        reset_data
        ;;
    shell)
        open_shell $2
        ;;
    help|--help|-h)
        show_help
        ;;
    *)
        print_error "Unknown command: $1"
        show_help
        exit 1
        ;;
esac