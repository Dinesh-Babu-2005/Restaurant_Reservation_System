# Restaurant Reservation System - MERN Stack

A full-featured restaurant reservation system built with MongoDB, Express, React, and Node.js.

## Features

### User Features
- Browse restaurants with gallery view
- View restaurant details (menu, tables, party halls)
- Reserve tables with date/time selection
- Order food with shopping cart
- Book party halls for events
- Payment simulation with receipt generation
- View booking history

### Admin Features
- Dashboard with statistics
- Manage restaurants, tables, menu items, and halls
- View and update reservation statuses
- View and manage orders
- Payment tracking

## Tech Stack

**Frontend:**
- React 18
- React Router DOM
- Tailwind CSS
- Axios
- Lucide React (icons)

**Backend:**
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT Authentication
- Multer (file uploads)
- PDFKit (receipt generation)
- bcryptjs (password hashing)

## Installation

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (running locally on default port 27017)

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables:
   - Copy `.env` file and update if needed
   - Default MongoDB URI: `mongodb://localhost:27017/restaurant_reservation`
   - JWT_SECRET should be changed in production

4. Start the backend server:
```bash
npm start
```

Backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to project root:
```bash
cd ..
```

2. Install frontend dependencies (if not already done):
```bash
npm install
```

3. Create `.env` file in root:
```
VITE_API_URL=http://localhost:5000/api
```

4. Start the frontend development server:
```bash
npm run dev
```

Frontend will run on `http://localhost:5173`

## Default Admin Account

You'll need to create an admin account manually in MongoDB or register a user and update their role to 'admin' in the database.

## API Endpoints

### Authentication
- POST `/api/auth/register` - Register new user
- POST `/api/auth/login` - User login
- GET `/api/auth/profile` - Get user profile (protected)

### Restaurants
- GET `/api/restaurants` - Get all restaurants
- GET `/api/restaurants/:id` - Get restaurant by ID
- GET `/api/restaurants/:id/details` - Get full restaurant details (tables, menu, halls)
- POST `/api/restaurants` - Create restaurant (admin only)
- PUT `/api/restaurants/:id` - Update restaurant (admin only)
- DELETE `/api/restaurants/:id` - Delete restaurant (admin only)

### Tables
- GET `/api/tables/restaurant/:restaurantId` - Get tables by restaurant
- POST `/api/tables` - Create table (admin only)
- PUT `/api/tables/:id` - Update table (admin only)
- DELETE `/api/tables/:id` - Delete table (admin only)

### Menu
- GET `/api/menu/restaurant/:restaurantId` - Get menu by restaurant
- POST `/api/menu` - Create menu item (admin only)
- PUT `/api/menu/:id` - Update menu item (admin only)
- DELETE `/api/menu/:id` - Delete menu item (admin only)

### Halls
- GET `/api/halls/restaurant/:restaurantId` - Get halls by restaurant
- POST `/api/halls` - Create hall (admin only)
- PUT `/api/halls/:id` - Update hall (admin only)
- DELETE `/api/halls/:id` - Delete hall (admin only)

### Reservations
- POST `/api/reservations` - Create reservation (protected)
- GET `/api/reservations/user` - Get user reservations (protected)
- GET `/api/reservations/all` - Get all reservations (admin only)
- GET `/api/reservations/:id` - Get reservation by ID (protected)
- PUT `/api/reservations/:id` - Update reservation status (admin only)

### Orders
- POST `/api/orders` - Create order (protected)
- GET `/api/orders/user` - Get user orders (protected)
- GET `/api/orders/all` - Get all orders (admin only)
- GET `/api/orders/:id` - Get order by ID (protected)
- PUT `/api/orders/:id` - Update order status (admin only)

### Hall Bookings
- POST `/api/hall-bookings` - Create hall booking (protected)
- GET `/api/hall-bookings/user` - Get user hall bookings (protected)
- GET `/api/hall-bookings/all` - Get all hall bookings (admin only)
- GET `/api/hall-bookings/:id` - Get hall booking by ID (protected)
- PUT `/api/hall-bookings/:id` - Update hall booking status (admin only)

### Payments
- POST `/api/payments` - Create payment (protected)
- POST `/api/payments/receipt` - Generate PDF receipt (protected)
- GET `/api/payments/receipt/:filename` - Download receipt
- GET `/api/payments/user` - Get user payments (protected)
- GET `/api/payments/all` - Get all payments (admin only)

## Project Structure

```
restaurant-reservation-system/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── restaurantController.js
│   │   ├── tableController.js
│   │   ├── menuController.js
│   │   ├── hallController.js
│   │   ├── reservationController.js
│   │   ├── orderController.js
│   │   ├── hallBookingController.js
│   │   └── paymentController.js
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   ├── errorHandler.js
│   │   └── upload.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Restaurant.js
│   │   ├── Table.js
│   │   ├── Menu.js
│   │   ├── Hall.js
│   │   ├── Reservation.js
│   │   ├── Order.js
│   │   ├── HallBooking.js
│   │   └── Payment.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── restaurant.js
│   │   ├── table.js
│   │   ├── menu.js
│   │   ├── hall.js
│   │   ├── reservation.js
│   │   ├── order.js
│   │   ├── hallBooking.js
│   │   └── payment.js
│   ├── uploads/
│   ├── receipts/
│   ├── .env
│   ├── package.json
│   └── server.js
├── src/
│   ├── api/
│   │   └── axios.js
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── RestaurantCard.jsx
│   │   ├── ProtectedRoute.jsx
│   │   ├── ReservationModal.jsx
│   │   └── HallBookingModal.jsx
│   ├── context/
│   │   ├── AuthContext.jsx
│   │   └── CartContext.jsx
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   ├── RestaurantDetail.jsx
│   │   ├── Cart.jsx
│   │   ├── MyBookings.jsx
│   │   └── Admin.jsx
│   ├── App.jsx
│   └── main.jsx
├── .env
├── package.json
└── README.md
```

## Usage Flow

### User Workflow
1. Register/Login
2. Browse restaurants
3. Select a restaurant
4. Choose action:
   - Reserve a table (select date, time, guests)
   - Order food (add to cart, checkout)
   - Book a party hall (select date, event type, guests)
5. Complete payment
6. View bookings in "My Bookings"

### Admin Workflow
1. Login with admin credentials
2. Access admin dashboard
3. View statistics and recent bookings
4. Manage reservations and orders (update statuses)
5. Add/edit restaurants, tables, menu items, and halls

## Development Notes

- Images are uploaded to `backend/uploads` directory
- Receipts are generated in `backend/receipts` directory
- JWT tokens expire in 30 days
- All protected routes require valid JWT token
- Admin routes additionally check for admin role
- Payment is simulated (no real payment gateway)

## Future Enhancements

- Real payment gateway integration (Stripe, PayPal)
- Email notifications for bookings
- SMS reminders
- Rating and review system
- Search filters (cuisine, rating, price)
- Restaurant owner role (separate from admin)
- Real-time table availability
- Multiple image uploads per item
- Advanced admin features (full CRUD UI)

## License

MIT
