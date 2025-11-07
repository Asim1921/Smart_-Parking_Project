# Smart Parking System - Testing Guide

## Overview
This guide provides comprehensive testing scenarios for the Smart Parking System to ensure all features work correctly before deployment.

## Prerequisites
- MongoDB running on localhost:27017
- Node.js v16+ installed
- All dependencies installed (`npm run install-all`)

## Quick Start Testing
```bash
# 1. Start the application
npm run dev

# 2. Open browser to http://localhost:3000
# 3. Use demo accounts for testing
```

## Demo Accounts
- **Admin**: admin@smartparking.com / admin123
- **User**: demo@smartparking.com / demo123

## Testing Scenarios

### 1. Authentication & User Management

#### 1.1 User Registration
- [ ] Navigate to `/register`
- [ ] Fill out registration form with valid data
- [ ] Submit form and verify successful registration
- [ ] Check email validation (invalid email format)
- [ ] Check password requirements (minimum 6 characters)
- [ ] Check phone number validation
- [ ] Verify redirect to dashboard after registration

#### 1.2 User Login
- [ ] Navigate to `/login`
- [ ] Login with demo user credentials
- [ ] Login with admin credentials
- [ ] Test invalid credentials (should show error)
- [ ] Test empty fields (should show validation errors)
- [ ] Verify JWT token is stored in localStorage
- [ ] Verify redirect to appropriate dashboard

#### 1.3 Logout
- [ ] Click logout button in navbar
- [ ] Verify token is removed from localStorage
- [ ] Verify redirect to landing page
- [ ] Verify protected routes are inaccessible

### 2. Dashboard & Slot Management

#### 2.1 Dashboard View
- [ ] Login as regular user
- [ ] Verify dashboard loads with parking slots
- [ ] Check slot grid displays correctly
- [ ] Verify slot status indicators (available/occupied)
- [ ] Test zone filtering (All, Zone A, Zone B, etc.)
- [ ] Test slot type filtering (All, Regular, Handicapped, VIP)
- [ ] Test search functionality
- [ ] Verify real-time updates (if simulation is running)

#### 2.2 Slot Information
- [ ] Click on available slot
- [ ] Verify slot details modal opens
- [ ] Check slot information display (number, zone, type, status)
- [ ] Verify booking button is enabled for available slots
- [ ] Verify booking button is disabled for occupied slots

### 3. Booking System

#### 3.1 Create Booking
- [ ] Select an available slot
- [ ] Click "Book This Slot"
- [ ] Fill out booking form:
  - [ ] Select start date and time
  - [ ] Select duration (1-8 hours)
  - [ ] Enter vehicle registration
  - [ ] Add special requirements (optional)
- [ ] Submit booking
- [ ] Verify booking confirmation
- [ ] Check slot status changes to occupied
- [ ] Verify booking appears in "My Bookings"

#### 3.2 Booking Validation
- [ ] Test booking in the past (should show error)
- [ ] Test booking duration limits (1-8 hours)
- [ ] Test overlapping bookings (should prevent)
- [ ] Test booking on occupied slot (should prevent)
- [ ] Test required field validation

#### 3.3 Booking Management
- [ ] Navigate to "My Bookings"
- [ ] Verify booking list displays correctly
- [ ] Test status filtering (All, Active, Completed, Cancelled)
- [ ] Click on booking to view details
- [ ] Verify booking details page loads correctly

### 4. Cancellation System

#### 4.1 Cancel Booking
- [ ] Go to "My Bookings"
- [ ] Find an active booking
- [ ] Click "Cancel" button
- [ ] Verify cancellation modal opens
- [ ] Check fee calculation display:
  - [ ] Free cancellation (>24 hours before)
  - [ ] 50% fee (12-24 hours before)
  - [ ] 100% fee (<12 hours before)
- [ ] Add cancellation reason (optional)
- [ ] Submit cancellation
- [ ] Verify booking status changes to cancelled
- [ ] Verify slot becomes available again

#### 4.2 Cancellation Fee Calculation
- [ ] Create booking for future time
- [ ] Test cancellation immediately (should be free)
- [ ] Test cancellation within 12 hours (should show 100% fee)
- [ ] Test cancellation between 12-24 hours (should show 50% fee)
- [ ] Verify refund amount calculation

### 5. Misuse Reporting System

#### 5.1 Submit Report
- [ ] Go to "My Bookings"
- [ ] Find an active booking
- [ ] Click "Report Misuse"
- [ ] Fill out report form:
  - [ ] Select category (Unauthorized Parking, Damage, etc.)
  - [ ] Set priority level
  - [ ] Enter description (required)
  - [ ] Upload evidence photo (optional)
- [ ] Submit report
- [ ] Verify report is submitted successfully

#### 5.2 View Reports
- [ ] Navigate to "My Reports"
- [ ] Verify report list displays
- [ ] Test status filtering
- [ ] Check report details
- [ ] Verify admin response display

### 6. Admin Features

#### 6.1 Admin Dashboard
- [ ] Login as admin
- [ ] Verify admin dashboard loads
- [ ] Check statistics display:
  - [ ] Total slots
  - [ ] Available slots
  - [ ] Occupied slots
  - [ ] Total bookings
  - [ ] Active bookings
  - [ ] Total users
  - [ ] Pending reports
- [ ] Verify real-time updates

#### 6.2 Slot Management
- [ ] Navigate to slot management
- [ ] View all slots
- [ ] Test slot filtering and search
- [ ] Verify slot status updates
- [ ] Test slot reservation/unreservation

