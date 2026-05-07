import React from 'react'
import html from "../assets/html.png"
import css from "../assets/css.png"
import bootstrap from "../assets/bootstrap.png"
import js from "../assets/js.png"
import react from "../assets/react.png"
import skillbg from "../assets/skillbg.png"


const Skills = () => {
  return (
    <section className='py-20 px-6 bg-cover bg-center bg-no-repeat relative' style={{ backgroundImage: `url(${skillbg})`}} id='skills' >
        <h1 className='text-3xl md:text-4xl font-bold text-center text-[#8cb0b4] mb-16' >My Skills</h1>


    <div className='grid grid-cols-1 md:grid-cols-3 gap-8 justify-items-center p-6' >
    <div className='max-w-sm mx-auto bg-white shadow-lg rounded-2xl overflow-hidden hover:scale-105 transition duration-300'>
      
      <img
        src={html}
        alt='card'
        className='w-full h-72 object-cover'/>

      <div className='p-6 mt-3 flex flex-col gap-4 min-h-[170px] items-center '>
        <h2 className='text-xl font-bold  text-center '>Defines Headings, Lists, Links</h2>
        
        <button className='px-4 py-2 mt-5 bg-[#1f5c64] text-white rounded-lg items-center hover:bg-[#6fa3a9] '>
          HTML
        </button>
      </div>
    </div>

    <div className='max-w-sm mx-auto bg-white shadow-lg rounded-2xl overflow-hidden hover:scale-105 transition duration-300'>
      
      <img
        src={css}
        alt='card'
        className='w-full h-72 object-cover'/>

      <div className='p-6 mt-3 flex flex-col gap-4 min-h-[170px] items-center '>
        <h2 className='text-xl font-bold  text-center '>Create Smooth Visual Transition</h2>
        
        <button className='px-4 py-2 mt-5 bg-[#1f5c64] text-white rounded-lg items-center hover:bg-[#6fa3a9]'>
          CSS
        </button>
      </div>
    </div>

    <div className='max-w-sm mx-auto bg-white shadow-lg rounded-2xl overflow-hidden hover:scale-105 transition duration-300'>
      
      <img
        src={bootstrap}
        alt='card'
        className='w-full h-72 object-cover'/>

      <div className='p-6 mt-3 flex flex-col gap-4 min-h-[170px] items-center '>
        <h2 className='text-xl font-bold  text-center '>Fast, Class-Based Styling</h2>
        
        <button className='px-4 py-2 mt-5 bg-[#1f5c64] text-white rounded-lg items-center hover:bg-[#6fa3a9] '>
          BOOTSTRAP
        </button>
      </div>
    </div>

<div className=' md:col-span-3 flex justify-center gap-8 mt-8 '>

    <div className='max-w-sm mx-auto bg-white shadow-lg rounded-2xl overflow-hidden hover:scale-105 transition duration-300'>
      
      <img
        src={js}
        alt='card'
        className='w-full h-72 object-cover'/>

      <div className='p-6 mt-3 flex flex-col gap-4 min-h-[170px] items-center '>
        <h2 className='text-xl font-bold  text-center '>Used For Front And Backend</h2>
        
        <button className='px-4 py-2 mt-5 bg-[#1f5c64] text-white rounded-lg items-center hover:bg-[#6fa3a9] '>
          JAVASCRIPT
        </button>
      </div>
    </div>

    <div className='max-w-sm mx-auto bg-white shadow-lg rounded-2xl overflow-hidden hover:scale-105 transition duration-300'>
      
      <img
        src={react}
        alt='card'
        className='w-full h-72 object-cover'/>

      <div className='p-6 mt-3 flex flex-col gap-4 min-h-[170px] items-center '>
        <h2 className='text-xl font-bold  text-center '>Combine HTML Structure With Logic</h2>
        
        <button className='px-4 py-2 mt-5 bg-[#1f5c64] text-white rounded-lg items-center hover:bg-[#6fa3a9] '>
          REACT
        </button>
      </div>
    </div>
</div>
    </div>
  </section>
  )
}

export default Skills
