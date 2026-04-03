import React from 'react'
import { dummyProducts } from '../greencart_assets/assets'
import { Link } from 'react-router-dom'

const BesSellers = () => {

    
  return (
    <>
    <div className='mt-[40px] mb-[20px]  text-gray-600 font-semibold capitalize text-3xl '>
        bestsellers
    </div>
    <div className='grid grid-flow-col overflow-x-scroll gap-[20px]'>
        {dummyProducts.splice(0,7).map((product)=> {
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

  )
}

export default BesSellers
