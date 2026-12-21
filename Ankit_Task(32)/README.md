# Ankit Mishra — Task 32

## Identifying REST APIs for a To-Do List App with Express.js

This folder contains the API planning document for Task 32.

### Files
- `Task32_Todo_API_Documentation.docx` — editable documentation that can be uploaded to Google Docs.
- `README.md` — project and submission overview.

### What the documentation covers
- Proposed task data model.
- API base URL and JSON conventions.
- Endpoint URLs and HTTP methods.
- Request body formats and example responses.
- Reasoning behind each endpoint.
- HTTP status codes and validation errors.
- CRUD mapping.
- Potential implementation challenges and design assumptions.

### Proposed API summary

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/tasks` | Get all tasks; optional search/filter query parameters |
| GET | `/api/tasks/:id` | Get one task |
| POST | `/api/tasks` | Create a task |
| PATCH | `/api/tasks/:id` | Update task fields |
| PATCH | `/api/tasks/:id/status` | Update completion status |
| DELETE | `/api/tasks/:id` | Delete a task |

### Google Docs submission
1. Open Google Drive.
2. Select **New → File upload** and upload `Task32_Todo_API_Documentation.docx`.
3. Open the uploaded document with Google Docs.
4. Review the content and make any changes required by your instructor.
5. If the portal specifically requires a Google Docs link, use **Share** in Google Docs and copy the appropriate sharing link.

### Important
Task 32 is an API identification and planning assignment. It does not require a running application or Vercel deployment according to the supplied submission guidelines. The endpoints in the document are proposed designs, not claims that a backend has been deployed.
