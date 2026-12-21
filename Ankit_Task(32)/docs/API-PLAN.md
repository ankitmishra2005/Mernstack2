# Task 32 — REST API Plan for a To-Do List App

## 1. Base URL
`http://localhost:3000/api`

## 2. Task data structure
| Field | Type | Required | Description |
|---|---|---:|---|
| `id` | string (UUID) | Server-generated | Unique task identifier |
| `title` | string | Yes | Short task name; must not be empty |
| `description` | string | No | Additional details |
| `completed` | boolean | Server default | Whether the task is complete; defaults to `false` |
| `priority` | string | No | `low`, `medium`, or `high` |
| `dueDate` | string/date | No | Optional due date in ISO format |
| `createdAt` | string/date-time | Server-generated | Creation timestamp |
| `updatedAt` | string/date-time | Server-generated | Last update timestamp |

## 3. Required API endpoints

### A. Get all tasks
- **Method:** `GET`
- **Endpoint:** `/api/tasks`
- **Purpose:** Return all tasks.
- **Request body:** None.
- **Success:** `200 OK` with an array of tasks.
- **Optional query parameters:** `completed=true|false`, `priority=low|medium|high`.

### B. Get one task
- **Method:** `GET`
- **Endpoint:** `/api/tasks/:id`
- **Purpose:** Find one task using its unique ID.
- **Request body:** None.
- **Success:** `200 OK` with the requested task.
- **Not found:** `404 Not Found`.

### C. Add a task
- **Method:** `POST`
- **Endpoint:** `/api/tasks`
- **Request body example:**
  ```json
  {
    "title": "Complete MERN assignment",
    "description": "Prepare the API plan",
    "priority": "high",
    "dueDate": "2026-12-25"
  }
  ```
- **Logic:** Validate the title; generate a UUID on the server; set `completed` to `false`; set `createdAt` and `updatedAt`; save the task.
- **Success:** `201 Created` with the newly created task.
- **Invalid input:** `400 Bad Request`.

### D. Update a task
- **Method:** `PUT`
- **Endpoint:** `/api/tasks/:id`
- **Purpose:** Replace the editable details of an existing task.
- **Request body:** `title`, `description`, `completed`, `priority`, and `dueDate` as applicable.
- **Logic:** Validate the ID and request body; update `updatedAt`; preserve the original ID and `createdAt`.
- **Success:** `200 OK` with the updated task.
- **Not found:** `404 Not Found`.

### E. Partially update a task / mark complete
- **Method:** `PATCH`
- **Endpoint:** `/api/tasks/:id`
- **Purpose:** Change only supplied fields, such as the completion state.
- **Request body example:**
  ```json
  { "completed": true }
  ```
- **Success:** `200 OK` with the updated task.
- **Invalid input:** `400 Bad Request`.
- **Not found:** `404 Not Found`.

### F. Delete a task
- **Method:** `DELETE`
- **Endpoint:** `/api/tasks/:id`
- **Purpose:** Delete the task matching the ID.
- **Request body:** None.
- **Success:** `204 No Content` (no response body).
- **Not found:** `404 Not Found`.

## 4. Unique ID generation
Generate the identifier on the server when a task is created. Use Node.js `crypto.randomUUID()` to generate a UUID. Do not use the array index as an ID because indexes can change when tasks are deleted or reordered. The ID should remain unchanged for the task's lifetime.

## 5. HTTP status codes
| Status | Meaning | When to use |
|---|---|---|
| `200` | OK | Read or update completed successfully |
| `201` | Created | New task created |
| `204` | No Content | Task deleted successfully |
| `400` | Bad Request | Missing/invalid input |
| `404` | Not Found | Task or route does not exist |
| `500` | Internal Server Error | Unexpected server error |

## 6. Validation rules
1. `title` is required for task creation and must be a non-empty string after trimming.
2. `completed` must be a boolean.
3. `priority`, if supplied, must be `low`, `medium`, or `high`.
4. `dueDate`, if supplied, must be a valid date.
5. A task ID must be present in the URL for single-task operations.
6. Never allow the client to overwrite server-managed `id` or `createdAt`.

## 7. Error response format
Use a consistent JSON format:
```json
{
  "success": false,
  "message": "Task not found."
}
```

## 8. Scope note
This assignment is API identification and planning. The endpoints above are proposed designs and are not implemented in the Express scaffold in this folder.
