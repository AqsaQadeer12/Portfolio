import React from 'react'
import Navbar from './components/Shared/Navbar'
import Hero from "./components/Hero"
import Qualification from "./components/Qualification"
import Footer from './components/Shared/Footer'
import Contact from './components/Shared/Contact'
import Experience from './components/Experience'
import {BrowserRouter, Routes, Route} from "react-router-dom"

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
       <Route  path="/" element={<Hero/>} />
       <Route  path="/Qualification"  element={<Qualification />}/>
       <Route  path="/Experience"  element={<Experience />}/>
       <Route  path="/Contact"  element={<Contact/>}/>
     
      </Routes>
      <Footer />
    </BrowserRouter>
  )
}

export default App
