import React from 'react'
import sheet from "../assets/sheet.png"
import home from "../assets/home.png"
import nike from "../assets/nike.png"
import port from "../assets/port.png"
import form from "../assets/form.png"
import icoder from "../assets/icoder.png"
import bmaterio from "../assets/bmaterio.png"
const Projects = () => {
  return (
   <section>
    <h1 className='text-3xl md:text-4xl font-bold text-center text-[#8cb0b4] mb-16' >My Projects</h1>

    <div className='grid grid-cols-1 md:grid-cols-3 gap-8 justify-items-center p-6' >
        <div className='max-w-sm mx-auto bg-white shadow-lg rounded-2xl overflow-hidden hover:scale-105 transition duration-300'>
          
          <img
            src={home}
            alt='card'
            className='w-full h-72 object-cover'/>
    
          <div className='p-6 mt-3 flex flex-col gap-4 min-h-[170px] items-center '>
            <h2 className='text-xl font-bold  text-center '>Sheets Project</h2>
            
            <button className='px-4 py-2 mt-5 bg-[#6366F1] text-white rounded-lg items-center hover:bg-[#6fa3a9] '>
              Github
            </button>
          </div>
        </div>

        <div className='max-w-sm mx-auto bg-white shadow-lg rounded-2xl overflow-hidden hover:scale-105 transition duration-300'>
          
          <img
            src={sheet}
            alt='card'
            className='w-full h-72 object-cover'/>
    
          <div className='p-6 mt-3 flex flex-col gap-4 min-h-[170px] items-center '>
            <h2 className='text-xl font-bold  text-center '>Home Garden</h2>
            
            <button className='px-4 py-2 mt-5 bg-[#6366F1] text-white rounded-lg items-center hover:bg-[#6fa3a9] '>
              Github
            </button>
          </div>
        </div>

         <div className='max-w-sm mx-auto bg-white shadow-lg rounded-2xl overflow-hidden hover:scale-105 transition duration-300'>
          
          <img
            src={nike}
            alt='card'
            className='w-full h-72 object-cover'/>
    
          <div className='p-6 mt-3 flex flex-col gap-4 min-h-[170px] items-center '>
            <h2 className='text-xl font-bold  text-center '>Nike Web</h2>
            
            <button className='px-4 py-2 mt-5 bg-[#6366F1] text-white rounded-lg items-center hover:bg-[#6fa3a9] '>
              Github
            </button>
          </div>
        </div>

         <div className='max-w-sm mx-auto bg-white shadow-lg rounded-2xl overflow-hidden hover:scale-105 transition duration-300'>
          
          <img
            src={port}
            alt='card'
            className='w-full h-72 object-cover'/>
    
          <div className='p-6 mt-3 flex flex-col gap-4 min-h-[170px] items-center '>
            <h2 className='text-xl font-bold  text-center '>Portfolio Web</h2>
            
            <button className='px-4 py-2 mt-5 bg-[#6366F1] text-white rounded-lg items-center hover:bg-[#6fa3a9] '>
              Github
            </button>
          </div>
        </div>
        
        <div className='max-w-sm mx-auto bg-white shadow-lg rounded-2xl overflow-hidden hover:scale-105 transition duration-300'>
          
          <img
            src={form}
            alt='card'
            className='w-full h-72 object-cover'/>
    
          <div className='p-6 mt-3 flex flex-col gap-4 min-h-[170px] items-center '>
            <h2 className='text-xl font-bold  text-center '>Form Web</h2>
            
            <button className='px-4 py-2 mt-5 bg-[#6366F1] text-white rounded-lg items-center hover:bg-[#6fa3a9] '>
              Github
            </button>
          </div>
        </div>

        <div className='max-w-sm mx-auto bg-white shadow-lg rounded-2xl overflow-hidden hover:scale-105 transition duration-300'>
          
          <img
            src={icoder}
            alt='card'
            className='w-full h-72 object-cover'/>
    
          <div className='p-6 mt-3 flex flex-col gap-4 min-h-[170px] items-center '>
            <h2 className='text-xl font-bold  text-center '>Icoder</h2>
            
            <button className='px-4 py-2 mt-5 bg-[#6366F1] text-white rounded-lg items-center hover:bg-[#6fa3a9] '>
              Github
            </button>
          </div>
        </div>

        <div className='max-w-sm mx-auto bg-white shadow-lg rounded-2xl overflow-hidden hover:scale-105 transition duration-300'>
          
          <img
            src={bmaterio}
            alt='card'
            className='w-full h-72 object-cover'/>
    
          <div className='p-6 mt-3 flex flex-col gap-4 min-h-[170px] items-center '>
            <h2 className='text-xl font-bold  text-center '>Bmaterio</h2>
            
            <button className='px-4 py-2 mt-5 bg-[#6366F1] text-white rounded-lg items-center hover:bg-[#6fa3a9] '>
              Github
            </button>
          </div>
        </div>


        </div>

   </section>
  )
}

export default Projects
