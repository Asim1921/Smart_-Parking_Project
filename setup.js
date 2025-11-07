#!/usr/bin/env node

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('🚀 Smart Parking System Setup');
console.log('============================\n');

// Check if Node.js is installed
try {
  const nodeVersion = execSync('node --version', { encoding: 'utf8' }).trim();
  console.log(`✅ Node.js version: ${nodeVersion}`);
} catch (error) {
  console.error('❌ Node.js is not installed. Please install Node.js v16 or higher.');
  process.exit(1);
}

// Check if MongoDB is running
console.log('\n📊 Checking MongoDB connection...');
try {
  execSync('mongosh --eval "db.runCommand({ping: 1})" --quiet', { encoding: 'utf8' });
  console.log('✅ MongoDB is running');
} catch (error) {
  console.log('⚠️  MongoDB is not running. Please start MongoDB before continuing.');
  console.log('   On Linux/Mac: sudo systemctl start mongod');
  console.log('   On Windows: net start MongoDB');
}

// Install dependencies
console.log('\n📦 Installing dependencies...');

try {
  console.log('Installing root dependencies...');
  execSync('npm install', { stdio: 'inherit' });
  
  console.log('Installing server dependencies...');
  execSync('cd server && npm install', { stdio: 'inherit' });
  
  console.log('Installing client dependencies...');
  execSync('cd client && npm install', { stdio: 'inherit' });
  
  console.log('✅ All dependencies installed successfully');
} catch (error) {
  console.error('❌ Failed to install dependencies:', error.message);
  process.exit(1);
}

// Check for environment files
console.log('\n🔧 Checking environment configuration...');

const serverEnvPath = path.join(__dirname, 'server', '.env');
const clientEnvPath = path.join(__dirname, 'client', '.env');

if (!fs.existsSync(serverEnvPath)) {
  console.log('⚠️  Server .env file not found. Creating from template...');
  const serverEnvExample = `PORT=5000
MONGODB_URI=mongodb://localhost:27017/smart-parking
JWT_SECRET=your_super_secret_jwt_key_here_${Math.random().toString(36).substring(2, 15)}
JWT_EXPIRE=24h
NODE_ENV=development
CLIENT_URL=http://localhost:3000
ENABLE_SIMULATION=true`;
  
  fs.writeFileSync(serverEnvPath, serverEnvExample);
  console.log('✅ Server .env file created');
} else {
  console.log('✅ Server .env file exists');
}

if (!fs.existsSync(clientEnvPath)) {
  console.log('⚠️  Client .env file not found. Creating from template...');
  const clientEnvExample = `REACT_APP_API_URL=http://localhost:5000
REACT_APP_SOCKET_URL=http://localhost:5000`;
  
  fs.writeFileSync(clientEnvPath, clientEnvExample);
  console.log('✅ Client .env file created');
} else {
  console.log('✅ Client .env file exists');
}

// Initialize database
console.log('\n🗄️  Initializing database...');
try {
  execSync('cd server && npm run init-db', { stdio: 'inherit' });
  console.log('✅ Database initialized with sample data');
} catch (error) {
  console.error('❌ Failed to initialize database:', error.message);
  console.log('You can manually run: cd server && npm run init-db');
}

console.log('\n🎉 Setup Complete!');
console.log('==================');
console.log('\nTo start the application:');
console.log('  npm run dev');
console.log('\nOr start separately:');
console.log('  Backend:  npm run server');
console.log('  Frontend: npm run client');
console.log('\nAccess the application:');
console.log('  Frontend: http://localhost:3000');
console.log('  Backend:  http://localhost:5000');
console.log('\nDemo Accounts:');
console.log('  Admin: admin@smartparking.com / admin123');
console.log('  User:  demo@smartparking.com / demo123');
console.log('\nHappy coding! 🚀');
