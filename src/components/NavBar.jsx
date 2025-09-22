import React from 'react'
import { Link, NavLink } from 'react-router-dom'

const NavBar = () => { 
  return (
    <div className='w-full h-[60px] bg-slate-600 flex items-center justify-between px-10 font-[500] text-[1.3rem] border-b-2 border-gray-950'>
        <h1 className='text-white'>GitHUB</h1>
        <ul className=' flex gap-5'>
            <NavLink className={(e) => e.isActive ? 'text-white' : ''} to='/' >Home</NavLink>
            <NavLink className={(e) => e.isActive ? 'text-white' : ''} to='/about' >About</NavLink>
            <NavLink className={(e) => e.isActive ? 'text-white' : ''} to='/author' >Author</NavLink>
        </ul>
    </div>
  )
}

export default NavBar