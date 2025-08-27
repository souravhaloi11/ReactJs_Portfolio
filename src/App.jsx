import React from 'react'
import Navbar from './components/Navbar'
import Home from './components/Home'
import Experience from './components/Experience'
import Skills from './components/Skills'
import Contact from './components/Contact'

const App = () => {
  return (
    <>
    <div className="bg-[rgb(11,26,51)] min-h-screen">
      <div className="text-white text-2xl">
        <Navbar/>
        <div>
          <Home/>
          <Experience/>
          <Skills/>
          <Contact/>
        </div>
      </div>
    </div>
    </>
  )
}

export default App

