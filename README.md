# JWT Login System

A simple and clean login page with JWT (JSON Web Token) authentication built with Node.js, Express, and vanilla JavaScript.

## Features

- JWT-based authentication
- Secure password hashing with bcrypt
- Clean and responsive UI
- Protected routes demonstration
- Token storage in localStorage
- Real-time error handling

## Tech Stack

- **Backend:** Node.js + Express
- **Authentication:** JWT (jsonwebtoken)
- **Password Hashing:** bcryptjs
- **Frontend:** HTML, CSS, Vanilla JavaScript

## Installation

1. Install dependencies:
```bash
npm install
```

2. Start the server:
```bash
npm start
```

3. Open your browser and navigate to:
```
http://localhost:3000
```

## Demo Credentials

- **Admin Account:**
  - Username: `admin`
  - Password: `admin123`

- **User Account:**
  - Username: `user`
  - Password: `user123`

## How It Works

### Login Flow
1. User enters username and password
2. Server validates credentials
3. If valid, server generates a JWT token
4. Token is sent to client and stored in localStorage
5. Dashboard is displayed with user information

### Protected Routes
- The `/api/protected` endpoint requires a valid JWT token
- Token must be sent in the `Authorization` header as `Bearer <token>`
- Click "Test Protected Route" to see it in action

## API Endpoints

### POST `/api/login`
Login endpoint that returns a JWT token

**Request:**
```json
{
  "username": "admin",
  "password": "admin123"
}
```

**Response:**
```json
{
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "username": "admin",
    "email": "admin@example.com"
  }
}
```

### GET `/api/protected`
Protected endpoint requiring authentication

**Headers:**
```
Authorization: Bearer <token>
```

**Response:**
```json
{
  "message": "This is protected data",
  "user": {
    "id": 1,
    "username": "admin",
    "email": "admin@example.com"
  }
}
```

## Project Structure

```
WebApp1/
├── server.js           # Express server with JWT authentication
├── package.json        # Project dependencies
├── public/             # Frontend files
│   ├── index.html      # Login page
│   ├── style.css       # Styles
│   └── app.js          # Frontend logic
└── README.md          # This file
```

## Security Notes

**For Production Use:**
- Change the `SECRET_KEY` in server.js to a strong, random value
- Use environment variables for sensitive data
- Replace in-memory user storage with a real database
- Add HTTPS
- Implement refresh tokens
- Add rate limiting
- Add input validation and sanitization

## License

ISC
