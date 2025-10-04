import { useState } from 'react'
import viteLogo from '/vite.svg'
import './App.css'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Details from './pages/details'
import Home from './pages/home'
import Favorites from './pages/favorites'

function App() {

  return (
    <div>
      <Navbar />
      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/favorites' element={<Favorites/>} />
        <Route path='/recipe-item/:id' element={<Details/>} />

      </Routes>

    </div>
   
  );
}
export default App