#### 6.3 Report Management
- [ ] Navigate to "Misuse Reports"
- [ ] View all reports
- [ ] Test filtering by status and priority
- [ ] Click on report to review
- [ ] Add admin notes
- [ ] Update report status
- [ ] Verify status updates

#### 6.4 User Management
- [ ] Navigate to "Users"
- [ ] View user list
- [ ] Test user search and filtering
- [ ] View user details
- [ ] Test user status management

#### 6.5 Simulation Control
- [ ] Navigate to "Simulation"
- [ ] Check simulation status
- [ ] Configure simulation settings:
  - [ ] Update interval (10-300 seconds)
  - [ ] Change count (1-20 slots)
- [ ] Start simulation
- [ ] Verify real-time slot updates
- [ ] Check statistics updates
- [ ] Stop simulation
- [ ] Reset statistics

### 7. Real-time Features

#### 7.1 Socket.io Connection
- [ ] Check browser console for connection logs
- [ ] Verify connection status indicator
- [ ] Test connection with multiple browser tabs
- [ ] Test reconnection after network interruption

#### 7.2 Real-time Updates
- [ ] Start simulation engine
- [ ] Open dashboard in multiple tabs
- [ ] Verify slot status updates in real-time
- [ ] Check notification bell for updates
- [ ] Test booking notifications
- [ ] Test cancellation notifications

### 8. Notifications

#### 8.1 Notification Bell
- [ ] Check notification bell in navbar
- [ ] Verify unread count display
- [ ] Click bell to open notifications
- [ ] Test mark as read functionality
- [ ] Test mark all as read
- [ ] Test notification deletion

#### 8.2 Notification Types
- [ ] Booking confirmations
- [ ] Booking cancellations
- [ ] Slot availability updates
- [ ] Report status updates
- [ ] System announcements

### 9. Responsive Design

#### 9.1 Mobile Testing
- [ ] Test on mobile devices (320px+)
- [ ] Verify touch interactions
- [ ] Check modal responsiveness
- [ ] Test navigation menu
- [ ] Verify form usability

#### 9.2 Tablet Testing
- [ ] Test on tablet devices (768px+)
- [ ] Verify grid layout
- [ ] Check sidebar behavior
- [ ] Test form layouts

#### 9.3 Desktop Testing
- [ ] Test on desktop (1024px+)
- [ ] Verify full layout
- [ ] Check hover states
- [ ] Test keyboard navigation

### 10. Performance Testing

#### 10.1 Load Testing
- [ ] Test with multiple concurrent users
- [ ] Monitor response times
- [ ] Check database performance
- [ ] Verify memory usage

#### 10.2 Real-time Performance
- [ ] Test with simulation running
- [ ] Monitor Socket.io performance
- [ ] Check for memory leaks
- [ ] Verify update frequency

## Error Handling Testing

### 11. Network Errors
- [ ] Test offline functionality
- [ ] Test slow network conditions
- [ ] Test API timeout handling
- [ ] Test reconnection logic

### 12. Validation Errors
- [ ] Test form validation
- [ ] Test API validation
- [ ] Test error message display
- [ ] Test error recovery

## Security Testing

### 13. Authentication Security
- [ ] Test JWT token expiration
- [ ] Test unauthorized access attempts
- [ ] Test role-based access control
- [ ] Test session management

### 14. Data Security
- [ ] Test input sanitization
- [ ] Test SQL injection prevention
- [ ] Test XSS prevention
- [ ] Test CSRF protection

## Browser Compatibility

### 15. Browser Testing
- [ ] Chrome (latest)
- [ ] Firefox (latest)
- [ ] Safari (latest)
- [ ] Edge (latest)
- [ ] Mobile browsers

## Deployment Testing

### 16. Production Build
- [ ] Test production build (`npm run build`)
- [ ] Verify static file serving
- [ ] Test environment variables
- [ ] Check error handling

### 17. Database Testing
- [ ] Test database connection
- [ ] Test data persistence
- [ ] Test backup/restore
- [ ] Test migration scripts

## Test Results Checklist

### Critical Features ✅
- [ ] User authentication and authorization
- [ ] Parking slot management
- [ ] Booking system
- [ ] Cancellation system with fees
- [ ] Misuse reporting
- [ ] Admin panel
- [ ] Real-time updates
- [ ] Simulation engine

### Performance ✅
- [ ] Page load times < 3 seconds
- [ ] Real-time updates < 1 second
- [ ] Database queries optimized
- [ ] Memory usage stable

### Security ✅
- [ ] Authentication secure
- [ ] Authorization working
- [ ] Input validation
- [ ] Error handling

### User Experience ✅
- [ ] Intuitive navigation
- [ ] Responsive design
- [ ] Error messages clear
- [ ] Loading states shown

## Reporting Issues

When reporting issues, include:
1. Browser and version
2. Steps to reproduce
3. Expected vs actual behavior
4. Console errors (if any)
5. Screenshots (if applicable)

## Performance Benchmarks

### Target Metrics
- **Page Load Time**: < 3 seconds
- **Time to Interactive**: < 5 seconds
- **Real-time Update Latency**: < 1 second
- **API Response Time**: < 500ms
- **Database Query Time**: < 100ms

### Monitoring
- Use browser dev tools for performance monitoring
- Monitor network requests
- Check console for errors
- Monitor memory usage
- Test with different data volumes

## Conclusion

This testing guide ensures comprehensive coverage of all Smart Parking System features. Run through all test scenarios before deployment to ensure a smooth user experience.
