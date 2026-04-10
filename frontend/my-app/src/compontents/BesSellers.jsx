import React, { useContext, useEffect, useState } from 'react'
import { dummyProducts } from '../greencart_assets/assets'
import { Link } from 'react-router-dom'
import { context } from '../pages/Provider'

const BesSellers = () => {
    const {products} = useContext(context)
 


    
  return products.length? (
    <>
    <div className='mt-[40px] mb-[20px]  text-gray-600 font-semibold capitalize text-3xl '>
        bestsellers
    </div>
    <div className='grid grid-cols-7 overflow-x-auto gap-[20px]'>
        {products.slice(0,7).map((product)=> {
            return (<>
            <Link to={`/product/${product.category}/${product._id}`}>
            <div className={`min-w-[160px] border-[1px] py-[10px]  flex flex-col items-center gap-[5px] text-black `}  >
                <img src={product.image[0]} className=' w-[90%]' alt=''/>
                <p className='  text-gray-600 font-bold capitalize'>
                {product.name}
                </p>
            </div>
            </Link>
            
            </>)
        })}
    </div>
    </>

  ):(<></>)
}

export default BesSellers
