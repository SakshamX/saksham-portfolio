import React from 'react'
import img from "../assets/img.png"
const Hero = () => {
  return (
    <section  className='bg-[#dae2e4] text-white min-h-[calc(100vh-80px)]  flex items-center '>
        <div className=' max-w-6xl mx-auto flex flex-col items-center justify-between px-6 w-full'>
            <div className='w-full text-center mb-20 pl-6 '>
                <h1 className='text-5xl font-semibold text-[#1d1414] leading-snug'>
                    Hi, I am {" "}
                    <span className='text-[#6366F1] '>Saksham</span>
                    <br />
                    and I am a passionate
                    <br />
                    <span className='text-[#6366F1] text-center'>Web Developer</span>
                </h1>
                
                    <button className=' mt-6 border border-[#6366F1] text-[#3e3e4e] hover:bg-[#6366F1] hover:text-black transition rounded  px-6 py-2 font-semibold '>Visit GitHub</button>
                
            </div>
        </div>
        <div className=' w-full mb-25 pr-6 flex justify-center'>
        <img src={img} alt="profile" className='w-84 h-84 rounded-full'  />
        </div>
    </section>
  )
}

export default Hero

