import React, { useCallback, useEffect, useMemo, useState } from "react";
import { getApiError, taskApi } from "./api";

const emptyForm = { title: "", description: "", priority: "medium", dueDate: "" };

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [editingId, setEditingId] = useState(null);

  const loadTasks = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const params = {};
      if (search.trim()) params.search = search.trim();
      if (filter === "active") params.completed = false;
      if (filter === "completed") params.completed = true;
      const response = await taskApi.getAll(params);
      setTasks(response.data.data || []);
    } catch (err) {
      setError(getApiError(err));
    } finally {
      setLoading(false);
    }
  }, [search, filter]);

  useEffect(() => { loadTasks(); }, [loadTasks]);

  const stats = useMemo(() => ({
    total: tasks.length,
    done: tasks.filter((task) => task.completed).length,
    active: tasks.filter((task) => !task.completed).length
  }), [tasks]);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (!form.title.trim()) {
      setError("Please enter a task title.");
      return;
    }
    setSaving(true);
    setError("");
    const payload = {
      title: form.title.trim(),
      description: form.description.trim(),
      priority: form.priority,
      dueDate: form.dueDate || null
    };
    try {
      if (editingId) {
        await taskApi.update(editingId, payload);
      } else {
        await taskApi.create(payload);
      }
      setForm(emptyForm);
      setEditingId(null);
      await loadTasks();
    } catch (err) {
      setError(getApiError(err));
    } finally {
      setSaving(false);
    }
  }

  function startEdit(task) {
    setEditingId(task._id);
    setForm({
      title: task.title || "",
      description: task.description || "",
      priority: task.priority || "medium",
      dueDate: task.dueDate ? new Date(task.dueDate).toISOString().slice(0, 10) : ""
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function toggleTask(task) {
    setError("");
    try {
      await taskApi.update(task._id, { completed: !task.completed });
      await loadTasks();
    } catch (err) { setError(getApiError(err)); }
  }

  async function deleteTask(task) {
    if (!window.confirm(`Delete "${task.title}"?`)) return;
    setError("");
    try {
      await taskApi.remove(task._id);
      await loadTasks();
    } catch (err) { setError(getApiError(err)); }
  }

  function cancelEdit() {
    setEditingId(null);
    setForm(emptyForm);
  }

  return (
    <div className="app">
      <header className="topbar">
        <a className="brand" href="/">task<span>flow.</span></a>
        <span className="connection"><i /> MONGODB TASK MANAGER</span>
      </header>

      <main className="container">
        <section className="intro">
          <div>
            <p className="eyebrow">YOUR DAY, IN GOOD ORDER</p>
            <h1>Make space for<br /><em>what matters.</em></h1>
            <p className="subtext">A simple place to collect your thoughts, track your tasks, and keep moving forward.</p>
          </div>
          <div className="date-card"><span>✳</span><strong>{new Date().toLocaleDateString(undefined, { weekday: "long" })}</strong><small>{new Date().toLocaleDateString(undefined, { month: "long", day: "numeric", year: "numeric" })}</small></div>
        </section>

        <section className="stats">
          <div><small>TOTAL TASKS</small><strong>{stats.total}</strong></div>
          <div><small>TO DO</small><strong>{stats.active}</strong></div>
          <div><small>COMPLETED</small><strong>{stats.done}</strong></div>
        </section>

        <section className="workspace">
          <div className="form-panel">
            <p className="eyebrow">{editingId ? "UPDATE YOUR TASK" : "A FRESH START"}</p>
            <h2>{editingId ? "Edit task" : "Add a task"}</h2>
            <form onSubmit={handleSubmit}>
              <label>Task title<input name="title" value={form.title} onChange={handleChange} placeholder="What needs to get done?" maxLength="120" /></label>
              <label>Notes <textarea name="description" value={form.description} onChange={handleChange} placeholder="Add a little detail (optional)" rows="3" /></label>
              <div className="form-row">
                <label>Priority<select name="priority" value={form.priority} onChange={handleChange}><option value="low">Low</option><option value="medium">Medium</option><option value="high">High</option></select></label>
                <label>Due date<input type="date" name="dueDate" value={form.dueDate} onChange={handleChange} /></label>
              </div>
              <div className="form-actions"><button className="primary" disabled={saving}>{saving ? "Saving..." : editingId ? "Save changes" : "＋ Add task"}</button>{editingId && <button type="button" className="ghost" onClick={cancelEdit}>Cancel</button>}</div>
            </form>
          </div>

          <div className="list-panel">
            <div className="list-heading"><div><p className="eyebrow">THE OVERVIEW</p><h2>Your tasks</h2></div><span className="count">{tasks.length} ITEMS</span></div>
            <div className="toolbar"><input aria-label="Search tasks" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search tasks..." /><select aria-label="Filter tasks" value={filter} onChange={(e) => setFilter(e.target.value)}><option value="all">All tasks</option><option value="active">To do</option><option value="completed">Completed</option></select></div>

            {error && <div className="alert" role="alert">{error}<button onClick={() => setError("")} aria-label="Dismiss error">×</button></div>}
            {loading ? <div className="empty">Loading your tasks...</div> : tasks.length === 0 ? <div className="empty"><span>✳</span><strong>Nothing on the list.</strong><p>Add a task to get started.</p></div> : (
              <div className="task-list">
                {tasks.map((task) => (
                  <article className={`task ${task.completed ? "is-done" : ""}`} key={task._id}>
                    <button className="check" aria-label={task.completed ? "Mark as incomplete" : "Mark as complete"} onClick={() => toggleTask(task)}>{task.completed ? "✓" : ""}</button>
                    <div className="task-content"><h3>{task.title}</h3>{task.description && <p>{task.description}</p>}<div className="meta"><span className={`priority ${task.priority}`}>{task.priority}</span>{task.dueDate && <span>Due {new Date(task.dueDate).toLocaleDateString()}</span>}</div></div>
                    <div className="task-actions"><button onClick={() => startEdit(task)} aria-label="Edit task">Edit</button><button onClick={() => deleteTask(task)} aria-label="Delete task">Delete</button></div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>
      <footer>BUILT WITH REACT · EXPRESS · MONGODB</footer>
    </div>
  );
}
