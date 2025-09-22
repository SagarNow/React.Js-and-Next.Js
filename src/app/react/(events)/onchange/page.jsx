"use client"
import React from 'react'
const handleChange = (e) => {
    console.log(e.target.value)
    
} 
const page = () => {
  return (
    <div className='bg-gradient-to-r from-[#0f2027] via-[#203a43] to-[#2c5364] h-screen flex items-center justify-center'>
        
        <input type="text" onChange={handleChange} className='px-4 py-2 border-2  hover:bg-white/10' />
        
    </div>
  )
}

export default page