# Task 35 — Workout Buddy (MERN CRUD + Context)

A full-stack workout tracker built with React, Context API, `useReducer`, Express, Mongoose, and MongoDB Atlas.

## Features
- Add a workout with title, load (kg), and reps.
- Fetch workouts from MongoDB, newest first.
- Delete a workout.
- Global workout state managed with React Context + `useReducer`.
- Backend validation and clear frontend error messages.
- Responsive two-column desktop layout and stacked mobile layout.

## Folder structure
```text
Ankit_Task35_Workout_Buddy/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   └── workoutController.js
│   ├── middleware/
│   │   └── errorHandler.js
│   ├── models/
│   │   └── Workout.js
│   ├── routes/
│   │   └── workoutRoutes.js
│   ├── .env.example
│   ├── app.js
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── index.html
│   ├── package.json
│   └── src/
│       ├── context/
│       │   └── WorkoutContext.jsx
│       ├── App.jsx
│       ├── main.jsx
│       ├── api.js
│       └── style.css
└── README.md
```

## 1. Configure MongoDB Atlas
1. Create/open a MongoDB Atlas cluster.
2. Create a database user and add your current IP address under Network Access.
3. Copy `backend/.env.example` to `backend/.env`.
4. Replace the placeholder `MONGODB_URI` with your Atlas connection string.

Example:
```env
PORT=5000
MONGODB_URI=mongodb+srv://USERNAME:PASSWORD@cluster0.xxxxx.mongodb.net/workout_buddy?retryWrites=true&w=majority
CLIENT_URL=http://localhost:5173
```
URL-encode special characters in your database password. Never commit or share your `.env` file.

## 2. Run the backend
Open terminal 1 in the project root:
```bash
cd backend
npm install
npm run dev
```
The API runs at `http://localhost:5000`.
Health check: `http://localhost:5000/api/health`

## 3. Run the frontend
Open terminal 2 in the project root:
```bash
cd frontend
npm install
npm run dev
```
Open the Vite URL, normally `http://localhost:5173`.

## API endpoints
| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/workouts` | Fetch all workouts, latest first |
| POST | `/api/workouts` | Create a workout |
| DELETE | `/api/workouts/:id` | Delete a workout by MongoDB ID |
| GET | `/api/health` | Check backend status |

### Example POST body
```json
{
  "title": "Chest",
  "load": 15,
  "reps": 30
}
```

## Postman testing
1. `GET http://localhost:5000/api/workouts`
2. `POST http://localhost:5000/api/workouts` with JSON body above and `Content-Type: application/json`.
3. Copy the returned `_id`, then call `DELETE http://localhost:5000/api/workouts/PASTE_ID`.

## Startup files — important
- `frontend/src/main.jsx`: React entry point. Imports React, `createRoot`, `App`, and CSS; wraps the app in `WorkoutContextProvider`.
- `frontend/src/App.jsx`: Main UI component.
- `frontend/src/context/WorkoutContext.jsx`: Context provider, reducer, and API-backed actions.
- `backend/app.js`: Configures Express middleware and routes, then exports the app.
- `backend/server.js`: Connects to MongoDB and starts listening.

The frontend and backend use separate entry points and run in separate terminals.
