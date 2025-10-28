#!/bin/bash

# TechTeacherHub Deployment Script for Casa OS
# This script helps deploy the application to Casa OS using Docker Compose

set -e

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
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

# Check if Docker is installed
if ! command -v docker &> /dev/null; then
    print_error "Docker is not installed. Please install Docker first."
    exit 1
fi

# Check if Docker Compose is installed
if ! command -v docker-compose &> /dev/null; then
    print_error "Docker Compose is not installed. Please install Docker Compose first."
    exit 1
fi

# Create necessary directories
print_status "Creating necessary directories..."
mkdir -p uploads
mkdir -p ssl
mkdir -p logs

# Copy environment file if it doesn't exist
if [ ! -f .env ]; then
    print_status "Creating .env file from template..."
    cp .env.example .env
    print_warning "Please edit .env file with your configuration before running the application"
fi

# Build and start services
print_status "Building and starting services..."
if [ "$1" = "--with-nginx" ]; then
    print_status "Starting with Nginx reverse proxy..."
    docker-compose --profile with-nginx up -d --build
else
    print_status "Starting without Nginx (application will be available on port 5000)..."
    docker-compose up -d --build
fi

# Wait for services to be healthy
print_status "Waiting for services to be healthy..."
sleep 10

# Check service status
print_status "Checking service status..."
docker-compose ps

# Run database migrations if needed
print_status "Running database migrations..."
docker-compose exec app npm run db:push

print_status "Deployment completed successfully!"
print_status "Application is running at: http://localhost:5000"
if [ "$1" = "--with-nginx" ]; then
    print_status "Nginx is running at: http://localhost"
fi

# Show logs
print_status "Showing recent logs..."
docker-compose logs --tail=20 app