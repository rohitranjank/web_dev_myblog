import Data from '../Data'
import React from 'react'

const Technology = () => {
  const items = Data.filter(d => d.category === 'technology')

  return (
    <div className="accent-technology">
      <div className="page-hero" data-label="Tech">
        <div>
          <span className="hero-tag">Innovation</span>
          <h1>Technology</h1>
        </div>
        <p>AI breakthroughs, EV revolutions, quantum leaps — stay plugged into every innovation that's shaping tomorrow.</p>
      </div>

      <div className="section-wrap">
        <div className="section-label">
          <h2>Latest in Technology</h2>
        </div>
        <div className="card-grid">
          {items.map(item => (
            <div className="card" key={item.id}>
              <div className="card-img">
                <img src={item.image} alt={item.title} />
                <span className="card-badge">Technology</span>
              </div>
              <div className="card-body">
                <h2>{item.title}</h2>
                <p>{item.description}</p>
              </div>
              <div className="card-footer">
                <span className="read-more">Read More</span>
                <span className="card-time">6 min read</span>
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

export default Technology