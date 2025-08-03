# Café Fausse - Restaurant Reservation System

A modern web application for managing restaurant reservations with a React frontend and Flask backend.

## Features

- ✨ Beautiful, responsive reservation form
- 🔒 Secure backend with input validation
- 📅 Real-time availability checking
- 📱 Mobile-friendly design
- 🎨 Modern UI with smooth animations
- 🗄️ SQLite database for development (PostgreSQL for production)

## Project Structure

```
cafe-fausse/
├── backend/
│   ├── app.py              # Flask application
│   ├── database.py         # Database configuration
│   ├── models.py           # Database models
│   ├── requirements.txt    # Python dependencies
│   ├── setup.py           # Setup script
│   └── routes/
│       └── reservations.py # Reservation API endpoints
├── frontend/
│   ├── package.json
│   ├── public/
│   └── src/
│       ├── App.jsx
│       ├── index.js
│       └── components/
│           ├── About.jsx
│           ├── Gallery.jsx
│           ├── Home.jsx
│           ├── Menu.jsx
│           ├── Newsletter.jsx
│           └── Reservations.jsx
└── README.md
```

## Quick Start

### Backend Setup

1. **Navigate to the backend directory:**
   ```bash
   cd backend
   ```

2. **Run the setup script:**
   ```bash
   python setup.py
   ```

3. **Configure your database:**
   - The system uses SQLite by default for development
   - For production, update the `DATABASE_URL` in `.env` to use PostgreSQL

4. **Start the backend server:**
   ```bash
   python app.py
   ```
   The API will be available at `http://localhost:5000`

### Frontend Setup

1. **Navigate to the frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm start
   ```
   The frontend will be available at `http://localhost:3000`

## API Endpoints

### POST /api/reserve
Create a new reservation.

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "(555) 123-4567",
  "time_slot": "2024-01-15T19:00:00",
  "guests": 4
}
```

**Response:**
```json
{
  "status": "success",
  "message": "Reservation confirmed!",
  "table": 15,
  "reservation_time": "2024-01-15T19:00:00"
}
```

### GET /api/reservations
Get all reservations (for admin purposes).

## Database Schema

### Customer Table
- `id` (Primary Key)
- `name` (String, required)
- `email` (String, required, unique)
- `phone` (String, optional)
- `newsletter` (Boolean, default: false)

### Reservation Table
- `id` (Primary Key)
- `customer_id` (Foreign Key to Customer)
- `time_slot` (String, required)
- `table_number` (Integer)

## Features

### Backend Features
- ✅ Input validation and sanitization
- ✅ Email format validation
- ✅ Duplicate reservation prevention
- ✅ Future date validation
- ✅ Error handling with proper HTTP status codes
- ✅ Database transaction management
- ✅ CORS support for frontend integration

### Frontend Features
- ✅ Responsive design
- ✅ Form validation
- ✅ Loading states
- ✅ Success/error messaging
- ✅ Modern UI with animations
- ✅ Accessible form elements
- ✅ Mobile-friendly layout

## Configuration

### Environment Variables
Create a `.env` file in the backend directory:

```env
DATABASE_URL=postgresql://username:password@localhost:5432/cafe_fausse
SECRET_KEY=your-secret-key-change-this-in-production
FLASK_ENV=development
```

### Database Setup
**Development (SQLite):**
- SQLite is used by default and requires no setup
- Database file will be created automatically as `cafe_fausse.db`

**Production (PostgreSQL):**
1. Install PostgreSQL
2. Create a database named `cafe_fausse`
3. Update the `DATABASE_URL` in your `.env` file
4. Run the setup script to create tables

## Development

### Backend Development
- The Flask app uses SQLAlchemy for database operations
- Blueprint pattern for route organization
- Environment-based configuration
- Debug mode enabled for development

### Frontend Development
- React with functional components and hooks
- CSS modules for styling
- Responsive design with CSS Grid and Flexbox
- Form handling with controlled components

## Troubleshooting

### Common Issues

1. **Database Connection Error**
   - Ensure PostgreSQL is running
   - Check your database credentials in `.env`
   - Verify the database exists

2. **CORS Errors**
   - The backend has CORS enabled for development
   - Check that the frontend is running on the correct port

3. **Port Already in Use**
   - Change the port in `app.py` or kill the process using the port

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.
