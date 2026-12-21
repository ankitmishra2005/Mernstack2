# Task 33 — MongoDB To-Do List (React + Express + MongoDB)

This project completes the To-Do List integration assignment:
- Express REST API with MongoDB/Mongoose persistence
- CRUD endpoints, search, completion filter, and priority filter
- React frontend connected to the API using Axios
- Loading states and user-facing error messages
- Responsive UI

## Project structure
```text
Ankit_Task33_MERN_Todo_MongoDB/
├── client/
│   ├── index.html
│   ├── package.json
│   └── src/
│       ├── main.jsx
│       ├── App.jsx
│       ├── api.js
│       └── style.css
└── server/
    ├── app.js
    ├── server.js
    ├── config.js
    ├── .env.example
    ├── models/Task.js
    ├── controllers/taskController.js
    ├── routes/taskRoutes.js
    └── middleware/errorHandler.js
```

## 1. Configure MongoDB
1. Create a MongoDB Atlas cluster (or use a local MongoDB server).
2. Create a database user and allow your current IP address in Network Access.
3. Copy `server/.env.example` to a new file named `server/.env`.
4. Put your MongoDB connection string in `MONGODB_URI`. Replace the username, password, and cluster host. URL-encode special characters in the password.

Example:
```env
PORT=5000
MONGODB_URI=mongodb+srv://USERNAME:PASSWORD@cluster0.xxxxx.mongodb.net/todo_app?retryWrites=true&w=majority
CLIENT_URL=http://localhost:5173
```

Do not upload `.env` or database credentials to GitHub.

## 2. Start the backend
Open a terminal in the project root:
```bash
cd server
npm install
npm run dev
```
The backend starts at `http://localhost:5000`.
Check `http://localhost:5000/api/health`.

## 3. Start the frontend
Open a second terminal in the project root:
```bash
cd client
npm install
npm run dev
```
Open the Vite URL shown in the terminal, normally `http://localhost:5173`.

## API endpoints
| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/tasks` | List tasks; supports `search`, `completed`, and `priority` query parameters |
| GET | `/api/tasks/:id` | Get one task |
| POST | `/api/tasks` | Create task |
| PUT/PATCH | `/api/tasks/:id` | Update task fields |
| DELETE | `/api/tasks/:id` | Delete task |
| GET | `/api/health` | Backend health check |

### Example create request
```json
{
  "title": "Complete Task 33",
  "description": "Connect React to Express and MongoDB",
  "priority": "high",
  "dueDate": "2026-12-25"
}
```

## Postman quick tests
1. `GET http://localhost:5000/api/tasks`
2. `POST http://localhost:5000/api/tasks` with the JSON above and `Content-Type: application/json`.
3. Copy the returned `_id`, then test `PATCH http://localhost:5000/api/tasks/<id>` with `{ "completed": true }`.
4. Test `DELETE http://localhost:5000/api/tasks/<id>`.

## Important startup-file checks
- React entry: `client/src/main.jsx` imports React, `createRoot`, `App.jsx`, and `style.css`; it mounts into `#root`.
- React component: `client/src/App.jsx` imports hooks and the API module.
- Express app: `server/app.js` configures middleware and routes, then exports `app`.
- Server entry: `server/server.js` connects to MongoDB before listening.

## Common troubleshooting
- If MongoDB fails to connect, check the URI, database user/password, IP allowlist, and cluster status.
- If the frontend cannot reach the API, make sure the backend is running on port 5000 and `CLIENT_URL` is `http://localhost:5173`.
- If port 5000 is busy, change `PORT` in `server/.env` and update the frontend `VITE_API_URL` if needed.
- Do not open the React `index.html` directly; run it through Vite.
