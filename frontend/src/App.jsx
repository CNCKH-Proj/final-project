import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Login from "./pages/loginPage.jsx"
import ProducePage from './pages/ProducePage.jsx'
import FarmerDashboard from './pages/FarmerDashboard.jsx'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <FarmerDashboard></FarmerDashboard>
    </>
  )
}

export default App
