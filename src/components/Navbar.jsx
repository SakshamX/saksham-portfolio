import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <nav className='  flex justify-around items-center px-6 md:px-16 py-6   bg-[#6366F1] text-white'>
      
      <h1 className='text-4xl font-semibold text-[#fcffff]'>
        Saksham's Portfolio
      </h1>

      <ul className='hidden md:flex gap-8 text-lg'>
        <li><Link to="/about" className='hover:text-[#8cb0b4]'>About</Link></li>
         <li><Link to="/skills" className='hover:text-[#8cb0b4]'>Skills</Link></li>
        <li><Link to="/education" className='hover:text-[#8cb0b4]'>Education</Link></li>
        <li> <Link to="/projects" className='hover:text-[#8cb0b4]'>Projects</Link></li>

      </ul>

    </nav>
  )
}

export default Navbar
