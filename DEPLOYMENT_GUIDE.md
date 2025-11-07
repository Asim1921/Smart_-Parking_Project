# Smart Parking System - Deployment Guide

## Overview
This guide provides step-by-step instructions for deploying the Smart Parking System to production environments.

## Prerequisites

### System Requirements
- **Node.js**: v16.0.0 or higher
- **MongoDB**: v4.4 or higher
- **Memory**: Minimum 2GB RAM
- **Storage**: Minimum 10GB free space
- **Network**: HTTPS support recommended

### Required Services
- MongoDB database (local or cloud)
- Web server (Nginx recommended)
- SSL certificate (Let's Encrypt recommended)
- Domain name (optional but recommended)

## Environment Setup

### 1. Production Environment Variables

#### Server (.env)
```bash
# Server Configuration
PORT=5000
NODE_ENV=production
MONGODB_URI=mongodb://localhost:27017/smart-parking-prod
# OR for MongoDB Atlas:
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/smart-parking-prod

# JWT Configuration
JWT_SECRET=your_super_secure_jwt_secret_key_here
JWT_EXPIRE=24h

# Simulation Engine
ENABLE_SIMULATION=true

# Email Configuration (Optional)
EMAIL_SERVICE=gmail
EMAIL_USER=your_email@gmail.com
EMAIL_PASSWORD=your_app_password

# CORS Configuration
CORS_ORIGIN=https://yourdomain.com
```

#### Client (.env)
```bash
REACT_APP_API_URL=https://yourdomain.com/api
REACT_APP_SOCKET_URL=https://yourdomain.com
```

### 2. Security Considerations

#### JWT Secret
- Generate a strong, random JWT secret
- Use at least 32 characters
- Store securely and never commit to version control

#### Database Security
- Use strong database credentials
- Enable MongoDB authentication
- Configure firewall rules
- Use SSL/TLS for database connections

#### CORS Configuration
- Set specific allowed origins
- Never use wildcard (*) in production
- Include your domain and any subdomains

## Deployment Options

### Option 1: Traditional VPS/Server Deployment

#### 1.1 Server Setup
```bash
# Update system
sudo apt update && sudo apt upgrade -y

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Install MongoDB
wget -qO - https://www.mongodb.org/static/pgp/server-6.0.asc | sudo apt-key add -
echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu focal/mongodb-org/6.0 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-6.0.list
sudo apt-get update
sudo apt-get install -y mongodb-org

# Install Nginx
sudo apt install nginx -y

# Install PM2 for process management
sudo npm install -g pm2
```

#### 1.2 Application Deployment
```bash
# Clone repository
git clone https://github.com/yourusername/smart-parking-system.git
cd smart-parking-system

# Install dependencies
npm run install-all

# Build client
npm run build

# Set up environment variables
cp server/env.example server/.env
cp client/env.example client/.env
# Edit the .env files with production values

# Initialize database
npm run init-db
```

#### 1.3 PM2 Configuration
Create `ecosystem.config.js`:
```javascript
module.exports = {
  apps: [{
    name: 'smart-parking-server',
    script: 'server/index.js',
    instances: 'max',
    exec_mode: 'cluster',
    env: {
      NODE_ENV: 'production',
      PORT: 5000
    },
    error_file: './logs/err.log',
    out_file: './logs/out.log',
    log_file: './logs/combined.log',
    time: true
  }]
};
```

Start with PM2:
```bash
pm2 start ecosystem.config.js
pm2 save
pm2 startup
```

#### 1.4 Nginx Configuration
Create `/etc/nginx/sites-available/smart-parking`:
```nginx
server {
    listen 80;
    server_name yourdomain.com www.yourdomain.com;

    # Redirect HTTP to HTTPS
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl http2;
    server_name yourdomain.com www.yourdomain.com;

    # SSL Configuration
    ssl_certificate /path/to/your/certificate.crt;
    ssl_certificate_key /path/to/your/private.key;
    ssl_protocols TLSv1.2 TLSv1.3;
    ssl_ciphers ECDHE-RSA-AES256-GCM-SHA512:DHE-RSA-AES256-GCM-SHA512:ECDHE-RSA-AES256-GCM-SHA384:DHE-RSA-AES256-GCM-SHA384;
    ssl_prefer_server_ciphers off;

    # Security headers
    add_header X-Frame-Options DENY;
    add_header X-Content-Type-Options nosniff;
    add_header X-XSS-Protection "1; mode=block";
    add_header Strict-Transport-Security "max-age=31536000; includeSubDomains" always;

    # Client (React app)
    location / {
        root /path/to/smart-parking-system/client/build;
        index index.html index.htm;
        try_files $uri $uri/ /index.html;
        
        # Cache static assets
        location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg)$ {
            expires 1y;
            add_header Cache-Control "public, immutable";
        }
    }

    # API routes
    location /api {
        proxy_pass http://localhost:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }

    # Socket.io
    location /socket.io/ {
        proxy_pass http://localhost:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

Enable the site:
```bash
sudo ln -s /etc/nginx/sites-available/smart-parking /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx
```

### Option 2: Docker Deployment

#### 2.1 Dockerfile
Create `Dockerfile`:
```dockerfile
# Multi-stage build
FROM node:18-alpine AS builder

WORKDIR /app

# Copy package files
COPY package*.json ./
COPY server/package*.json ./server/
COPY client/package*.json ./client/

# Install dependencies
RUN npm ci --only=production

# Copy source code
COPY . .

# Build client
RUN cd client && npm run build

# Production stage
FROM node:18-alpine AS production

WORKDIR /app

# Install PM2
RUN npm install -g pm2

# Copy built application
COPY --from=builder /app/server ./server
COPY --from=builder /app/client/build ./client/build
COPY --from=builder /app/package*.json ./
COPY --from=builder /app/node_modules ./node_modules

# Create logs directory
RUN mkdir -p logs

# Expose port
EXPOSE 5000

# Start application
CMD ["pm2-runtime", "start", "ecosystem.config.js"]
```

#### 2.2 Docker Compose
Create `docker-compose.yml`:
```yaml
version: '3.8'

services:
  app:
    build: .
    ports:
      - "5000:5000"
    environment:
      - NODE_ENV=production
      - MONGODB_URI=mongodb://mongo:27017/smart-parking-prod
      - JWT_SECRET=your_jwt_secret
      - ENABLE_SIMULATION=true
    depends_on:
      - mongo
    volumes:
      - ./logs:/app/logs
    restart: unless-stopped

  mongo:
    image: mongo:6.0
    ports:
      - "27017:27017"
    environment:
      - MONGO_INITDB_ROOT_USERNAME=admin
      - MONGO_INITDB_ROOT_PASSWORD=password
      - MONGO_INITDB_DATABASE=smart-parking-prod
    volumes:
      - mongo_data:/data/db
      - ./mongo-init.js:/docker-entrypoint-initdb.d/mongo-init.js:ro
    restart: unless-stopped

  nginx:
    image: nginx:alpine
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - ./nginx.conf:/etc/nginx/nginx.conf:ro
      - ./ssl:/etc/nginx/ssl:ro
      - ./client/build:/usr/share/nginx/html:ro
    depends_on:
      - app
    restart: unless-stopped

volumes:
  mongo_data:
```

Deploy with Docker:
```bash
docker-compose up -d
```

### Option 3: Cloud Platform Deployment

#### 3.1 Heroku Deployment
```bash
# Install Heroku CLI
# Create Procfile
echo "web: cd server && npm start" > Procfile

# Create app.json for easy deployment
# Deploy
git add .
git commit -m "Deploy to Heroku"
git push heroku main
```

#### 3.2 Vercel Deployment
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```

#### 3.3 AWS Deployment
- Use AWS Elastic Beanstalk
- Configure RDS for MongoDB
- Set up CloudFront for CDN
- Use Route 53 for DNS

## Database Setup

### 1. MongoDB Configuration
```bash
# Start MongoDB
sudo systemctl start mongod
sudo systemctl enable mongod

# Create database and user
mongo
use smart-parking-prod
db.createUser({
  user: "parking_user",
  pwd: "secure_password",
  roles: ["readWrite"]
})
```

### 2. Initialize Database
```bash
# Run initialization script
npm run init-db
```

## SSL Certificate Setup

### Using Let's Encrypt
```bash
# Install Certbot
sudo apt install certbot python3-certbot-nginx -y

# Obtain certificate
sudo certbot --nginx -d yourdomain.com -d www.yourdomain.com

# Auto-renewal
sudo crontab -e
# Add: 0 12 * * * /usr/bin/certbot renew --quiet
```

## Monitoring and Logging

### 1. Application Monitoring
```bash
# PM2 monitoring
pm2 monit

# Log monitoring
pm2 logs

# Status check
pm2 status
```

### 2. System Monitoring
```bash
# Install monitoring tools
sudo apt install htop iotop nethogs -y

# Monitor resources
htop
iotop
nethogs
```

### 3. Log Rotation
Create `/etc/logrotate.d/smart-parking`:
```
/path/to/smart-parking-system/logs/*.log {
    daily
    missingok
    rotate 30
    compress
    delaycompress
    notifempty
    create 644 root root
    postrotate
        pm2 reloadLogs
    endscript
}
```

## Backup Strategy

### 1. Database Backup
```bash
# Create backup script
#!/bin/bash
DATE=$(date +%Y%m%d_%H%M%S)
mongodump --db smart-parking-prod --out /backups/mongodb_$DATE
tar -czf /backups/mongodb_$DATE.tar.gz /backups/mongodb_$DATE
rm -rf /backups/mongodb_$DATE

# Schedule daily backups
crontab -e
# Add: 0 2 * * * /path/to/backup-script.sh
```

### 2. Application Backup
```bash
# Backup application files
tar -czf /backups/app_$(date +%Y%m%d).tar.gz /path/to/smart-parking-system
```

## Performance Optimization

### 1. Database Optimization
- Create appropriate indexes
- Monitor slow queries
- Optimize connection pooling
- Use MongoDB Atlas for scaling

### 2. Application Optimization
- Enable gzip compression
- Use CDN for static assets
- Implement caching strategies
- Monitor memory usage

### 3. Server Optimization
- Configure swap space
- Optimize kernel parameters
- Use SSD storage
- Monitor resource usage

## Security Hardening

### 1. Server Security
```bash
# Configure firewall
sudo ufw enable
sudo ufw allow ssh
sudo ufw allow 80
sudo ufw allow 443

# Disable root login
sudo nano /etc/ssh/sshd_config
# Set: PermitRootLogin no
sudo systemctl restart ssh

# Install fail2ban
sudo apt install fail2ban -y
```

### 2. Application Security
- Use HTTPS everywhere
- Implement rate limiting
- Validate all inputs
- Sanitize outputs
- Use security headers

## Troubleshooting

### Common Issues

#### 1. Application Won't Start
```bash
# Check logs
pm2 logs

# Check environment variables
pm2 env 0

# Restart application
pm2 restart all
```

#### 2. Database Connection Issues
```bash
# Check MongoDB status
sudo systemctl status mongod

# Check connection
mongo --eval "db.adminCommand('ismaster')"

# Check logs
sudo tail -f /var/log/mongodb/mongod.log
```

#### 3. Nginx Issues
```bash
# Test configuration
sudo nginx -t

# Check logs
sudo tail -f /var/log/nginx/error.log

# Reload configuration
sudo systemctl reload nginx
```

#### 4. SSL Certificate Issues
```bash
# Check certificate
sudo certbot certificates

# Renew certificate
sudo certbot renew

# Test SSL
openssl s_client -connect yourdomain.com:443
```

## Maintenance

### 1. Regular Updates
```bash
# Update system packages
sudo apt update && sudo apt upgrade -y

# Update Node.js dependencies
npm audit fix
npm update

# Update application
git pull origin main
npm run install-all
npm run build
pm2 restart all
```

### 2. Health Checks
```bash
# Application health
curl https://yourdomain.com/api/health

# Database health
mongo --eval "db.adminCommand('ping')"

# SSL certificate
openssl s_client -connect yourdomain.com:443 -servername yourdomain.com
```

## Scaling Considerations

### 1. Horizontal Scaling
- Use load balancer (Nginx, HAProxy)
- Implement session clustering
- Use Redis for session storage
- Scale database with replica sets

### 2. Vertical Scaling
- Increase server resources
- Optimize application code
- Use caching layers
- Implement database sharding

## Conclusion

This deployment guide provides comprehensive instructions for deploying the Smart Parking System to production. Choose the deployment option that best fits your infrastructure and requirements. Always test thoroughly in a staging environment before deploying to production.

## Support

For deployment issues:
1. Check the troubleshooting section
2. Review application logs
3. Verify environment configuration
4. Test individual components
5. Contact support if needed
