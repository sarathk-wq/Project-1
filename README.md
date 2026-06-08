# 🏨 Hostel Registration System

A modern, full-stack web application for registering and managing hostels with user authentication and comprehensive hostel management features.

## ⚡ Quick Start

```bash
# Install backend dependencies
cd server
npm install
npm run dev

# In another terminal, install frontend dependencies
cd client
npm install
npm run dev

# Access the application at http://localhost:5173
```

## 🎯 Key Features

### Authentication
- User registration and login
- JWT-based authentication
- Password hashing with bcryptjs
- Protected routes
- Session persistence

### Hostel Management
- Multi-step hostel registration form
- Browse all available hostels
- View detailed hostel information
- Search and filter hostels
- Update hostel information
- Delete hostel listings

### User Interface
- Modern glassmorphism design
- Smooth animations and transitions
- Responsive design (mobile-friendly)
- Real-time form validation
- Toast notifications
- Professional dashboard

### Backend
- RESTful API architecture
- Input validation with Joi
- Comprehensive error handling
- CORS support
- Database connection pooling

## 🛠️ Tech Stack

### Frontend
- **React 19** - UI library
- **Vite** - Build tool
- **React Router v7** - Navigation
- **Axios** - HTTP client
- **Framer Motion** - Animations
- **React Toastify** - Notifications

### Backend
- **Node.js & Express** - Server framework
- **PostgreSQL** - Database
- **JWT** - Authentication
- **Bcryptjs** - Password hashing
- **Joi** - Data validation

## 📁 Project Structure

```
sarath-project1/
├── client/                 # React frontend
│   ├── src/
│   │   ├── pages/         # Page components
│   │   ├── components/    # Reusable components
│   │   ├── context/       # React context (Auth)
│   │   ├── api/          # API integration
│   │   └── routes/       # Route configuration
│   └── package.json
│
├── server/                # Express backend
│   ├── config/           # Database config
│   ├── models/           # Database models
│   ├── controllers/      # Business logic
│   ├── middleware/       # Custom middleware
│   ├── routes/          # API routes
│   ├── schema.sql       # Database schema
│   └── package.json
│
└── SETUP_GUIDE.md        # Detailed setup instructions
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v14+)
- PostgreSQL (v12+)
- Git

### Installation Steps

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd sarath-project1
   ```

2. **Setup Database**
   ```bash
   # Create database in PostgreSQL
   createdb register_form
   
   # Run schema script
   cd server
   psql -U postgres -d register_form -f schema.sql
   ```

3. **Setup Backend**
   ```bash
   cd server
   npm install
   
   # Configure .env file with your database credentials
   # PORT=5000
   # DB_HOST=localhost
   # DB_USER=postgres
   # DB_PASSWORD=your_password
   # DB_NAME=register_form
   
   npm run dev
   ```

4. **Setup Frontend**
   ```bash
   cd client
   npm install
   npm run dev
   ```

5. **Access Application**
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:5000/api

## 📚 API Documentation

### Authentication

#### Register
```
POST /api/auth/register
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "confirmPassword": "password123"
}
```

#### Login
```
POST /api/auth/login
{
  "email": "john@example.com",
  "password": "password123"
}
```

### Hostels

#### Get All Hostels
```
GET /api/hostel/all?page=1&limit=10
```

#### Get Hostel Details
```
GET /api/hostel/:id
```

#### Register Hostel (Protected)
```
POST /api/hostel/register
Authorization: Bearer {token}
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
  "description": "Best hostel in Mumbai"
}
```

#### Search Hostels
```
GET /api/hostel/search?q=Green
```

#### Filter Hostels
```
GET /api/hostel/filter?city=Mumbai&hostelType=Boys&wifi=true
```

#### Update Hostel (Protected)
```
PUT /api/hostel/:id
Authorization: Bearer {token}
```

#### Delete Hostel (Protected)
```
DELETE /api/hostel/:id
Authorization: Bearer {token}
```

## 🔐 Security Features

- ✅ Password hashing with bcryptjs (10 salt rounds)
- ✅ JWT token-based authentication
- ✅ Protected API routes with middleware
- ✅ Input validation with Joi schemas
- ✅ CORS protection
- ✅ Secure password requirements

## 📱 Responsive Design

The application is fully responsive and works seamlessly on:
- Desktop (1920px and above)
- Tablet (768px - 1024px)
- Mobile (320px - 767px)

## 🎨 UI/UX Features

- Gradient backgrounds and glassmorphism effects
- Smooth page transitions
- Loading spinners for better UX
- Form validation with error messages
- Toast notifications for feedback
- Intuitive navigation
- Professional color scheme

## 📊 Database Schema

### Users Table
- id, name, email, password, created_at, updated_at

### Hostels Table
- Complete hostel information
- Facilities checklist
- Location details
- Pricing information
- Automatic timestamps

## 🚨 Error Handling

- Comprehensive validation
- Meaningful error messages
- Proper HTTP status codes
- Database error handling
- Network error handling

## 📝 Form Validation

All forms include:
- Email format validation
- Phone number validation (10 digits)
- Pincode validation (6 digits)
- Password strength requirements
- Confirm password matching
- Required field validation

## 🔄 Future Enhancements

- [ ] Image upload and gallery
- [ ] Email verification
- [ ] Two-factor authentication
- [ ] Admin dashboard
- [ ] Hostel booking system
- [ ] Payment integration
- [ ] Reviews and ratings
- [ ] Messaging system
- [ ] Mobile app (React Native)
- [ ] Analytics dashboard

## 📞 Support

For issues or questions:
1. Check SETUP_GUIDE.md for detailed instructions
2. Review API documentation above
3. Check browser console for frontend errors
4. Check server logs for backend errors

## 📄 License

MIT License - Feel free to use for learning and development

## 👨‍💻 Development

### Running Tests (if applicable)
```bash
npm test
```

### Linting
```bash
# Frontend
cd client && npm run lint

# Backend (if configured)
cd server && npm run lint
```

### Building for Production
```bash
# Frontend
cd client && npm run build

# Backend runs directly with npm start
cd server && npm start
```

---

**Built with ❤️ for learning and development**

**Happy Coding! 🚀**
