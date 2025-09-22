"use client"
import React from 'react'

const page = () => {

        const handleClick = () => {
        alert('Button clicked!')
        console.log('Button clicked!')
        
        }
  return (
      <div className='h-screen flex items-center justify-center bg-gradient-to-r from-[#0f2027] via-[#203a43] to-[#2c5364]'>

           <button onClick={handleClick} className='px-4 py-2 bg-black text-white rounded-xl hover:bg-blue-700 animate-pulse'>Click Me</button>
      </div>
  )
  }

export default page