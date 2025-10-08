import React from 'react'

const Products = ({...props}) => {
  
  return (
    <div className=" flex flex-col items-center  justify-center">
      <div className="  items-center border-2 border-gray-900 p-2 rounded-md  hover:bg-gray-900 hover:text-white">



        <img src={props.img} alt="Product" className='w-20 h-20' />

        <p className='text-xl font-bold'>{props.name}</p>
        <p className='text-xl font-bold'>{props.price}</p>
        

      </div>
    </div>
  );
}

export default Products

