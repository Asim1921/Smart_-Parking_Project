const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 8080;

// Middleware
app.use(cors());
app.use(express.json());

// Basic routes for demo
app.get('/api/health', (req, res) => {
  res.json({ message: 'Smart Parking Basic API is running!' });
});

// Mock authentication endpoints
app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  
  // Demo credentials
  if (email === 'admin@smartparking.com' && password === 'admin123') {
    res.json({
      success: true,
      user: {
        id: '1',
        name: 'Admin User',
        email: email,
        role: 'admin'
      },
      token: 'demo-token-admin'
    });
  } else if (email === 'user@smartparking.com' && password === 'user123') {
    res.json({
      success: true,
      user: {
        id: '2',
        name: 'John Doe',
        email: email,
        role: 'user'
      },
      token: 'demo-token-user'
    });
  } else {
    res.status(401).json({
      success: false,
      error: 'Invalid credentials'
    });
  }
});

app.post('/api/auth/register', (req, res) => {
  const { fullName, email, password, phoneNumber, vehicleRegistration } = req.body;
  
  // Basic validation
  if (!fullName || !email || !password || !phoneNumber || !vehicleRegistration) {
    return res.status(400).json({
      success: false,
      error: 'All fields are required'
    });
  }
  
  // Mock successful registration
  res.json({
    success: true,
    user: {
      id: Date.now().toString(),
      name: fullName,
      email: email,
      role: 'user'
    },
    token: 'demo-token-new-user'
  });
});

// Mock parking slots endpoint
app.get('/api/slots', (req, res) => {
  const mockSlots = [
    { id: 1, slotNumber: 'A1', zone: 'Zone A', type: 'regular', status: 0, isReserved: false },
    { id: 2, slotNumber: 'A2', zone: 'Zone A', type: 'regular', status: 1, isReserved: false },
    { id: 3, slotNumber: 'A3', zone: 'Zone A', type: 'regular', status: 0, isReserved: false },
    { id: 4, slotNumber: 'B1', zone: 'Zone B', type: 'handicapped', status: 0, isReserved: false },
    { id: 5, slotNumber: 'B2', zone: 'Zone B', type: 'handicapped', status: 1, isReserved: false },
    { id: 6, slotNumber: 'C1', zone: 'Zone C', type: 'VIP', status: 0, isReserved: false },
    { id: 7, slotNumber: 'C2', zone: 'Zone C', type: 'VIP', status: 1, isReserved: false },
    { id: 8, slotNumber: 'D1', zone: 'Zone D', type: 'regular', status: 0, isReserved: false },
  ];
  
  const stats = {
    available: mockSlots.filter(slot => slot.status === 0 && !slot.isReserved).length,
    occupied: mockSlots.filter(slot => slot.status === 1).length,
    reserved: mockSlots.filter(slot => slot.isReserved).length,
    total: mockSlots.length
  };
  
  res.json({
    success: true,
    slots: mockSlots,
    ...stats
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Smart Parking Basic Server running on port ${PORT}`);
  console.log(`📱 Frontend should connect to: http://localhost:${PORT}`);
});
