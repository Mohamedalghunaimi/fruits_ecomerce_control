import React from 'react'
import { useState } from 'react'
import { toast } from 'react-toastify'
import axios from 'axios'
import { useEffect } from 'react'
import { assets } from '../assets/greencart_assets/assets'


const Orders = () => {
    const [orders,setOrders] = useState([])
    const getAllOrders = async()=> {
        try {
            axios.defaults.withCredentials = true
            const {data} = await axios.get("http://localhost:5000/api/admin/allOrders")
            if(data.success) {
                setOrders(data.orders)
            }
        } catch (error) {
            console.log(error)
            toast.error(error.message)
        }

    }
    useEffect(()=>{
        getAllOrders()
    },[])



  return (
    <div className='flex-1 min-h-screen p-[20px]'>
        {
            orders.map((order)=> {
                return(<>
                <div className='p-[20px] border-[1px] border-[#ddd] flex items-center justify-between mt-[20px]'>
                    <div className='flex items-center gap-[10px] w-[300px]'>
                        <img src={assets.box_icon} alt='' />
                        <ul className='text-sm font-semibold text-slate-500'>
                            {order.items.map((item)=> {
                                return(<>
                                <li>
                                    {item.name} <span className='text-green-600 ml-[5px] text-lg'>x{item.quantity}</span>
                                </li>
                                
                                </>)
                            })}
                        </ul>
                    </div>
                    <div className='flex flex-col text-sm font-semibold text-slate-500  '>
                        <span>{order.address.firstName}</span>
                        <span>{order.address.street} {order.address.city}</span>
                        <span>{order.address.state} {order.address.zipcode}  {order.address.country} </span>
                        <span>{order.address.phone} </span>

                    </div>
                    <span className='font-bold text-xl'>
                        {order.amount}$
                    </span>
                    <ul className=' text-sm font-semibold text-slate-500  '>
                        <li>
                            method:{order.paymentMethod}
                        </li>
                        <li>
                            Date:{order.createdAt}
                        </li>
                        <li>
                            payment:{order.isPaid?"paid":"pending"}
                        </li>
                    </ul>

                </div>
                
                
                </>)
            })
        }
      
    </div>
  )
}

export default Orders
