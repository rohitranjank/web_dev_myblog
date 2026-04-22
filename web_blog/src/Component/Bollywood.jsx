import React from 'react'
import Data from '../Data'

const Bollywood = () => {
  const items = Data.filter(d => d.category === 'bollywood')

  return (
    <div className="accent-bollywood">
      <div className="page-hero" data-label="Bollywood">
        <div>
          <span className="hero-tag">Entertainment</span>
          <h1>Bollywood</h1>
        </div>
        <p>From blockbuster releases to behind-the-scenes drama — your complete Bollywood fix, served fresh every day.</p>
      </div>

      <div className="section-wrap">
        <div className="section-label">
          <h2>Latest in Bollywood</h2>
        </div>
        <div className="card-grid">
          {items.map(item => (
            <div className="card" key={item.id}>
              <div className="card-img">
                <img src={item.image} alt={item.title} />
                <span className="card-badge">Bollywood</span>
              </div>
              <div className="card-body">
                <h2>{item.title}</h2>
                <p>{item.description}</p>
              </div>
              <div className="card-footer">
                <span className="read-more">Read More</span>
                <span className="card-time">3 min read</span>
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

export default Bollywood