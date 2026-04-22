import React from 'react'
import Data from '../Data'

const Home = () => {
  const featured = Data[0]
  const sideCards = Data.slice(4, 6)
  const latestCards = Data.slice(8, 12)

  return (
    <div>
      {/* Hero */}
      <div className="home-hero">
        <div className="home-hero-inner">
          <p className="home-hero-eyebrow">Your daily dose of everything</p>
          <h1>Stay <em>Ahead</em><br />of the Curve</h1>
          <p className="home-tagline">
            Bollywood buzz, Hollywood blockbusters, fitness trends, food culture,
            and the tech shaping tomorrow — all in one place.
          </p>
        </div>
      </div>

      {/* Featured */}
      <div className="home-featured">
        {/* Big card */}
        <div className="featured-main">
          <div className="card-img">
            <img src={featured.image} alt={featured.title} />
            <span className="card-badge">{featured.category}</span>
          </div>
          <div className="card-body">
            <h2>{featured.title}</h2>
            <p>{featured.description}</p>
          </div>
          <div className="card-footer">
            <span className="read-more">Read Story</span>
            <span className="card-time">2 min read</span>
          </div>
        </div>

        {/* Side cards */}
        <div className="featured-side">
          {sideCards.map(item => (
            <div className="card" key={item.id}>
              <div className="card-img" style={{ height: '150px' }}>
                <img src={item.image} alt={item.title} />
                <span className="card-badge">{item.category}</span>
              </div>
              <div className="card-body">
                <h2>{item.title}</h2>
                <p>{item.description}</p>
              </div>
              <div className="card-footer">
                <span className="read-more">Read</span>
                <span className="card-time">3 min read</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Latest News */}
      <div className="section-wrap">
        <div className="section-label">
          <h2>Latest Stories</h2>
        </div>
        <div className="card-grid">
          {latestCards.map(item => (
            <div className="card" key={item.id}>
              <div className="card-img">
                <img src={item.image} alt={item.title} />
                <span className="card-badge">{item.category}</span>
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

export default Home