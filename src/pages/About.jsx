import React from 'react'

const About = () => {
  return (
    <div className='flex flex-col items-center justify-center align-middle'>
      <h1 className='text-3xl font-bold text-center text-red-500'>This is about page</h1>

      <p className="flex  absolute top-[200px] items-center">
        <a
          className="px-6 py-2 bg-blue-600 text-white font-medium rounded-2xl 
         shadow-md hover:bg-blue-700 active:scale-95 
         focus:outline-none focus:ring-2 focus:ring-blue-400 
         transition duration-200 ease-in-out"
          href="/"
        >
          Home
        </a>
      </p>
    </div>
  )
}

export default About