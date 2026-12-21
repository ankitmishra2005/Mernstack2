import React from "react";

const endpoints = [
  { method: "GET", path: "/api/tasks", purpose: "Retrieve all tasks", body: "No request body" },
  { method: "GET", path: "/api/tasks/:id", purpose: "Retrieve one task by its ID", body: "No request body" },
  { method: "POST", path: "/api/tasks", purpose: "Create a new task", body: "{ title, description?, dueDate?, priority? }" },
  { method: "PUT", path: "/api/tasks/:id", purpose: "Replace the task details", body: "Complete editable task fields" },
  { method: "PATCH", path: "/api/tasks/:id", purpose: "Update selected task fields (e.g. completion)", body: "Any editable field, e.g. { completed: true }" },
  { method: "DELETE", path: "/api/tasks/:id", purpose: "Delete a task", body: "No request body" }
];

const examples = [
  ["201 Created", "Task created successfully"],
  ["200 OK", "Task(s) retrieved or updated successfully"],
  ["204 No Content", "Task deleted successfully"],
  ["400 Bad Request", "Invalid input or validation failure"],
  ["404 Not Found", "Task ID or route does not exist"],
  ["500 Internal Server Error", "Unexpected server-side failure"]
];

export default function App() {
  return (
    <div className="page">
      <header className="topbar">
        <a className="brand" href="#top">TASK<span>32</span></a>
        <span className="badge">REST API DESIGN</span>
      </header>

      <main id="top">
        <section className="hero">
          <p className="eyebrow">TUTEDUDE · EXPRESS.JS</p>
          <h1>Plan the API.<br /><em>Then build the app.</em></h1>
          <p className="lead">
            A RESTful endpoint blueprint for a To-Do List application.
            This task focuses on identifying routes, request data, responses,
            and the logic behind unique task identifiers.
          </p>
          <a className="button" href="#endpoints">Explore endpoints ↓</a>
        </section>

        <section className="section" id="endpoints">
          <div className="section-heading">
            <div><p className="eyebrow">01 / ROUTE DESIGN</p><h2>API endpoints</h2></div>
            <p>Base URL: <code>http://localhost:3000/api</code></p>
          </div>
          <div className="table-wrap">
            <table>
              <thead><tr><th>Method</th><th>Endpoint</th><th>Purpose</th><th>Request body</th></tr></thead>
              <tbody>
                {endpoints.map((item) => (
                  <tr key={item.method + item.path}>
                    <td><span className={"method " + item.method.toLowerCase()}>{item.method}</span></td>
                    <td><code>{item.path}</code></td><td>{item.purpose}</td><td><code>{item.body}</code></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="section two-col">
          <article className="card">
            <p className="eyebrow">02 / DATA MODEL</p>
            <h2>Task object</h2>
            <pre>{`{
  "id": "unique-id",
  "title": "Finish assignment",
  "description": "Plan REST APIs",
  "completed": false,
  "priority": "medium",
  "dueDate": "2026-12-25",
  "createdAt": "ISO-8601 timestamp",
  "updatedAt": "ISO-8601 timestamp"
}`}</pre>
          </article>
          <article className="card">
            <p className="eyebrow">03 / IDENTIFIERS</p>
            <h2>Unique task ID</h2>
            <p>Generate an ID on the server when a task is created. A UUID (for example, <code>crypto.randomUUID()</code>) is suitable because it is highly unlikely to collide and does not depend on array positions.</p>
            <p>Keep the ID unchanged during updates. Use it in <code>/api/tasks/:id</code> to find, update, or delete the correct task.</p>
          </article>
        </section>

        <section className="section">
          <div className="section-heading"><div><p className="eyebrow">04 / RESPONSE DESIGN</p><h2>HTTP status codes</h2></div></div>
          <div className="status-grid">
            {examples.map(([code, meaning]) => <div className="status-card" key={code}><strong>{code}</strong><span>{meaning}</span></div>)}
          </div>
        </section>

        <section className="section card validation">
          <p className="eyebrow">05 / VALIDATION & LOGIC</p>
          <h2>Create-task request</h2>
          <p><strong>Required:</strong> <code>title</code> — a non-empty string.</p>
          <p><strong>Optional:</strong> <code>description</code>, <code>dueDate</code>, and <code>priority</code> (low, medium, high).</p>
          <ol>
            <li>Validate the request body and trim the title.</li>
            <li>Reject missing or invalid fields with <code>400 Bad Request</code>.</li>
            <li>Generate a unique ID on the server.</li>
            <li>Set <code>completed</code> to <code>false</code> and create timestamps.</li>
            <li>Save the task and return <code>201 Created</code> with the new task.</li>
          </ol>
        </section>
      </main>
      <footer>Task 32 · To-Do List API Planning · React + Express.js</footer>
    </div>
  );
}
