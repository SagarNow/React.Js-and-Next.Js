"use client"
import React from 'react'

const hadlecopy = ()=> {
    alert("sudhar ja bro !")
}

const page = () => {
  return (
    <div className='bg-gradient-to-r from-[#0f2027] via-[#203a43] to-[#2c5364] h-screen w-screen flex items-center justify-center'>
        <p onCopy={hadlecopy}>hey dont copy that bro </p>
    </div>
  )
}

export default page