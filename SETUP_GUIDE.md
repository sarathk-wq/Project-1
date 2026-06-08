# 🏨 Hostel Registration System - Complete Setup Guide

## Project Overview

A full-stack web application for hostel registration and management built with:
- **Frontend**: React + Vite + Framer Motion
- **Backend**: Node.js + Express
- **Database**: PostgreSQL
- **Authentication**: JWT

---

## 📋 Table of Contents

1. [Prerequisites](#prerequisites)
2. [Database Setup](#database-setup)
3. [Backend Setup](#backend-setup)
4. [Frontend Setup](#frontend-setup)
5. [Running the Application](#running-the-application)
6. [API Documentation](#api-documentation)
7. [Features](#features)
8. [Project Structure](#project-structure)

---

## Prerequisites

Make sure you have installed:
- **Node.js** (v14 or higher) - [Download](https://nodejs.org/)
- **PostgreSQL** (v12 or higher) - [Download](https://www.postgresql.org/download/)
- **Git** - [Download](https://git-scm.com/)
- **Code Editor** - VS Code recommended

### Verify Installation

```bash
node --version
npm --version
psql --version
```

---

## Database Setup

### Step 1: Create PostgreSQL Database

Open PostgreSQL command line (psql) or pgAdmin and run:

```sql
-- Create database if not exists
CREATE DATABASE register_form;

-- Connect to the database
\c register_form
```

### Step 2: Run Schema Script

Navigate to the server folder and run the schema script:

```bash
cd server
psql -U postgres -d register_form -f schema.sql
```

**On Windows (if using psql):**
```bash
psql -U postgres -d register_form -f schema.sql
```

**On macOS/Linux:**
```bash
psql -U postgres -d register_form -f schema.sql
```

### Step 3: Verify Tables

```sql
-- Connect to register_form database
\c register_form

-- List all tables
\dt

-- Verify user_login table
\d user_login

-- Verify hostel_registration table
\d hostel_registration
```

You should see two tables:
- ✅ `user_login`
- ✅ `hostel_registration`

---

## Backend Setup

### Step 1: Navigate to Server Directory

```bash
cd server
```

### Step 2: Install Dependencies

```bash
npm install
```

Expected packages:
- express
- pg
- jsonwebtoken
- bcryptjs
- cors
- dotenv
- joi

### Step 3: Configure Environment Variables

The `.env` file is already created. Update it with your PostgreSQL credentials:

```env
PORT=5000
NODE_ENV=development

# Database Configuration
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=your_postgres_password
DB_NAME=register_form

# JWT Configuration
JWT_SECRET=your_jwt_secret_key_change_this_in_production_make_it_long_and_random
JWT_EXPIRY=7d

# CORS Configuration
FRONTEND_URL=http://localhost:5173
```

### Step 4: Start Backend Server

```bash
npm run dev
```

Expected output:
```
✓ Database connected successfully
🚀 Server running on http://localhost:5000
📁 Environment: development
🔌 Database: register_form
```

✅ Backend is running!

---

## Frontend Setup

### Step 1: Navigate to Client Directory

From the root directory:
```bash
cd client
```

### Step 2: Install Dependencies

```bash
npm install
```

Expected packages:
- react
- react-dom
- react-router-dom
- axios
- framer-motion
- react-toastify

### Step 3: Configure Environment Variables

The `.env` file is already created. The default is:

```env
VITE_API_URL=http://localhost:5000/api
```

Change if your backend runs on a different port.

### Step 4: Start Frontend Development Server

```bash
npm run dev
```

Expected output:
```
  VITE v8.0.12 ready in 123 ms

  ➜  Local:   http://localhost:5173/
  ➜  press h to show help
```

✅ Frontend is running!

---

## Running the Application

### Terminal Setup (Recommended)

**Terminal 1 - Backend:**
```bash
cd server
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd client
npm run dev
```

### Open in Browser

Navigate to: **http://localhost:5173**

---

## API Documentation

### Base URL
```
http://localhost:5000/api
```

### Authentication Endpoints

#### 1. Login
```
POST /auth/login
Content-Type: application/json

Request:
{
  "email": "user@example.com",
  "password": "password123"
}

Response:
{
  "success": true,
  "message": "Login successful",
  "token": "eyJhbGc...",
  "user": {
    "id": 1,
    "name": "John Doe",
    "email": "user@example.com"
  }
}
```

#### 2. Register
```
POST /auth/register
Content-Type: application/json

Request:
{
  "name": "John Doe",
  "email": "user@example.com",
  "password": "password123",
  "confirmPassword": "password123"
}

Response:
{
  "success": true,
  "message": "User registered successfully",
  "user": {
    "id": 1,
    "name": "John Doe",
    "email": "user@example.com"
  }
}
```

### Hostel Endpoints

#### 3. Register Hostel (Protected)
```
POST /hostel/register
Authorization: Bearer {token}
Content-Type: application/json

Request:
{
  "hostelName": "Green Hostel",
  "hostelType": "Boys",
  "ownerName": "Ram Kumar",
  "contactNumber": "9876543210",
  "email": "owner@hostel.com",
  "address": "123 Main St",
  "city": "Mumbai",
  "state": "Maharashtra",
  "pincode": "400001",
  "totalRooms": 20,
  "availableRooms": 5,
  "roomType": "Single,Double,Triple",
  "rentAmount": 5000,
  "securityDeposit": 10000,
  "wifi": true,
  "foodAvailable": true,
  "parking": false,
  "laundry": true,
  "powerBackup": true,
  "cctv": true,
  "security": true,
  "description": "Best hostel in Mumbai",
  "imagePath": "https://example.com/image.jpg"
}

Response:
{
  "success": true,
  "message": "Hostel registered successfully",
  "hostel": {
    "id": 1,
    "user_id": 1,
    "hostel_name": "Green Hostel",
    ...
  }
}
```

#### 4. Get All Hostels
```
GET /hostel/all?page=1&limit=10

Response:
{
  "success": true,
  "data": [
    {
      "id": 1,
      "hostel_name": "Green Hostel",
      ...
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "totalCount": 25,
    "totalPages": 3
  }
}
```

#### 5. Get Hostel by ID
```
GET /hostel/:id

Response:
{
  "success": true,
  "hostel": {
    "id": 1,
    "hostel_name": "Green Hostel",
    ...
  }
}
```

#### 6. Search Hostels
```
GET /hostel/search?q=Green&page=1&limit=10

Response:
{
  "success": true,
  "data": [...]
}
```

#### 7. Filter Hostels
```
GET /hostel/filter?city=Mumbai&hostelType=Boys&minRent=5000&maxRent=10000&wifi=true

Response:
{
  "success": true,
  "data": [...]
}
```

#### 8. Update Hostel (Protected)
```
PUT /hostel/:id
Authorization: Bearer {token}
Content-Type: application/json

Request: (same structure as register)
```

#### 9. Delete Hostel (Protected)
```
DELETE /hostel/:id
Authorization: Bearer {token}
```

---

## Features

### ✅ Implemented Features

#### Authentication
- ✓ User Registration
- ✓ User Login
- ✓ JWT Token-based Authentication
- ✓ Password Hashing with bcryptjs
- ✓ Protected Routes
- ✓ Logout Functionality
- ✓ Session Persistence

#### Hostel Management
- ✓ Register Hostel with Multi-step Form
- ✓ View All Hostels
- ✓ View Hostel Details
- ✓ Update Hostel Information
- ✓ Delete Hostel
- ✓ Search Hostels
- ✓ Filter Hostels by City, Type, Price, Facilities

#### UI/UX
- ✓ Modern Glassmorphism Design
- ✓ Gradient Backgrounds
- ✓ Smooth Animations (Framer Motion)
- ✓ Responsive Design
- ✓ Form Validation with Error Messages
- ✓ Toast Notifications
- ✓ Loading Spinners
- ✓ Professional Admin Dashboard

#### Backend
- ✓ RESTful API Architecture
- ✓ Input Validation with Joi
- ✓ Error Handling Middleware
- ✓ CORS Configuration
- ✓ Database Connection Pooling
- ✓ SQL Indexes for Performance
- ✓ Automatic Timestamp Updates

---

## Project Structure

```
sarath-project1/
├── client/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── HostelForm.jsx
│   │   │   ├── HostelList.jsx
│   │   │   ├── HostelDetails.jsx
│   │   │   └── *.css (styling)
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── ProtectedRoute.jsx
│   │   │   └── *.css
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   ├── api/
│   │   │   └── authApi.js
│   │   ├── routes/
│   │   │   └── AppRoutes.jsx
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── .env
│   ├── .env.example
│   └── package.json
│
├── server/
│   ├── config/
│   │   └── db.js
│   ├── models/
│   │   ├── userModel.js
│   │   └── hostelModel.js
│   ├── controllers/
│   │   ├── authController.js
│   │   └── hostelController.js
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   └── validationMiddleware.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── hostelRoutes.js
│   ├── schema.sql
│   ├── server.js
│   ├── .env
│   ├── .env.example
│   └── package.json
```

---

## Troubleshooting

### Issue: Database Connection Failed

**Solution:**
1. Verify PostgreSQL is running: `psql --version`
2. Check .env credentials match your PostgreSQL setup
3. Ensure database `register_form` exists
4. Check tables: `psql -U postgres -d register_form -c "\dt"`

### Issue: Port Already in Use

**Solution:**
```bash
# Kill process on port 5000 (backend)
# On Windows:
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# On macOS/Linux:
lsof -ti:5000 | xargs kill -9

# Kill process on port 5173 (frontend)
# On Windows:
netstat -ano | findstr :5173
taskkill /PID <PID> /F

# On macOS/Linux:
lsof -ti:5173 | xargs kill -9
```

### Issue: Module Not Found

**Solution:**
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Issue: CORS Errors

**Solution:**
- Verify FRONTEND_URL in server/.env matches your frontend URL
- Restart backend server after .env changes

---

## Testing the Application

### Test Data

You can use the following test credentials after registration:

**Test User:**
- Email: `test@example.com`
- Password: `Test123`

### Authentication Flow

1. Go to http://localhost:5173
2. Click "Sign up here" → Register an account
3. After registration, click "Sign in" → Login
4. After login, you'll see the Dashboard
5. Click "Register Hostel" to add a new hostel
6. Fill out the multi-step form
7. Submit to register hostel
8. View all hostels by clicking "Browse Hostels"

---

## Production Build

### Frontend

```bash
cd client
npm run build
```

Creates optimized build in `client/dist/`

### Backend

```bash
# Update .env for production
NODE_ENV=production
DB_PASSWORD=your_secure_password
JWT_SECRET=your_very_long_random_secret_key
```

---

## Common Commands

```bash
# Start both frontend and backend
# Terminal 1
cd server && npm run dev

# Terminal 2
cd client && npm run dev

# Database
psql -U postgres -d register_form -f schema.sql

# Install dependencies
npm install

# Lint frontend
cd client && npm run lint
```

---

## Support & Documentation

- [React Documentation](https://react.dev/)
- [Express Documentation](https://expressjs.com/)
- [PostgreSQL Documentation](https://www.postgresql.org/docs/)
- [JWT Documentation](https://jwt.io/)
- [Framer Motion](https://www.framer.com/motion/)

---

## Next Steps (Future Enhancements)

- [ ] Image upload functionality
- [ ] Email verification
- [ ] Two-factor authentication
- [ ] Admin dashboard
- [ ] Hostel booking system
- [ ] Payment integration
- [ ] Reviews and ratings
- [ ] Messaging system
- [ ] Mobile app
- [ ] Analytics dashboard

---

## License

MIT License - Feel free to use this project for learning and development.

---

**Happy Coding! 🚀**
