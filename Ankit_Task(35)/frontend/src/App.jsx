import React, { useState } from "react";
import { getApiError } from "./api";
import { useWorkouts } from "./context/WorkoutContext.jsx";

const initialForm = { title: "", load: "", reps: "" };

function timeAgo(dateValue) {
  if (!dateValue) return "just now";
  const seconds = Math.max(0, Math.floor((Date.now() - new Date(dateValue).getTime()) / 1000));
  if (!Number.isFinite(seconds)) return "just now";
  if (seconds < 60) return "just now";
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes} minute${minutes === 1 ? "" : "s"} ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `about ${hours} hour${hours === 1 ? "" : "s"} ago`;
  const days = Math.floor(hours / 24);
  return `about ${days} day${days === 1 ? "" : "s"} ago`;
}

function WorkoutCard({ workout, onDelete }) {
  const [deleting, setDeleting] = useState(false);

  async function handleDelete() {
    setDeleting(true);
    try {
      await onDelete(workout._id);
    } finally {
      setDeleting(false);
    }
  }

  return (
    <article className="workout-card">
      <div className="workout-details">
        <h3>{workout.title}</h3>
        <p><strong>Load (in Kgs):</strong> {workout.load}</p>
        <p><strong>Reps:</strong> {workout.reps}</p>
        <small>{timeAgo(workout.createdAt)}</small>
      </div>
      <button
        className="delete-button"
        onClick={handleDelete}
        disabled={deleting}
        aria-label={`Delete ${workout.title}`}
        title="Delete workout"
      >
        {deleting ? "…" : "▤"}
      </button>
    </article>
  );
}

export default function App() {
  const { workouts, loading, error, addWorkout, deleteWorkout, clearError } = useWorkouts();
  const [form, setForm] = useState(initialForm);
  const [formError, setFormError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    setFormError("");
    if (error) clearError();
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setFormError("");

    const title = form.title.trim();
    const load = Number(form.load);
    const reps = Number(form.reps);

    if (!title) return setFormError("Please enter an exercise title.");
    if (form.load === "" || !Number.isFinite(load) || load < 0) {
      return setFormError("Load must be a number greater than or equal to 0.");
    }
    if (form.reps === "" || !Number.isInteger(reps) || reps < 1) {
      return setFormError("Reps must be a whole number greater than 0.");
    }

    setSubmitting(true);
    try {
      await addWorkout({ title, load, reps });
      setForm(initialForm);
    } catch (err) {
      setFormError(getApiError(err));
    } finally {
      setSubmitting(false);
    }
  }

  async function handleDelete(id) {
    try {
      await deleteWorkout(id);
    } catch (err) {
      setFormError(getApiError(err));
    }
  }

  return (
    <div className="app-shell">
      <header className="page-header">
        <div className="header-mark">W</div>
        <h1>Workout Budyyy</h1>
        <p>Small steps. Stronger every day.</p>
      </header>

      <main className="dashboard">
        <section className="workout-list" aria-label="Workout list">
          <div className="section-heading">
            <div>
              <span className="eyebrow">YOUR TRAINING LOG</span>
              <h2>Recent Workouts</h2>
            </div>
            <span className="workout-count">{workouts.length} {workouts.length === 1 ? "WORKOUT" : "WORKOUTS"}</span>
          </div>

          {error && <div className="message error-message" role="alert">{error}</div>}

          {loading ? (
            <div className="empty-state"><span className="loader" />Loading workouts...</div>
          ) : workouts.length === 0 ? (
            <div className="empty-state">
              <span className="empty-icon">✳</span>
              <h3>No workouts yet</h3>
              <p>Add your first workout using the form.</p>
            </div>
          ) : (
            <div className="cards">
              {workouts.map((workout) => (
                <WorkoutCard key={workout._id} workout={workout} onDelete={handleDelete} />
              ))}
            </div>
          )}
        </section>

        <aside className="form-panel">
          <span className="eyebrow">KEEP THE MOMENTUM</span>
          <h2>Add a New Workout</h2>
          <p className="form-intro">Log your latest session and keep track of your progress.</p>
          <form onSubmit={handleSubmit} noValidate>
            <label htmlFor="title">Exercise Title</label>
            <input
              id="title"
              name="title"
              type="text"
              placeholder="e.g. Chest"
              value={form.title}
              onChange={handleChange}
              maxLength="100"
            />

            <label htmlFor="load">Load (in Kgs)</label>
            <input
              id="load"
              name="load"
              type="number"
              min="0"
              step="0.5"
              placeholder="e.g. 15"
              value={form.load}
              onChange={handleChange}
            />

            <label htmlFor="reps">Reps</label>
            <input
              id="reps"
              name="reps"
              type="number"
              min="1"
              step="1"
              placeholder="e.g. 12"
              value={form.reps}
              onChange={handleChange}
            />

            {(formError || error) && <div className="message error-message" role="alert">{formError || error}</div>}

            <button className="submit-button" type="submit" disabled={submitting}>
              {submitting ? "Adding workout..." : "Add Workout"}
            </button>
          </form>
          <div className="form-footnote"><span>✓</span> Your workouts are saved to MongoDB.</div>
        </aside>
      </main>

      <footer>WORKOUT BUDYYY <span>·</span> BUILT TO KEEP YOU MOVING</footer>
    </div>
  );
}
