import React from 'react';

// Reusable card component: all card information comes through props.
function Card({ image, title, description, number }) {
  return (
    <article className="card-frame">
      <div className="card">
        <span className="card-number">0{number}</span>
        <img src={image} alt={title} />
        <h2>{title}</h2>
        <p>{description}</p>
      </div>
    </article>
  );
}

// Array of objects passed to Card components as props.
const cardData = [
  {
    id: 1,
    title: 'Nature at Dusk',
    description: 'A beautiful sunset beneath a dramatic sky.',
    image: 'https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=700&q=85'
  },
  {
    id: 2,
    title: 'Peaceful Escape',
    description: 'A quiet moment beside the water.',
    image: 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=700&q=85'
  },
  {
    id: 3,
    title: 'City Reflections',
    description: 'A refreshing view of the city and its skyline.',
    image: 'https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=700&q=85'
  },
  {
    id: 4,
    title: 'Wild Beauty',
    description: 'The elegance and character of wildlife.',
    image: 'https://images.unsplash.com/photo-1549366021-9f761d450615?auto=format&fit=crop&w=700&q=85'
  },
  {
    id: 5,
    title: 'Mountain Journey',
    description: 'Discover breathtaking landscapes and new paths.',
    image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=700&q=85'
  },
  {
    id: 6,
    title: 'Colorful Companions',
    description: 'A vibrant glimpse of the natural world.',
    image: 'https://images.unsplash.com/photo-1552728089-57bdde30beb3?auto=format&fit=crop&w=700&q=85'
  }
];

export default function App() {
  return (
    <main className="page">
      <header className="page-header">
        <p className="eyebrow">A LITTLE INSPIRATION</p>
        <h1>All the cards are here<span>.</span></h1>
        <p className="intro">Explore a collection of moments, places, and colors.</p>
      </header>

      <section className="card-grid" aria-label="Card gallery">
        {cardData.map((item, index) => (
          <Card
            key={item.id}
            number={index + 1}
            image={item.image}
            title={item.title}
            description={item.description}
          />
        ))}
      </section>

      <footer>
        <span>PROP-BASED COMPONENTS</span>
        <span>BUILT WITH REACT</span>
      </footer>
    </main>
  );
}
