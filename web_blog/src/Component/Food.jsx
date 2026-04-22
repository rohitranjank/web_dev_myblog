import React from 'react'
import Data from '../Data'

const Food = () => {
  const items = Data.filter(d => d.category === 'food')

  return (
    <div className="accent-food">
      <div className="page-hero" data-label="Food">
        <div>
          <span className="hero-tag">Culinary</span>
          <h1>Food</h1>
        </div>
        <p>From street food to fine dining, superfoods to culinary revolutions — savor every story we serve.</p>
      </div>

      <div className="section-wrap">
        <div className="section-label">
          <h2>Latest in Food</h2>
        </div>
        <div className="card-grid">
          {items.map(item => (
            <div className="card" key={item.id}>
              <div className="card-img">
                <img src={item.image} alt={item.title} />
                <span className="card-badge">Food</span>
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

export default Food