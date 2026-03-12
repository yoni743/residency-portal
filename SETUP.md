# Residency Student Support Portal - Setup Instructions

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or cloud instance)
- npm or yarn

## Environment Setup

### 1. Clone the Repository
```bash
git clone <repository-url>
cd Survey
```

### 2. Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create environment file:
```bash
cp .env.example .env
```

4. Update `.env` with your configuration:
```
MONGODB_URI=mongodb+srv://admin:admin@survey1.magdygj.mongodb.net/?appName=Survey1
JWT_SECRET=mysecretkey
PORT=5000
NODE_ENV=development
```

### 3. Frontend Setup

1. Navigate to the frontend directory:
```bash
cd ../frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create environment file (optional):
```bash
echo "REACT_APP_API_URL=http://localhost:5000/api" > .env
```

## Running the Application

### Option 1: Using Startup Scripts

**Windows:**
```bash
start.bat
```

**Linux/Mac:**
```bash
chmod +x start.sh
./start.sh
```

### Option 2: Manual Start

1. Start Backend:
```bash
cd backend
npm start
```

2. Start Frontend (in new terminal):
```bash
cd frontend
npm start
```

## Access Points

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000
- **API Health Check**: http://localhost:5000/api/health

## Initial Setup

### Create Admin Account

1. Start the application
2. Use a tool like Postman or curl to create an admin:

```bash
curl -X POST http://localhost:5000/api/auth/create-admin \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Admin User",
    "email": "admin@example.com",
    "password": "adminpassword"
  }'
```

### Default Routes

- **Student Login**: http://localhost:3000/login
- **Student Registration**: http://localhost:3000/register
- **Admin Login**: http://localhost:3000/admin-login

## Features

### Student Features
- Registration and login
- One-time onboarding survey
- Profile management
- View submitted answers
- Messaging with admin

### Admin Features
- Student management
- View survey responses
- Search and filter students
- Statistics and analytics
- Messaging with students

## Database Collections

The application creates the following MongoDB collections:

- `users` - User accounts and profiles
- `onboardinganswers` - Survey responses
- `messages` - Communication between students and admin

## Troubleshooting

### Common Issues

1. **MongoDB Connection Error**
   - Verify MongoDB URI in `.env` file
   - Ensure MongoDB is running
   - Check network connectivity

2. **Frontend Cannot Connect to Backend**
   - Verify backend is running on port 5000
   - Check CORS settings
   - Verify API URL in frontend

3. **Authentication Issues**
   - Verify JWT_SECRET is set in backend `.env`
   - Clear browser cookies/localStorage

### Development Tips

1. **Backend Development**:
   ```bash
   cd backend
   npm run dev  # Uses nodemon for auto-restart
   ```

2. **Frontend Development**:
   ```bash
   cd frontend
   npm start  # Hot reload enabled
   ```

3. **Database Management**:
   - Use MongoDB Compass for GUI management
   - Check logs for database connection issues

## Production Deployment

### Backend Production Setup

1. Set `NODE_ENV=production` in environment
2. Use a production-grade MongoDB instance
3. Implement proper SSL/TLS
4. Set up reverse proxy (nginx/Apache)

### Frontend Production Build

```bash
cd frontend
npm run build
```

The build output will be in the `build` directory, ready for deployment.

## Support

For issues or questions:
1. Check the console logs for error messages
2. Verify all environment variables are set correctly
3. Ensure all dependencies are installed
4. Check MongoDB connectivity
