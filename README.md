# Movie Booking System

A full-stack web application for movie booking built with Spring Boot, MongoDB, and React.

## 🎯 Features

### Core Functionality
- **User Authentication & Authorization** - JWT-based authentication with role-based access control
- **Movie Management** - CRUD operations for movies with Cloudinary image upload
- **Showtime Management** - Schedule and manage movie showtimes
- **Seat Selection & Booking** - Real-time seat availability and booking system
- **Payment Simulation** - Simulated payment processing with test card patterns
- **Ticket Generation** - QR code tickets generated after successful payment
- **Admin Dashboard** - Comprehensive admin panel with reports and analytics

### Technology Stack

#### Backend
- **Spring Boot 3.x** - Main framework
- **MongoDB** - Database with Spring Data MongoDB
- **Spring Security 6.x** - Authentication and authorization
- **JWT** - Token-based authentication
- **Cloudinary** - Image upload and management
- **QRGen** - QR code generation for tickets
- **Maven** - Build tool

#### Frontend
- **React 18** - Frontend framework
- **Material-UI (MUI)** - UI component library
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **Vite** - Build tool and dev server

## 🚀 Getting Started

### Prerequisites
- Java 17 or higher
- Node.js 16 or higher
- MongoDB Atlas account (or local MongoDB)
- Cloudinary account

### Backend Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd movie-booking-system
   ```

2. **Configure application properties**
   Update `src/main/resources/application.yml`:
   ```yaml
   spring:
     data:
       mongodb:
         uri: mongodb+srv://your-username:your-password@cluster.mongodb.net/moviebooking
   
   cloudinary:
     cloud-name: your-cloud-name
     api-key: your-api-key
     api-secret: your-api-secret
   ```

3. **Run the backend**
   ```bash
   ./mvnw spring-boot:run
   ```
   The backend will start on `http://localhost:8080`

### Frontend Setup

1. **Navigate to frontend directory**
   ```bash
   cd frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```
   The frontend will start on `http://localhost:5173`

## 📊 Database Configuration

The application uses MongoDB Atlas with the following connection:
- **URI**: `mongodb+srv://kavindujayasinghesecondary_db_user:Kavindu@123@cluster0.tjydxot.mongodb.net/moviebooking`
- **Database**: `moviebooking`

### Collections
- `users` - User accounts and authentication
- `movies` - Movie information and metadata
- `showtimes` - Movie screening schedules
- `bookings` - User bookings and seat reservations
- `payments` - Payment records and transactions
- `tickets` - Generated tickets with QR codes

## 🔐 Authentication

### Demo Accounts
- **Admin**: `admin@moviebooking.com` / `admin123`
- **Customer**: `customer@moviebooking.com` / `customer123`

### API Endpoints

#### Authentication
- `POST /api/auth/signin` - User login
- `POST /api/auth/signup` - User registration

#### Movies (Public)
- `GET /api/movies` - Get all movies
- `GET /api/movies/{id}` - Get movie details
- `GET /api/movies/{id}/showtimes` - Get movie showtimes

#### Bookings (Authenticated)
- `GET /api/bookings/my-bookings` - Get user bookings
- `POST /api/bookings` - Create new booking
- `POST /api/bookings/{id}/pay` - Process payment
- `GET /api/bookings/{id}/ticket` - Get ticket

#### Admin (Admin Only)
- `POST /api/admin/movies` - Create movie
- `PUT /api/admin/movies/{id}` - Update movie
- `DELETE /api/admin/movies/{id}` - Delete movie
- `GET /api/admin/reports/sales` - Sales report
- `GET /api/admin/reports/occupancy` - Occupancy report

## 💳 Payment Simulation

The system simulates payment processing:
- **Success**: Card numbers starting with '4' (Visa) or '5' (Mastercard)
- **Failure**: All other card numbers

### Test Cards
- **Success**: `4111111111111111`, `5555555555554444`
- **Failure**: `3111111111111111`, `6111111111111111`

## 🎫 Features Overview

### User Features
1. **Browse Movies** - View all available movies with details
2. **Search & Filter** - Search movies by title, genre, or director
3. **View Showtimes** - See available showtimes for each movie
4. **Seat Selection** - Interactive seat selection with real-time availability
5. **Secure Booking** - JWT-authenticated booking process
6. **Payment Processing** - Simulated payment with validation
7. **Digital Tickets** - QR code tickets for confirmed bookings
8. **Profile Management** - Update personal information

### Admin Features
1. **Movie Management** - Add, edit, delete movies with image upload
2. **Showtime Management** - Schedule and manage movie showtimes
3. **Sales Reports** - Revenue and booking analytics
4. **Occupancy Reports** - Theater utilization statistics
5. **User Management** - View and manage user accounts

## 🏗️ Architecture

### Backend Architecture
```
Controllers -> Services -> Repositories -> MongoDB
     |
Security (JWT) -> Authentication & Authorization
     |
External Services (Cloudinary, QR Generation)
```

### Frontend Architecture
```
App.jsx (Router) -> Pages -> Components
     |
AuthContext (Global State) -> API Services (Axios)
     |
Material-UI Components -> Responsive Design
```

## 🔧 Development

### Backend Development
- **IDE**: IntelliJ IDEA or Eclipse
- **Java Version**: 17+
- **Build Tool**: Maven
- **Testing**: JUnit 5, Spring Boot Test

### Frontend Development
- **IDE**: VS Code
- **Node Version**: 16+
- **Package Manager**: npm
- **Dev Server**: Vite

## 📱 Responsive Design

The application is fully responsive and works on:
- Desktop computers
- Tablets
- Mobile phones

## 🚀 Deployment

### Backend Deployment
1. Build the JAR file: `./mvnw clean package`
2. Deploy to cloud platform (Heroku, AWS, etc.)
3. Set environment variables for database and Cloudinary

### Frontend Deployment
1. Build the production bundle: `npm run build`
2. Deploy to static hosting (Netlify, Vercel, etc.)
3. Update API base URL for production

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Contact the development team

---

**Built with ❤️ using Spring Boot and React**
