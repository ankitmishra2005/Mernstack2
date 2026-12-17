import React from 'react';
import useFetch from './hooks/useFetch.js';

const API_URL = 'https://jsonplaceholder.typicode.com/photos?_limit=20';

function PhotoCard({ photo }) {
  return (
    <article className="photo-card">
      <div className="image-wrap">
        <img
          src={`https://picsum.photos/seed/react-photo-${photo.id}/600/600`}
          alt={photo.title}
          loading="lazy"
        />
        <span className="photo-id">PHOTO / {String(photo.id).padStart(2, '0')}</span>
      </div>
      <p className="photo-title">{photo.title}</p>
    </article>
  );
}

export default function App() {
  const { data, loading, error } = useFetch(API_URL);

  return (
    <main className="app-shell">
      <header className="topbar">
        <a className="brand" href="#" aria-label="Photo archive home">
          <span className="brand-mark">P.</span>
          <span>PHOTO ARCHIVE</span>
        </a>
        <span className="topbar-note">REACT / CUSTOM HOOKS</span>
      </header>

      <section className="intro">
        <p className="eyebrow">A LIVE COLLECTION</p>
        <div className="heading-row">
          <div>
            <h1>Photos<span>.</span></h1>
            <p className="subtitle">A collection fetched with a reusable React hook.</p>
          </div>
          <div className="count-badge">
            <strong>{data?.length ?? '—'}</strong>
            <span>IMAGES</span>
          </div>
        </div>
      </section>

      {loading && (
        <div className="status-panel" role="status">
          <span className="loader" />
          <p>Loading photographs...</p>
        </div>
      )}

      {error && (
        <div className="status-panel error-panel" role="alert">
          <strong>Unable to load photos</strong>
          <p>{error}</p>
          <button onClick={() => window.location.reload()}>Try again</button>
        </div>
      )}

      {!loading && !error && data && (
        <section className="photo-grid" aria-label="Fetched photo collection">
          {data.map((photo) => (
            <PhotoCard key={photo.id} photo={photo} />
          ))}
        </section>
      )}

      <footer className="footer">
        <span>DATA SOURCE: JSONPLACEHOLDER</span>
        <span>POWERED BY THE useFetch HOOK</span>
      </footer>
    </main>
  );
}