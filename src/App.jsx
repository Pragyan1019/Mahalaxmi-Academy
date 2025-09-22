import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import Navbar from './components/Navbar'
import Herosection from './components/Herosection'
import Secondsection from './components/Secondsection'
import About from './components/About-section'
import Contact from './components/Contact'

function App() {
  

  return (
    <>
      <Navbar/>
      <Herosection/>
      <Secondsection/>
      <About/>
      <Contact/>
    </>
  )
}

export default App
