import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import Navbar from './components/Navbar'
import Mainbody from './components/Mainbody'
import Home from './pages/Home'
import About from './pages/About'
import { Route, Router, Routes } from 'react-router-dom'
import Service from './pages/Service'
// import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    {/* <Home/> */}

    {/* <About/> */}

    <Routes>
        <Route path="/" element = {<Home/>}></Route>
        <Route path="/about" element = {<About/> }></Route>
        <Route path="/Service" element = {<Service/>}></Route>

    </Routes>



    </>
  )
}

export default App
