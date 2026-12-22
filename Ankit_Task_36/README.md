# Task 36 — Authentication with JWT

Full-stack React + Express assignment implementing registration, login, JWT authentication and a protected route.

## Features
- Register using username and password.
- Passwords are hashed with bcryptjs before storage.
- Login validates credentials and returns a signed JWT.
- React stores the JWT in localStorage after successful login.
- Protected API route verifies `Authorization: Bearer <token>`.
- Frontend displays protected content and supports logout.
- Input validation and user-friendly error handling.

## Structure
```text
Ankit_Task36_JWT_Authentication/
├── backend/
│   ├── controllers/authController.js
│   ├── middleware/authMiddleware.js
│   ├── routes/authRoutes.js
│   ├── .env.example
│   ├── app.js
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── index.html
│   ├── package.json
│   └── src/
│       ├── main.jsx
│       ├── App.jsx
│       ├── api.js
│       └── style.css
└── README.md
```

## Setup
Use Node.js 18+.

### Backend
1. Open terminal in the project folder:
   ```bash
   cd backend
   ```
2. Copy `.env.example` to `.env` and set a long random JWT secret:
   ```env
   PORT=5000
   JWT_SECRET=replace_with_a_long_random_secret
   JWT_EXPIRES_IN=1d
   CLIENT_URL=http://localhost:5173
   ```
3. Install and start:
   ```bash
   npm install
   npm run dev
   ```

### Frontend
Open a second terminal:
```bash
cd frontend
npm install
npm run dev
```
Open the Vite URL, normally `http://localhost:5173`.

If the backend URL differs, create `frontend/.env`:
```env
VITE_API_URL=http://localhost:5000/api
```
Restart Vite after changing the environment file.

## API endpoints
| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/register` | Register a user |
| POST | `/api/login` | Validate credentials and return JWT |
| GET | `/api/protected` | Protected route requiring a valid JWT |
| GET | `/api/health` | API health check |

### Register/Login JSON body
```json
{
  "username": "ankit",
  "password": "StrongPassword123"
}
```

### Protected route header
```text
Authorization: Bearer <token>
```

## Postman testing
1. POST `http://localhost:5000/api/register` with username and password JSON.
2. POST `http://localhost:5000/api/login` with the same credentials.
3. Copy the returned token.
4. GET `http://localhost:5000/api/protected` with `Authorization: Bearer YOUR_TOKEN`.
5. Try without a token; expected status is `401 Unauthorized`.

## Important assignment note
The assignment asks to store user data in an array, so this project uses an in-memory array. User records are lost when the backend restarts. This demonstrates the requested flow but is not production persistence. Use a database for a real deployed application.

## Entry-point file responsibilities
- `backend/app.js`: Express middleware and route configuration; exports the app.
- `backend/server.js`: loads environment variables and starts the HTTP server.
- `frontend/src/main.jsx`: React entry point and stylesheet import.
- `frontend/src/App.jsx`: registration, login and protected dashboard UI.
- `frontend/src/api.js`: shared Axios API calls.
