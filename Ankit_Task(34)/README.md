# Task 34 — Mongoose Schema Reference (Users and Posts)

A full-stack Express + MongoDB + React application demonstrating how one Mongoose schema references another.

## Features
- Connects to MongoDB with Mongoose.
- `User` schema stores `name` and `email`.
- `Post` schema stores `title`, `content`, and a `user` ObjectId reference to `User`.
- `POST /api/users` creates a user.
- `POST /api/posts` creates a post linked to an existing user.
- `GET /api/posts` retrieves posts with author details using `.populate("user", "name email")`.
- React forms create users and posts; the frontend displays populated posts.
- Validation, duplicate-email handling, and central error responses.

## Project structure
```text
Ankit_Task34_Mongoose_Schema_Reference/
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
    ├── models/
    │   ├── User.js
    │   └── Post.js
    ├── controllers/
    │   ├── userController.js
    │   └── postController.js
    ├── routes/
    │   ├── userRoutes.js
    │   └── postRoutes.js
    └── middleware/
        └── errorHandler.js
```

## 1. Configure MongoDB Atlas
1. Create or open a MongoDB Atlas cluster.
2. Create a database user and allow your current IP in Network Access.
3. Copy `server/.env.example` to `server/.env`.
4. Replace the placeholder URI with your actual connection string.

Example:
```env
PORT=5000
MONGODB_URI=mongodb+srv://USERNAME:PASSWORD@cluster0.xxxxx.mongodb.net/schema_reference?retryWrites=true&w=majority
CLIENT_URL=http://localhost:5173
```
URL-encode special characters in your database password. Never commit `.env` or share database credentials.

## 2. Start backend
In terminal 1:
```bash
cd server
npm install
npm run dev
```
Check `http://localhost:5000/api/health`.

## 3. Start frontend
In terminal 2:
```bash
cd client
npm install
npm run dev
```
Open the Vite URL, normally `http://localhost:5173`.

## API routes and Postman tests

### Create a user
`POST http://localhost:5000/api/users`

Header: `Content-Type: application/json`

Body:
```json
{
  "name": "Ankit Mishra",
  "email": "ankit@example.com"
}
```
Expected: `201 Created`. Copy the returned `data._id`.

### Create a post linked to that user
`POST http://localhost:5000/api/posts`

Body:
```json
{
  "title": "My first post",
  "content": "This post is connected to a User document.",
  "userId": "PASTE_USER_OBJECT_ID_HERE"
}
```
Expected: `201 Created`. The response includes populated author information.

### Get all posts with user details
`GET http://localhost:5000/api/posts`

Expected: `200 OK`, with each post's `user` property populated with the user's `name` and `email`.

## How schema referencing works
In `Post.js`, the `user` field is:
```js
user: {
  type: mongoose.Schema.Types.ObjectId,
  ref: "User",
  required: true
}
```
This stores the referenced User document's ObjectId. In the GET posts controller, `.populate("user", "name email")` replaces that ObjectId in the response with the selected user fields.

## Startup file responsibilities
- `client/src/main.jsx`: React entry point; mounts `<App />` into `#root`.
- `client/src/App.jsx`: React UI and form state.
- `server/app.js`: configures Express middleware and API routes, then exports the app.
- `server/server.js`: connects to MongoDB and starts listening.

The React entry point and Express server entry point are intentionally separate; they run in different processes.
