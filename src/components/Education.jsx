import React from 'react'
import edubg from "../assets/edubg.png"

const Education = () => {
  return (
    <section className='py-20 px-6 bg-cover bg-center bg-no-repeat relative' style={{ backgroundImage: `url(${edubg})`}}>


{/* content */}

<div className='relative z-10 max-w-5xl mx-auto'>

    <h1 className='text-5xl text-center font-bold text-gray-800 mb-12'>Education</h1>


< div className='space-y-8'>

    {/* 10th */}

    <div className='bg-white/90 backdrop-blur-md rounded-2xl p-6 shadow-md border border-blue-300 hover:shadow-lg transition duration-300'>
    <div className='flex justify-between items-center mb-2'>

    <h2 className='text-xl font-bold text-gray-800'>Class 10th</h2>
    <span className="bg-gray-200 px-3 py-1 rounded-full text-sm text-gray-700">
                2022
              </span>
</div>
              <p className="text-gray-600 mt-2">
              Happy Child Model School
              </p>

        </div>

    {/* 12th */}

    <div className='bg-white/90 backdrop-blur-md rounded-2xl p-6 shadow-md border border-blue-300 hover:shadow-lg transition duration-300'>
    <div className='flex justify-between items-center mb-2'>

    <h2 className='text-xl font-bold text-gray-800'>Class 12th</h2>
    <span className="bg-gray-200 px-3 py-1 rounded-full text-sm text-gray-700">
                2024
              </span>
</div>

              <p className="text-gray-600 mt-2">
              Govt Co-ed Sr Sec School, Site 2, Sec 3, Dwarka
            </p>

        </div>


    {/* Engineering */}

    <div className='bg-white/90 backdrop-blur-md rounded-2xl p-6 shadow-md border border-blue-300 hover:shadow-lg transition duration-300'>
    <div className='flex justify-between items-center mb-2'>

    <h2 className='text-xl font-bold text-gray-800'>B.tech</h2>
    <span className="bg-gray-200 px-3 py-1 rounded-full text-sm text-gray-700">
                Currently
              </span>
</div>

              <p className="text-gray-600 mt-2">
              IITM College Of Engineering
            </p>

        </div>


        </div>

</div>




    </section>
  )
}

export default Education


// import React from 'react'
// import edubg from "../assets/edubg.png";

// const Education = () => {
//   return (
//     <section 
//       className='py-20 px-6 bg-cover bg-center bg-no-repeat relative'
//       style={{ backgroundImage: `url(${edubg})` }}
//     >

//       {/* Overlay */}
//       <div className='absolute inset-0 bg-white/80 backdrop-blur-sm'></div>

//       {/* Content */}
//       <div className='relative z-10 max-w-5xl mx-auto'>

//         <h1 className='text-3xl font-bold text-gray-800 mb-12'>
//           Education
//         </h1>

//         <div className='space-y-8'>

//           {/* 10th */}
//           <div className='bg-white/90 backdrop-blur-md rounded-2xl p-6 shadow-md border border-blue-300 hover:shadow-lg transition duration-300'>
//             <div className='flex justify-between items-center mb-2'>
//               <h2 className='text-xl font-bold text-gray-800'>Class 10th</h2>
//               <span className="bg-gray-200 px-3 py-1 rounded-full text-sm text-gray-700">
//                 2022
//               </span>
//             </div>

//             <p className="text-gray-600 mt-2">
//               Happy Child Model School
//             </p>
//           </div>

//           {/* 12th */}
//           <div className='bg-white/90 backdrop-blur-md rounded-2xl p-6 shadow-md border border-blue-300 hover:shadow-lg transition duration-300'>
//             <div className='flex justify-between items-center mb-2'>
//               <h2 className='text-xl font-bold text-gray-800'>Class 12th</h2>
//               <span className="bg-gray-200 px-3 py-1 rounded-full text-sm text-gray-700">
//                 2024
//               </span>
//             </div>

//             <p className="text-gray-600 mt-2">
//               Govt Co-ed Sr Sec School, Dwarka
//             </p>
//           </div>

//           {/* Engineering */}
//           <div className='bg-white/90 backdrop-blur-md rounded-2xl p-6 shadow-md border border-blue-300 hover:shadow-lg transition duration-300'>
//             <div className='flex justify-between items-center mb-2'>
//               <h2 className='text-xl font-bold text-gray-800'>B.Tech</h2>
//               <span className="bg-gray-200 px-3 py-1 rounded-full text-sm text-gray-700">
//                 Currently
//               </span>
//             </div>

//             <p className="text-gray-600 mt-2">
//               IITM College Of Engineering
//             </p>
//           </div>

//         </div>
//       </div>

//     </section>
//   )
// }

// export default Education