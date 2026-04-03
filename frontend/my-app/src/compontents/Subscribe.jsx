import React from 'react'

const Subscribe = () => {
  return (
    <div className='my-[80px] flex  flex-col items-center gap-[10px]'>
      <h1 className=' capitalize font-bold text-3xl text-slate-700'>
        never miss the dea !!
      </h1>
      <p className=' capitalize text-md font-semibold text-gray-500'>
        subscribe to get the latest offers,new arrivals ,and exclusive discounts
      </p>
      <div className='border-[1px] flex min-w-[50%] '>
        <input type='email' placeholder='please enter email id '  className=' capitalize flex-1 p-[10px] outline-green-500'/>
        <button className=' capitalize py-[10px] px-[20px] bg-green-600 text-white'>
            subscribe
        </button>
      </div>
    </div>
  )
}

export default Subscribe
