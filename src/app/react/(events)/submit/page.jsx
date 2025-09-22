"use client"
import React from 'react'
const handleSubmit = () => {
    alert('form submitted')
}
const page = () => {
  return (
    <div className='h-screen flex items-center justify-center bg-gradient-to-r from-[#0f2027] via-[#203a43] to-[#2c5364] flex-col gap-4'>
        <form onSubmit={handleSubmit}>
            <input type="text" className='px-4 py-2 border-2 hover:bg-white/10'/>
            <button type="submit" className='px-4 py-2 bg-black text-white rounded-xl ml-2'>Submit</button>
        </form>
    </div>
  )
}

export default page