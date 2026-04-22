import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './Component/Home'
import Hollywood from './Component/Hollywood'
import Food from './Component/Food'
import Bollywood from './Component/Bollywood'
import Fitness from './Component/Fitness'
import Technology from './Component/Technology'
import Navbar from './Component/Navbar'
import './App.css'

const App = () => {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/hollywood" element={<Hollywood />} />
        <Route path="/food" element={<Food />} />
        <Route path="/bollywood" element={<Bollywood />} />
        <Route path="/fitness" element={<Fitness />} />
        <Route path="/technology" element={<Technology />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App