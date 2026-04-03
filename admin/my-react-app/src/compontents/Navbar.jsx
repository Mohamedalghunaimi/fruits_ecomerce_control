import React, { useContext } from 'react'
import { assets } from '../assets/greencart_assets/assets'
import { context } from './Provider'

const Navbar = () => {
    const {logOut} = useContext(context)
  return (
    <>
    <div className='container mx-auto py-[20px] flex items-center justify-between'>
        <div>
            <img src={assets.logo} alt='' />
        </div>
        <div className='flex items-center gap-[10px] capitalize'>
            <span className=' capitalize font-semibold'>
                hi admin!
            </span>
            <span className='border-[1px] border-gray-600 py-[5px] px-[10px] rounded-full cursor-pointer'  onClick={()=> {
                logOut()
            }}>
                logout
            </span>
        </div>
      
    </div>
    <hr className='text-gray-400'></hr>
    </>

  )
}

export default Navbar
