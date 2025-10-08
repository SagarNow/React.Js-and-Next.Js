"use client"
import React from 'react'
import {useState} from 'react'
const page = () => {
// --------set count state---------------------------------------
    const [count, setCount] = useState(0)

    const increment = ()=>{
        setCount(count + 1)


    }

    const decrement = ()=>{
        setCount(count - 1)
    }
    const reset = ()=>{
        setCount(0)
    }
// -----------------------------------------------------------------
// ----------on change using use state


// -----------------------------------------------------------------

const [text, setText] = useState("")

const onchange = (e)=>{
    setText(e.target.value)
    console.log(text)
}



return (
<div className=' flex flex-col justify-center items-center h-screen bg-gradient-to-r from-[#0f2027] via-[#203a43] to-[#2c5364] '>
 <div className='flex flex-col space-y-4 bg-white/10 p-4 rounded-xl'>  

    <div>
    <h1>{count}</h1>
    </div>

    <div>
    <button onClick={increment}>Increment</button>
    </div>
    
    <div>
    <button onClick={decrement}>Decrement</button>
    </div>
    <div>
    <button onClick={reset}>Reset</button>
    </div>
</div> 
{/* --------------------------------------------- */}
<br />
<div className=' flex flex-col space-y-4 bg-white/10 p-4 rounded-xl '>

        <input type="text" placeholder='type something ' className='sagar border-2 bg-blue/10 p-2 rounded-xl'
        onChange={onchange}/>
     
<h1> you are typing:- {text}</h1>

</div>
</div>

)
}

export default page