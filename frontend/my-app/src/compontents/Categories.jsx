import React from 'react'
import { categories } from '../greencart_assets/assets'
import { Link } from 'react-router-dom'

const Categories = () => {
  return (
    <>
    <div className='mt-[40px] mb-[20px]  text-gray-600 font-semibold capitalize text-3xl '>
        categories
    </div>
    <div className='grid grid-flow-col overflow-x-scroll gap-[20px]'>
        {categories.map((category)=> {
            return (<>
            <Link to={`/product/${category.path}`}>
            <div className={`min-w-[160px] overflow-hidden  border-[1px] py-[10px] bg-[${category.bgColor}] flex flex-col items-center gap-[5px] text-black `}  >
                <img src={category.image} className=' w-[90%] duration-[0.3s] hover:scale-[1.3]' alt=''/>
                <p className='  text-gray-600 font-bold capitalize'>
                  {category.text}
                </p>
            </div>
            </Link>
            
            </>)
        })}
    </div>

    </>
   
  )
}

export default Categories
