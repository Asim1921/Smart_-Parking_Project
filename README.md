# Smart Parking System - MERN Stack

A comprehensive IoT-simulated smart parking management system built with the MERN stack (MongoDB, Express.js, React.js, Node.js). This system provides real-time parking availability, advance booking, cancellation management, and misuse reporting.

## 🚀 Features

### ✅ Implemented Features
- **Real-time Parking Slot Management**: Live updates of slot availability with WebSocket integration
- **Advance Booking System**: Book parking slots up to 7 days in advance
- **User Management**: Registration, authentication, and profile management
- **Admin Dashboard**: Comprehensive admin panel with statistics and management tools
- **IoT Simulation Engine**: Automated slot status changes for testing
- **Real-time Updates**: Socket.io integration for live data synchronization
- **Responsive Design**: Mobile-first design with Tailwind CSS
- **JWT Authentication**: Secure authentication with role-based access control
- **Data Validation**: Comprehensive input validation on both frontend and backend

### ✅ Recently Completed
- **Cancellation Fee System**: Complete fee calculation and cancellation flow with real-time updates
- **Misuse Reporting**: Full user reporting system with admin review and status management
- **Simulation Control Panel**: Admin interface for controlling the IoT simulation engine
- **Real-time Notifications**: Comprehensive notification system with Socket.io integration
- **Testing & Deployment**: Complete testing guide and deployment instructions

### 🔮 Future Enhancements
- Payment gateway integration
- Mobile app development
- Advanced analytics and reporting
- Integration with real IoT sensors
- Multi-language support

## 🛠️ Tech Stack

### Backend
- **Node.js** with Express.js
- **MongoDB** with Mongoose ODM
- **Socket.io** for real-time communication
- **JWT** for authentication
- **bcrypt** for password hashing
- **express-validator** for input validation
- **node-cron** for scheduled tasks
- **nodemailer** for email notifications

### Frontend
- **React.js** with functional components and hooks
- **React Router** for navigation
- **React Query** for data fetching and caching
- **React Hook Form** for form management
- **Tailwind CSS** for styling
- **Socket.io-client** for real-time updates
- **Lucide React** for icons
- **React Hot Toast** for notifications

## 📋 Prerequisites

Before running this application, make sure you have the following installed:

- **Node.js** (v16 or higher)
- **MongoDB** (v4.4 or higher)
- **npm** or **yarn**

## 🚀 Quick Start

### Option 1: Automated Setup (Recommended)

```bash
# Clone the repository
git clone <repository-url>
cd SmartparkingSystem

# Run the automated setup script
npm run setup
```

The setup script will:
- Check system requirements
- Install all dependencies
- Create environment files
- Initialize the database with sample data
- Provide you with demo accounts

### Option 2: Manual Setup

#### 1. Clone the Repository

```bash
git clone <repository-url>
cd SmartparkingSystem
```

#### 2. Install Dependencies

```bash
# Install root dependencies
npm install

# Install server dependencies
npm run install-server

# Install client dependencies
npm run install-client
```

### 3. Environment Configuration

#### Backend Environment Variables

Create a `.env` file in the `server` directory:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/smart-parking
JWT_SECRET=your_super_secret_jwt_key_here
JWT_EXPIRE=24h
NODE_ENV=development

# Email Configuration (Optional)
EMAIL_SERVICE=gmail
EMAIL_USER=your_email@gmail.com
EMAIL_PASSWORD=your_app_password

# CORS Configuration
CLIENT_URL=http://localhost:3000

# Enable Simulation (Optional)
ENABLE_SIMULATION=true
```

#### Frontend Environment Variables

Create a `.env` file in the `client` directory:

```env
REACT_APP_API_URL=http://localhost:5000
REACT_APP_SOCKET_URL=http://localhost:5000
```

### 4. Database Setup

Make sure MongoDB is running on your system:

```bash
# Start MongoDB service (Linux/Mac)
sudo systemctl start mongod

# Or start MongoDB service (Windows)
net start MongoDB
```

### 5. Run the Application

#### Development Mode (Both Frontend and Backend)

```bash
npm run dev
```

This will start both the backend server (port 5000) and frontend development server (port 3000).

#### Run Separately

```bash
# Backend only
npm run server

