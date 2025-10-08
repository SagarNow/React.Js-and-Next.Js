"use client"
import React from 'react'
import { useState } from 'react'
const page = () => {
    const [count, setCount] = useState(0)
      
const add = ()=> {
    setCount(count + 1)
}
const minus =() => {
    setCount(count - 1)
}
const reset = () => {
    setCount(0)
}
  return (
    <div className='min-h-screen flex items-center justify-center flex-col'>
        <button onClick={add}> add</button>
        <button onClick={minus}>minus</button>
        <button onClick={reset}> reset</button>
        <p>{count}</p>    </div>
  )
}

export default page