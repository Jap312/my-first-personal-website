import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import App from './App'
import Home from './pages/Home'
import RestaurantList from './pages/RestaurantList'
import Random from './pages/Random'
import './index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/restaurant" element={<Home />} />
        <Route path="/restaurants" element={<RestaurantList />} />
        <Route path="/result" element={<Random />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
