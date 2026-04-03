import React from 'react'
import { GrFormNextLink } from "react-icons/gr";

const Hero = () => {
  return (
    <div className={`mt-[50px]  hero   pl-[50px] flex items-center`}>
      <div className='w-[100%]'>
        <p className='text-[#1a237e] text-5xl font-bold capitalize h-auto mb-[20px] lg:max-w-[50%] '>
          freshness you can<br></br> trust,savings you will love!
        </p>
        <div className='flex items-center max-w-[400px] justify-between capitalize'>
          <button className='text-white font-semibold rounded-md bg-green-600 py-[10px] capitalize px-[20px]'>
            shop now
          </button>
          <div className='flex items-center gap-[10px] font-semibold'>
            explore deals
            <span>
              <GrFormNextLink/>
            </span>
          </div>
        </div>
      </div>
      
    </div>
  )
}

export default Hero
