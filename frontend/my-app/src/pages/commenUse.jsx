import React, { useContext } from 'react'
import { FaRegStar, FaStar } from 'react-icons/fa'
import { MdOutlineShoppingCart } from 'react-icons/md'
import { Link } from 'react-router-dom'
import { context } from './Provider'

const CommenUse = ({products}) => {
      const {cart,addToCart,updateAtCart} = useContext(context)
    
  return products.length? (
   <div className='container mx-auto flex-1 mb-[50px]'>
               <div className='grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-[20px]'>
                   {
                       products.map((product)=> {
                           return(<>
                           <div className='border-[1px] p-[10px] flex flex-col gap-[5px]'>
                               <img src={product.image[0]} alt="" className='w-[80%] m-auto '/>
                               <p className='text-gray-600 text-sm '>{product.category}</p>
                               <Link to={`/product/${product.category}/${product._id}`}>
                               <p className='text-2xl font-bold'>{product.name}</p>
                               </Link>
                               <p className='flex gap-[5px]'>
                                   {Array(4).fill(0).map(()=> {
                                       return(<>
                                       <span className='text-green-500'>
                                           <FaStar/>
                                       </span>
                                       
                                       </>)
                                   })}
                                   <span>
                                       <FaRegStar /> 
                                   </span>
                               </p>
                               <div className='flex justify-between items-center'>
                                   <p>
                                       <span className='text-2xl font-semibold mr-[3px] text-green-600'>
                                           {product.offerPrice}$
                                       </span>
                                       <span>{product.price}$</span>
                                   </p>
                                    {!cart[product._id]?<>
                                       <div className='flex items-center  rounded-md  border-[1px] border-[#ddd] cursor-pointer p-[7px] bg-slate-200' onClick={()=> {
                                        addToCart(product._id)
                                       }}>
                                       <span>
                                           <MdOutlineShoppingCart/>
                                       </span>
                                       <span className=' capitalize'>
                                           add
                                       </span>  
                                       </div>                                 
                                       </>:<>
                                       <div className='flex items-center gap-[7px] rounded-md font-bold text-2xl bg-slate-200 p-[5px] '>
                                        <span className='cursor-pointer'  onClick={()=> {
                                            updateAtCart(product._id,"-")

                                        }}>
                                            -
                                        </span>
                                        <span>
                                            {cart[product._id]}
                                        </span>
                                        <span className='cursor-pointer'  onClick={()=> {
                                            updateAtCart(product._id,"+")

                                        }}>
                                            +
                                        </span>

                                       </div>
                                       
                                       
                                       </>
                                    }

   
                               </div>
                           </div>
                           
                           </>)
                       })
                   }
               </div>
           </div>
  ):(<div className='flex-1 flex items-center justify-center capitalize font-semibold text-2xl text-slate-700'>
    there is no items
  </div>)
}

export default CommenUse
