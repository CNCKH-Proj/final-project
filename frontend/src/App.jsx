import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Login from "./pages/LoginPage.jsx"
import ProducePage from './pages/ProducePage.jsx'
import FarmerDashboard from './pages/FarmerDashboard.jsx'
import TraderDashboard from "./pages/TraderDashboard.jsx"
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Login></Login>
      <FarmerDashboard></FarmerDashboard>
      <ProducePage></ProducePage>
      <TraderDashboard></TraderDashboard>
      
    </>
  )
}

export default App
