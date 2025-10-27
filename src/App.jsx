import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Navbar from './Components/Navbar'
import Home from './Components/Home'
import About from './Components/About'
import Menu from './Components/Menu'
import FoodGallry from './Components/FoodGallry'
import Contact from './Components/Contact'
import Service from './Components/Service'

function App() {
  return (
    <div>
      <BrowserRouter>
      <Navbar/>
        <Routes>
          <Route path='/' element={<Home/>} />
          <Route path='/about' element={<About/>} />
          <Route path='/menu' element={<Menu/>} />
          <Route path='/gallery' element={<FoodGallry/>} />
          <Route path='/contact' element={<Contact/>} />
          <Route path='/service' element={<Service/>} />
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App