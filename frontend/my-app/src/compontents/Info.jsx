import React from 'react'
import { features } from '../greencart_assets/assets'


const Info = () => {
  return (
    <div className={` info flex justify-end items-center my-[80px] rounded-xl p-[50px]`}>
        <div className=' '>
            <h1 className=' capitalize text-green-500 font-semibold text-2xl mb-[10px]'>
                why we are the best?
            </h1>
            <ul className='flex flex-col gap-[10px]'>
                {
                    features.map((feature)=> {
                        return(<>
                        <li className='flex gap-[10px]'>
                            <img src={feature.icon} alt='' />
                            <div>
                                <h1 className='font-semibold text-gray-500 text-xl'>
                                    {feature.title}
                                </h1>
                                <p className='text-sm text-gray-600'>
                                    {feature.description}
                                </p>
                            </div>
                        </li>
                        </>)
                    })
                }
            </ul>

        </div>


    </div>
  )
}

export default Info
