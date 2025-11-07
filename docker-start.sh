#!/bin/bash

# Smart Parking System - Docker Quick Start Script

echo "=========================================="
echo "Smart Parking System - Docker Setup"
echo "=========================================="
echo ""

# Check if .env file exists
if [ ! -f .env ]; then
    echo "⚠️  .env file not found!"
    echo "Creating .env file from template..."
    if [ -f .env.example ]; then
        cp .env.example .env
        echo "✅ Created .env file from .env.example"
        echo "⚠️  Please edit .env file with your configuration before continuing"
        echo ""
        read -p "Press Enter to continue after editing .env file..."
    else
        echo "❌ .env.example file not found!"
        echo "Please create a .env file manually"
        exit 1
    fi
fi

echo "Building and starting Docker containers..."
echo ""

# Build and start services
docker-compose up -d --build

echo ""
echo "Waiting for services to be ready..."
sleep 5

# Check service status
echo ""
echo "Service Status:"
docker-compose ps

echo ""
echo "=========================================="
echo "✅ Setup Complete!"
echo "=========================================="
echo ""
echo "Access the application:"
echo "  Frontend: http://localhost:3000"
echo "  Backend API: http://localhost:8080/api"
echo "  Health Check: http://localhost:8080/api/health"
echo ""
echo "Default Login Credentials:"
echo "  Admin: admin@smartparking.com / admin123"
echo "  Demo User: demo@smartparking.com / demo123"
echo ""
echo "View logs:"
echo "  docker-compose logs -f"
echo ""
echo "Stop services:"
echo "  docker-compose down"
echo ""

