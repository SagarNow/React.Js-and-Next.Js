"use client"
import React, { useState , useEffect } from 'react'
const page = () => {

const [count, setCount] = useState(0);

// use effect  :- useEffect is a React Hook that lets you perform side effects in a functional component.
//----------------------------------------------------------------------------------------------------------------------------------
// It runs after the component renders (mounting) and can be used for tasks like fetching data, updating the DOM, setting up timers,

useEffect(()=>{
    console.log("counter mounted!")
},[]) // [] :- dependency array ,/  effect run when mounting
//---------------------------------------------------------
// updatation :- jab kuch update ho tab kuch run kre 
useEffect(()=>{
    console.log("user updated counter!")
},[count]) // dependency :- now it will run when this value god updated 



const onchange = ()=>{
    setCount(count + 1)
}

const onchange2 = ()=>{
    setCount(count - 1)
}

const onchange3 = ()=>{
    setCount(0)
}



return (



    <div className='bg-gradient-to-r from-[#0f2027] via-[#203a43] to-[#2c5364] h-screen flex flex-col justify-center items-center gap-2'>
        <div className='flex p-3 rounded-full text-2xl font-bold bg-white/10 border-2 border-white/10'>{count}</div>

            <div className='h-50 w-100 bg-white/10 rounded-lg border-2 border-white/10 flex items-center justify-center cursor-pointer flex-col gap-2'> 
                    <button onClick={onchange} className='p-2 rounded-full bg-teal-200 border-2 border-white/10'>Increment</button>
                    <button onClick={onchange2} className='p-2 rounded-full bg-teal-200 border-2 border-white/10'>Decrement</button>
                    <button onClick={onchange3} className='p-2 rounded-full bg-teal-200 border-2 border-white/10'>Reset</button>

            </div>

    </div>
)
}

export default page