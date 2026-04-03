import React from 'react'
import { IoAddCircleSharp } from "react-icons/io5";
import { FaListUl } from "react-icons/fa";
import { LiaFirstOrderAlt } from "react-icons/lia";
import { useLocation, useNavigate } from 'react-router-dom';

const Sidebar = () => {
    const location = useLocation()
    const nav = useNavigate()
  return (
    <div className= 'w-[20%] text-gray-800 flex flex-col gap-[10px] pt-[30px] pl-[20px]  border-r-gray-400 border-r-[1px] min-h-screen'>
        <div className={`flex  justify-center lg:justify-start items-center gap-[10px] cursor-pointer capitalize p-[10px] ${location.pathname==="/"?"bg-green-100  border-r-[5px] border-r-green-700":""} `}onClick={()=> {
            nav("/")
        }}>
            <span className='text-2xl'>
                <IoAddCircleSharp/>
            </span>
            <span className='text-lg font-semibold hidden lg:block'>
                add item
            </span>
        </div>
        <div className={`flex justify-center lg:justify-start items-center gap-[10px] cursor-pointer capitalize p-[10px] ${location.pathname==="/list"?"bg-green-100  border-r-[5px] border-r-green-700":""} `}onClick={()=> {
            nav("/list")
        }}>
            <span className='text-2xl'>
                <FaListUl/>
            </span>
            <span className='text-lg font-semibold  hidden lg:block'>
                product list
            </span>
        </div>
        <div className={`flex justify-center lg:justify-start items-center gap-[10px] cursor-pointer capitalize p-[10px] ${location.pathname==="/orders"?"bg-green-100  border-r-[5px] border-r-green-700":""} `}onClick={()=> {
            nav("/orders")
        }}>
            <span className='text-2xl'>
                <LiaFirstOrderAlt/>
            </span>
            <span className='text-lg font-semibold  hidden lg:block'>
                orders
            </span>
        </div>
      
    </div>
  )
}

export default Sidebar
