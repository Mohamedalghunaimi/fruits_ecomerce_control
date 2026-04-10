import React, { useContext, useEffect } from 'react'
import { context } from './Provider'
import Navbar from '../compontents/Navbar'
import Footer from '../compontents/Footer'
import { CiCircleRemove } from "react-icons/ci";
import { GrFormPreviousLink } from "react-icons/gr";
import { useNavigate } from 'react-router-dom'
import OrderSummary from '../compontents/OrderSummary'

const Cart = () => {
    const {cart,removeFromCart,updateFromCart,cartDetails,setCartDetails,products} = useContext(context)
    const nav= useNavigate()
    const getCartDetails = () => {
        let temple = []
        
        for(let item of Object.keys(cart)) {
            const product = products.find((ele)=> ele._id===item)
            temple.push({...product,quantity:cart[item]})
        }
        setCartDetails(temple)
    }
    useEffect(()=> {
        getCartDetails()
        

    },[cart,products])
    

  return   (
      <div className='flex flex-col min-h-screen'>
        <div className='container mx-auto py-[20px] border-b-[1px]'>
            <Navbar />
        </div>
        <div className='container mx-auto flex-1 flex gap-[20px] flex-wrap my-[20px] justify-start items-start'>
            {cartDetails.length>0?<>
            <table className='p-[20px] overflow-x-scroll block lg:table   lg:w-[70%] border-[1px]  text-center' >
                <thead className=' capitalize text-xl font-bold '>
                    <tr>
                        <td>
                            image
                        </td>
                        <td>
                            name
                        </td>
                        <td>
                            weight
                        </td>
                        <td>
                            quantity
                        </td>
                        <td>
                            subtotal
                        </td>
                        <td>
                            action
                        </td>
                    </tr>
                </thead>
                <tbody>
                    {
                        cartDetails.map((product)=> {
                            return(<>
                            <tr>
                                <td>
                                    <img src={product.image[0]} alt="" className='w-[100px] h-[100px] mx-auto' />
                                </td>
                                <td>
                                    {product.name}
                                </td>
                                <td>
                                    N/A
                                </td>
                                <td>
                                    <input type='number' className='border-[1px]' value={product.quantity} min={1} onChange={(e)=> {
                                        updateFromCart(product._id,e.target.value)
                                    }}/>
                                </td>
                                <td>
                                    ${product.offerPrice*product.quantity}
                                </td>
                                <td>
                                    <span onClick={()=> {
                                        removeFromCart(product._id)
                                    }} className='w-fit block mx-auto text-red-700 font-bold text-2xl cursor-pointer'>
                                    <CiCircleRemove />
                                    </span>
                                </td>
                            </tr>
                            </>)
                        })
                    }
                </tbody>
            <div className='flex items-center  text-green-500 cursor-pointer gap-[5px] capitalize' onClick={()=> {
                nav("/products")
            }}>
                <span className='text-xl'>
                <GrFormPreviousLink/>
                </span>
                continue to shopping
            </div>
            </table>
            <OrderSummary />

            </>:<>
            <h1 className='text-center font-bold mt-[20px] capitalize'>no product in cart</h1>
            </>}
        </div>
        <Footer/>
        
      </div>
  )
}

export default Cart
