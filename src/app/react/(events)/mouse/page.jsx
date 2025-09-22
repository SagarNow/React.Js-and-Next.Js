"use client"
import React from 'react'
        // mouse enter event function
        const handleMouseEnter = () => {
        alert('Mouse entered!')
        }
// ---------------------------------------------       
        // mouse leave event function
        const handleMouseLeave = () => {
        alert('Mouse left!')
        }
// ---------------------------------------------
        // onDoubleClick
        const onDoubleClick = ()=>
        {
                alert ('double clicked!')
        }
 
const page = () => {
return (

        <div className='h-screen flex items-center justify-center bg-gradient-to-r from-[#0f2027] via-[#203a43] to-[#2c5364] flex-col gap-4'>

              <button onMouseEnter={handleMouseEnter} className='px-4 py-2 bg-black text-white rounded-xl hover:bg-blue-700 animate-pulse'>
              hover me</button>
              {/* ------------------------------------------------------------------- */}
              <button  onMouseLeave={handleMouseLeave} className='px-4 py-2 bg-black text-white rounded-xl hover:bg-blue-700 animate-pulse'> hover me too ! </button>
              {/* ------------------------------------------------------------------- */}
              <button onDoubleClick={onDoubleClick} className='px-4 py-2 bg-black text-white rounded-xl hover:bg-blue-700 animate-pulse'>double click me</button>
              
        </div>
)
}

export default page