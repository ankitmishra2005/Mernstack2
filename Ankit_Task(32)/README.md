# Task 32 — Identifying APIs for a To-Do List App with Express.js

## Assignment scope
This task is about **planning RESTful APIs**, not implementing the complete To-Do application. The API plan is documented in `docs/API-PLAN.md`.

A small React page is included so the plan can be viewed in a browser. The Express server is a minimal startup scaffold only; it does not implement the To-Do CRUD endpoints yet.

## API plan summary

| Operation | Method | Endpoint |
|---|---|---|
| Get all tasks | GET | `/api/tasks` |
| Get one task | GET | `/api/tasks/:id` |
| Create task | POST | `/api/tasks` |
| Update task | PUT | `/api/tasks/:id` |
| Partially update task | PATCH | `/api/tasks/:id` |
| Delete task | DELETE | `/api/tasks/:id` |

## Run the React API-plan viewer
1. Open this folder in VS Code.
2. Open a terminal in the project root.
3. Run `npm install --prefix client`.
4. Run `npm run dev --prefix client`.
5. Open the Vite URL shown in the terminal (normally `http://localhost:5173`).

## Run the Express scaffold (optional)
Open another terminal and run:

```bash
npm install --prefix server
npm run dev --prefix server
```

The scaffold responds to `GET http://localhost:3000/health` with a simple server status. The To-Do endpoints are intentionally only planned in the assignment document.

## Important file roles
- `client/src/main.jsx` — React entry point; imports `App.jsx` and `style.css`.
- `client/src/App.jsx` — React UI that displays the API plan.
- `server/app.js` — creates and configures the Express application.
- `server/server.js` — starts the HTTP server and listens on the configured port.

The frontend entry point and Express app are separate files because they run in different environments. Do not rename one to the other.
