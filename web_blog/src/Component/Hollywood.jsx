import React from 'react'
import Data from '../Data'

const Hollywood = () => {
  const items = Data.filter(d => d.category === 'hollywood')

  return (
    <div className="accent-hollywood">
      <div className="page-hero" data-label="Hollywood">
        <div>
          <span className="hero-tag">Cinema</span>
          <h1>Hollywood</h1>
        </div>
        <p>Box office records, award seasons, and the stories behind the world's biggest blockbusters — all right here.</p>
      </div>

      <div className="section-wrap">
        <div className="section-label">
          <h2>Latest in Hollywood</h2>
        </div>
        <div className="card-grid">
          {items.map(item => (
            <div className="card" key={item.id}>
              <div className="card-img">
                <img src={item.image} alt={item.title} />
                <span className="card-badge">Hollywood</span>
              </div>
              <div className="card-body">
                <h2>{item.title}</h2>
                <p>{item.description}</p>
              </div>
              <div className="card-footer">
                <span className="read-more">Read More</span>
                <span className="card-time">4 min read</span>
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

export default Hollywood