import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Login from "./pages/LoginPage.jsx"
import ProducePage from './pages/ProducePage.jsx'
import FarmerDashboard from './pages/FarmerDashboard.jsx'
import TraderDashboard from "./pages/TraderDashboard.jsx"
import SignUp from "./pages/SignUpPage.jsx"


function App() {
  const [count, setCount] = useState(0)

  return (
    <Router>
      <div className="App">
        <Routes>
          {/* Default route redirects to login */}
          <Route path="/" element={<Navigate to="/login" replace />} />
          
          {/* Login route */}
          <Route path="/login" element={<Login />} />

          <Route path="/signup" element={<SignUp />} />
          
          {/* Farmer routes */}
          <Route path="/farmer/dashboard" element={<FarmerDashboard />} />
          <Route path="/farmer/produce" element={<ProducePage />} />
          
          {/* Trader route */}
          <Route path="/trader/dashboard" element={<TraderDashboard />} />
          
          {/* Fallback route for undefined paths */}
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </div>
    </Router>
  )
}

export default App