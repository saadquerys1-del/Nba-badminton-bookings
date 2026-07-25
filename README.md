# NBA Badminton Booking System

## 🎾 Project Overview

Nitesh Badminton Academy's premium court booking platform with real-time availability, secure payments, and admin management.

## 📁 Project Structure

```
badminton-booking/
├── frontend/                 # React + Vite frontend
│   ├── src/
│   │   ├── components/      # Reusable components
│   │   ├── pages/          # Page components
│   │   ├── store/          # Zustand state management
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── postcss.config.js
│
├── backend/                  # Express.js backend
│   ├── models/             # MongoDB schemas
│   ├── routes/             # API endpoints
│   ├── server.js           # Express app
│   └── package.json
│
└── README.md
```

## 🚀 Features

✅ **Court Booking**
- Select date, court, and hourly slots
- Real-time availability
- Multi-slot booking support

✅ **Payment Integration**
- UPI, Google Pay, PhonePe, Paytm support
- Payment screenshot verification
- Secure transaction handling

✅ **Equipment Rental**
- Badminton racquets
- Shuttlecock packs
- Bundle options

✅ **User Management**
- Registration & Login
- User profile management
- Booking history

✅ **Admin Dashboard**
- Booking management
- Revenue analytics
- Court utilization stats
- Payment verification

✅ **Premium UI/UX**
- Glassmorphism design
- Dark theme with neon accents
- Smooth animations with Framer Motion
- Responsive mobile design

## 🛠️ Tech Stack

### Frontend
- React 18
- Vite
- Tailwind CSS
- Framer Motion
- Zustand (State Management)
- React Router DOM
- Axios

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- Bcrypt (Password hashing)

## 📋 Installation & Setup

### Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

### Backend Setup
```bash
cd backend
npm install
npm run dev
```

## 🔗 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login

### Bookings
- `POST /api/bookings` - Create booking
- `GET /api/bookings` - Get all bookings
- `GET /api/bookings/user/:userId` - Get user bookings
- `PATCH /api/bookings/:id` - Update booking status
- `DELETE /api/bookings/:id` - Cancel booking

### Payments
- `POST /api/payments/verify` - Verify payment
- `GET /api/payments/:bookingId` - Get payment details

### Admin
- `GET /api/admin/stats` - Get dashboard stats
- `GET /api/admin/bookings` - Get all bookings
- `GET /api/admin/courts/analytics` - Court analytics
- `POST /api/admin/verify-payment/:bookingId` - Verify payment

## 🎨 Design System

### Colors
- Primary: `#000000` (Black)
- Secondary: `#FFFFFF` (White)
- Accent: `#00D9FF` (Cyan)
- Dark: `#0a0e27` (Dark Blue)

### Typography
- Font: Poppins (Regular), Bebas Neue (Headings)

### Components
- Glass effect cards with blur effect
- Glow text and shadow effects
- Smooth transitions and animations

## 📸 Screenshots

### Home Page
- Hero section with CTA
- Features showcase
- About section
- Testimonials

### Booking Page
- Multi-step form
- Court & slot selection
- Equipment rental options
- Order summary

### Admin Dashboard
- Real-time statistics
- Booking management table
- Court analytics
- Revenue tracking

## 🔐 Security

- JWT-based authentication
- Bcrypt password hashing
- CORS protection
- Input validation
- Payment screenshot verification

## 📞 Contact & Support

**Nitesh Badminton Academy**
- 📍 Old Viva College, Vartak Ward, Virar West, Mumbai
- 📱 9226006923
- 📧 saadquerys1@gmail.com

## 📝 License

All rights reserved © 2024 Nitesh Badminton Academy

---

**Built with ❤️ for badminton enthusiasts**
