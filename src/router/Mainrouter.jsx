import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from '../pages/Home'
import Author from '../pages/Author'
import About from '../pages/About'

const Mainrouter = () => { 
  return (
    <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/about' element={<About/>} />
        <Route path='/author' element={<Author/>} />
    </Routes>
  )
}

export default Mainrouter