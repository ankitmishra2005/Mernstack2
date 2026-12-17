import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <main className="page-wrap simple-page">
      <section className="home-hero">
        <span className="small-label">WELCOME TO NORTHSTAR JOURNAL</span>
        <h1>Stories for the<br /><em>curious mind.</em></h1>
        <p>A place for thoughtful ideas, fresh perspectives, travel notes, and everyday inspiration. Take a look around and find a story that stays with you.</p>
        <Link className="primary-button" to="/dashboard">Explore the journal ↗</Link>
        <div className="home-photo">
          <img src="https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=1600&q=90" alt="Beautiful landscape with mountains and lake" />
        </div>
      </section>
      <section className="home-bottom">
        <div><span className="small-label">OUR APPROACH</span><h2>Good stories make<br />the world feel bigger.</h2></div>
        <p>We believe in curiosity, creativity, and the power of sharing experiences. Northstar is an independent journal made for readers who enjoy looking a little closer.</p>
      </section>
    </main>
  );
}