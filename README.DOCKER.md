# Docker Deployment Guide

This guide explains how to deploy the Smart Parking System using Docker Compose.

## Prerequisites

- Docker (version 20.10 or higher)
- Docker Compose (version 2.0 or higher)

## Quick Start

1. **Copy the environment file:**
   ```bash
   cp .env.example .env
   ```

2. **Edit the `.env` file** with your configuration (see Configuration section below)

3. **Build and start all services:**
   ```bash
   docker-compose up -d
   ```

4. **Check service status:**
   ```bash
   docker-compose ps
   ```

5. **View logs:**
   ```bash
   # All services
   docker-compose logs -f
   
   # Specific service
   docker-compose logs -f server
   docker-compose logs -f client
   docker-compose logs -f mongodb
   docker-compose logs -f db-seed
   ```

## Services

The Docker Compose setup includes the following services:

1. **mongodb** - MongoDB database (port 27017)
2. **db-seed** - Database seeding service (runs once on startup)
3. **server** - Backend API server (port 8080)
4. **client** - Frontend React application (port 3000)

## Configuration

### Environment Variables

Edit the `.env` file to configure your deployment:

#### Required Variables:
- `MONGODB_URI` - MongoDB connection string (use `mongodb://mongodb:27017/smart-parking` for Docker)
- `JWT_SECRET` - Secret key for JWT tokens (change in production!)
- `CLIENT_URL` - Frontend URL for CORS configuration
- `REACT_APP_API_URL` - API URL for the React app
- `REACT_APP_SOCKET_URL` - Socket.io URL for the React app

#### Optional Variables:
- `EMAIL_SERVICE`, `EMAIL_USER`, `EMAIL_PASSWORD` - Email configuration
- `NODE_ENV` - Environment (development/production)
- `JWT_EXPIRE` - JWT token expiration time

### Port Configuration

Default ports (can be changed in `.env`):
- MongoDB: `27017`
- Backend API: `8080`
- Frontend: `3000`

## Database Seeding

The database is automatically seeded when you run `docker-compose up -d`. The `db-seed` service:

1. Waits for MongoDB to be ready
2. Runs the initialization script (`server/scripts/initDatabase.js`)
3. Creates:
   - Admin user: `admin@smartparking.com` / `admin123`
   - Demo user: `demo@smartparking.com` / `demo123`
   - 80 parking slots across 4 zones

**Note:** The seed service runs once and exits. To re-seed the database:

```bash
docker-compose up db-seed
```

## Common Commands

### Start services:
```bash
docker-compose up -d
```

### Stop services:
```bash
docker-compose down
```

### Stop and remove volumes (clears database):
```bash
docker-compose down -v
```

### Rebuild services:
```bash
docker-compose build
docker-compose up -d
```

### View logs:
```bash
docker-compose logs -f [service-name]
```

### Execute commands in a container:
```bash
# Access server container
docker-compose exec server sh

# Access MongoDB
docker-compose exec mongodb mongosh
```

### Restart a specific service:
```bash
docker-compose restart server
```

## Production Deployment

For production deployment:

1. **Update `.env` file:**
   - Change `CLIENT_URL` to your production domain
   - Change `REACT_APP_API_URL` and `REACT_APP_SOCKET_URL` to production URLs
   - Set a strong `JWT_SECRET`
   - Set `NODE_ENV=production`

2. **Use a reverse proxy** (nginx, Traefik, etc.) for:
   - SSL/TLS termination
   - Domain routing
   - Load balancing

3. **Configure MongoDB** for production:
   - Use MongoDB Atlas or a managed MongoDB service
   - Update `MONGODB_URI` accordingly
   - Set up proper authentication

4. **Set up persistent volumes** for:
   - MongoDB data
   - Uploaded files (`server/uploads`)

## Troubleshooting

### Services won't start:
```bash
# Check logs
docker-compose logs

# Check service status
docker-compose ps

# Rebuild services
docker-compose build --no-cache
```

### Database connection issues:
- Ensure MongoDB service is healthy: `docker-compose ps mongodb`
- Check MongoDB logs: `docker-compose logs mongodb`
- Verify `MONGODB_URI` in `.env` uses service name `mongodb` not `localhost`

### Client can't connect to server:
- Verify `REACT_APP_API_URL` and `REACT_APP_SOCKET_URL` in `.env`
- Check server logs: `docker-compose logs server`
- Ensure server is healthy: `docker-compose ps server`

### Port conflicts:
- Change ports in `.env` file if default ports are in use
- Update `SERVER_PORT`, `CLIENT_PORT`, `MONGODB_PORT` accordingly

## Accessing the Application

After starting the services:

- **Frontend:** http://localhost:3000
- **Backend API:** http://localhost:8080/api
- **Health Check:** http://localhost:8080/api/health
- **MongoDB:** localhost:27017

## Default Login Credentials

After database seeding:
- **Admin:** admin@smartparking.com / admin123
- **Demo User:** demo@smartparking.com / demo123

**Important:** Change these credentials in production!

