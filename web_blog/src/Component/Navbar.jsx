import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <nav>
      <span className="nav-brand">Pulse<span style={{color:'#f5f0e8'}}>.</span></span>
      <Link to="/">Home</Link>
      <Link to="/hollywood">Hollywood</Link>
      <Link to="/food">Food</Link>
      <Link to="/bollywood">Bollywood</Link>
      <Link to="/fitness">Fitness</Link>
      <Link to="/technology">Technology</Link>
    </nav>
  )
}

export default Navbar