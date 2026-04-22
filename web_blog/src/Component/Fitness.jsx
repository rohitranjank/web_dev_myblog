import React from 'react'
import Data from '../Data'

const Fitness = () => {
  const items = Data.filter(d => d.category === 'fitness')

  return (
    <div className="accent-fitness">
      <div className="page-hero" data-label="Fitness">
        <div>
          <span className="hero-tag">Wellness</span>
          <h1>Fitness</h1>
        </div>
        <p>Training tips, wellness trends, and the science of movement — fuel your body and inspire your best self.</p>
      </div>

      <div className="section-wrap">
        <div className="section-label">
          <h2>Latest in Fitness</h2>
        </div>
        <div className="card-grid">
          {items.map(item => (
            <div className="card" key={item.id}>
              <div className="card-img">
                <img src={item.image} alt={item.title} />
                <span className="card-badge">Fitness</span>
              </div>
              <div className="card-body">
                <h2>{item.title}</h2>
                <p>{item.description}</p>
              </div>
              <div className="card-footer">
                <span className="read-more">Read More</span>
                <span className="card-time">5 min read</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <footer>
        <p>© 2026 <strong>Pulse</strong>. All stories, all moods.</p>
      </footer>
    </div>
  )
}

export default Fitness
