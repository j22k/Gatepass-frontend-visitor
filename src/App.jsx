import { Routes, Route } from 'react-router-dom'
import LandingPage from './pages/LandingPage'
import TrackingPage from './pages/TrackingPage'
import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/track" element={<TrackingPage />} />
      </Routes>
    </>
  )
}

export default App