# Frontend only
npm run client
```

## 🎯 Usage

### 1. Access the Application

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000
- **API Health Check**: http://localhost:5000/api/health

### 2. Demo Accounts

The system comes with pre-configured demo accounts:

**Admin Account:**
- Email: `admin@smartparking.com`
- Password: `admin123`
- Access: Full admin panel with statistics and management tools

**User Account:**
- Email: `demo@smartparking.com`
- Password: `demo123`
- Access: Standard user features for booking and management

### 3. User Registration

1. Navigate to the registration page
2. Fill in your details (name, email, phone, vehicle registration)
3. Create your account
4. You'll be automatically logged in

### 4. Booking a Parking Slot

1. Go to the Dashboard
2. View real-time parking availability (80 slots across 4 zones)
3. Click on an available (green) slot
4. Select date, time, and duration
5. Confirm your booking

### 5. Managing Bookings

1. Go to "My Bookings" from the sidebar
2. View your active, completed, and cancelled bookings
3. Cancel bookings (fees may apply based on timing)
4. Report misuse if needed

### 6. Admin Features

Admin users have access to:
- Dashboard with system statistics
- Real-time slot monitoring
- User management (placeholder)
- Misuse report review (placeholder)
- Cancellation fee tracking (placeholder)
- Manual slot simulation controls

## 🏗️ Project Structure

```
SmartparkingSystem/
├── client/                 # React frontend
│   ├── public/
│   ├── src/
│   │   ├── components/     # Reusable components
│   │   ├── contexts/       # React contexts
│   │   ├── pages/          # Page components
│   │   ├── utils/          # Utility functions
│   │   └── index.js
│   └── package.json
├── server/                 # Express backend
│   ├── models/             # Mongoose models
│   ├── routes/             # API routes
│   ├── middleware/         # Custom middleware
│   ├── services/           # Business logic services
│   ├── index.js            # Server entry point
│   └── package.json
├── package.json            # Root package.json
└── README.md
```

## 🔧 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get user profile
- `PUT /api/auth/profile` - Update user profile

### Parking Slots
- `GET /api/slots` - Get all slots
- `GET /api/slots/available` - Get available slots
- `GET /api/slots/zones/:zone` - Get slots by zone
- `PUT /api/slots/:id/status` - Update slot status (admin)

### Bookings
- `POST /api/bookings` - Create booking
- `GET /api/bookings/my-bookings` - Get user bookings
- `PUT /api/bookings/:id/cancel` - Cancel booking

### Admin
- `GET /api/admin/dashboard-stats` - Get dashboard statistics
- `POST /api/admin/simulate-slots` - Trigger slot simulation

## 🎨 Color Scheme

The application uses a custom color scheme:

- **Primary Dark**: `#0B0C10`
- **Dark Gray**: `#1F2833`
- **Light Gray**: `#C5C6C7`
- **Cyan**: `#66FCF1`
- **Teal**: `#45A29E`

## 🔒 Security Features

- JWT-based authentication
- Password hashing with bcrypt
- Input validation and sanitization
- CORS configuration
- Rate limiting on sensitive endpoints
- XSS protection
- SQL injection prevention (Mongoose)

## 📱 Responsive Design

The application is fully responsive and works on:
- Desktop computers
- Tablets
- Mobile phones

## 🧪 Testing

### Manual Testing Scenarios

1. **Concurrent Booking Test**: Multiple users booking the same slot
2. **Cancellation Fee Test**: Test all fee tiers (0%, 50%, 100%)
3. **Real-time Updates**: Open multiple browser windows and verify sync
4. **Authentication Test**: Test protected routes without token
5. **Simulation Test**: Verify slots change status automatically

## 🚀 Deployment

### Backend Deployment (Railway/Heroku)

1. Create a new project on your deployment platform
2. Set environment variables
3. Connect your GitHub repository
4. Deploy

### Frontend Deployment (Vercel/Netlify)

1. Build the React app: `npm run build`
2. Deploy the `build` folder
3. Set environment variables for production

### Environment Variables for Production

```env
# Backend
NODE_ENV=production
MONGODB_URI=your_production_mongodb_uri
JWT_SECRET=your_production_jwt_secret
CLIENT_URL=https://your-frontend-domain.com

# Frontend
REACT_APP_API_URL=https://your-backend-domain.com
REACT_APP_SOCKET_URL=https://your-backend-domain.com
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

If you encounter any issues or have questions:

1. Check the console for error messages
2. Verify your environment variables
3. Ensure MongoDB is running
4. Check the API health endpoint

## 🔮 Future Enhancements

- Payment gateway integration
- Mobile app development
- Advanced analytics and reporting
- Integration with real IoT sensors
- Multi-language support
- Advanced notification system

---

**Built with ❤️ using the MERN stack**
