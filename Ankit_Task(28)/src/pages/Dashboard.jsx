import { Link } from 'react-router-dom';

const posts = [
  {
    category: 'CULTURE',
    title: 'Finding inspiration in the everyday',
    description: 'Small observations, familiar places, and the details that make ordinary days worth remembering.',
    date: 'APRIL 12, 2025',
    image: 'photo-1470770841072-f978cf4d019e',
    read: '5 MIN READ'
  },
  {
    category: 'TRAVEL',
    title: 'A slower way to see the world',
    description: 'Why taking the scenic route can lead to the most memorable experiences.',
    date: 'APRIL 08, 2025',
    image: 'photo-1500530855697-b586d89ba3ee',
    read: '7 MIN READ'
  },
  {
    category: 'CREATIVITY',
    title: 'Make room for new ideas',
    description: 'A practical reminder to stay curious, experiment often, and keep creating.',
    date: 'APRIL 02, 2025',
    image: 'photo-1493612276216-ee3925520721',
    read: '4 MIN READ'
  }
];

const popular = ['The art of slowing down', 'A weekend in the mountains', 'Notes on creative living'];

export default function Dashboard() {
  return (
    <main className="page-wrap dashboard-layout">
      <aside className="sidebar">
        <section className="profile-card">
          <img className="profile-cover" src="https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=700&q=85" alt="Sunrise over a mountain landscape" />
          <div className="profile-body">
            <span className="small-label">THE EDITOR</span>
            <h2>My Name</h2>
            <p>Just me, myself and I, exploring the universe of knowledge. I have a love of words and a curious mind. Welcome to my little corner of the internet.</p>
            <Link to="/home" className="text-link">Read my story ↗</Link>
          </div>
        </section>

        <section className="popular-card">
          <div className="section-heading">
            <h3>Popular posts</h3>
            <span className="muted">03</span>
          </div>
          {popular.map((item, index) => (
            <div className="popular-item" key={item}>
              <span className={`popular-number number-${index + 1}`}>0{index + 1}</span>
              <div><strong>{item}</strong><small>Ideas & inspiration</small></div>
              <span className="arrow">↗</span>
            </div>
          ))}
        </section>

        <section className="quote-card">
          <span>“</span>
          <p>Collect moments, not things. Stay curious.</p>
          <small>— A DAILY REMINDER</small>
        </section>
      </aside>

      <section className="feed">
        <div className="welcome-row">
          <div>
            <span className="small-label">THURSDAY, APRIL 17</span>
            <h1>Your daily read<span>.</span></h1>
            <p>A little inspiration for wherever today takes you.</p>
          </div>
          <div className="avatar">AM</div>
        </div>

        <article className="featured-post">
          <div className="featured-image">
            <img src="https://images.unsplash.com/photo-1500534623283-312aade485b7?w=1400&q=90" alt="Scenic mountain lake and landscape" />
            <span className="image-tag">EDITOR'S PICK</span>
          </div>
          <div className="featured-content">
            <span className="post-category">TRAVEL & LIFESTYLE · 6 MIN READ</span>
            <h2>Take the long way home.</h2>
            <p>There is something special about slowing down, looking around, and letting the journey become the destination.</p>
            <div className="post-bottom">
              <span>By Alex Morgan · April 17, 2025</span>
              <Link to="/home" className="read-link">EXPLORE STORY ↗</Link>
            </div>
          </div>
        </article>

        <div className="section-heading latest-heading">
          <div><span className="small-label">FRESH FROM THE JOURNAL</span><h2>Latest stories</h2></div>
          <Link to="/home" className="text-link">View all stories ↗</Link>
        </div>

        <div className="post-grid">
          {posts.map((post) => (
            <article className="post-card" key={post.title}>
              <img src={`https://images.unsplash.com/${post.image}?w=800&q=85`} alt={post.title} />
              <div className="post-card-body">
                <span className="post-category">{post.category} · {post.read}</span>
                <h3>{post.title}</h3>
                <p>{post.description}</p>
                <span className="post-date">{post.date}</span>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}