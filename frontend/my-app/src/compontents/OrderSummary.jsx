import React, {  useContext, useEffect, useState } from 'react'
import { context } from '../pages/Provider'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import { toast } from 'react-toastify'

const OrderSummary = () => {

        const {setCart,getTotalAmount,address,setAddress,cartDetails} = useContext(context)
        const nav = useNavigate()
        const [method,setMethod] = useState("cash on delivery")
        const getAddress =async()=> {
            try {
                axios.defaults.withCredentials = true
                const {data} = await axios.get("http://localhost:5000/api/address/getAddress")
                if(data.success) {
                    setAddress(data.address)
                }
                else {
                    toast.error(data.message)
                }
            } catch (error) {
                toast.error(error.message)
            }

        }
        useEffect(()=> {
            getAddress()

        },[])

        const setOrder = async()=> {
            try {
                /*
                if(!address||!method) {
                    return toast.error("missing details")
                } */
                if(method==='cash on delivery'&&!address) {
                    return toast.error("missing address")
                }

                axios.defaults.withCredentials = true
                const {data} = await axios.post("http://localhost:5000/api/order/add",{
                    address,items:cartDetails,paymentMethod:method,amount:getTotalAmount()+0.02*getTotalAmount()
                })
                if(data.success) {
                    setAddress({})
                    setMethod("cash on delivery")
                    setCart({})
                    nav("/orders")

                }
                else {
                    toast.error(data.message)
                }
            } catch (error) {
                toast.error(error.message)
            }
        }
    
  return (
    <div className='flex-1 bg-slate-200 flex flex-col gap-[10px] p-[20px] capitalize rounded-xl'>
        <h1 className='text-center text-xl font-semibold text-gray-800'>order summary</h1>
            <h1 className='uppercase text-sm font-semibold'>delivery address</h1>
            <div className='flex gap-[5px] items-center justify-between '>
                {address?<>
                {address.city} {address.country} {address.state} {address.street}
                
                
                </>:<>
                <span>no address found</span>
                
                </>}
                <span className='text-green-500 font-bold hover:underline cursor-pointer' onClick={()=> {
                    nav("/addAddress")
                }}>
                    Change
                </span>
            </div>
            <div>
                <h1>payment method</h1>
                <select className='w-[100%] cursor-pointer p-[10px] outline-none border-[1px] capitalize mt-[10px]' onChange={(e)=> {
                    setMethod(e.target.value)
                }} >
                    <option value={"cash on delivery"}>
                        cash on delivery
                    </option>
                    <option value={"online payment"}>
                        online payment
                    </option>
                </select>
            </div>
            <div className='flex item-center justify-between'>
                <span>
                    price
                </span>
                <span>
                    {getTotalAmount()}$
                </span>
            </div>
            <div className='flex item-center justify-between'>
                <span>
                    shipping fee
                </span>
                <span className='text-green-500 font-semibold capitalize'>
                    free
                </span>
            </div>
            <div className='flex item-center justify-between'>
                <span>
                    taxs(2%)
                </span>
                <span>
                    {(0.02*getTotalAmount()).toFixed(2)}$
                </span>
            </div>
            <div className='flex item-center justify-between'>
                <span>
                    total amount :
                </span>
                <span>
                    {0.02*getTotalAmount()+getTotalAmount()}$
                </span>
            </div>
            <butto className="bg-green-600 cursor-pointer text-white capitalize text-center py-[10px] rounded-lg" onClick={()=> {
                setOrder()

            }}>
                place order
            </butto>
        </div>
      
  )
}

export default OrderSummary
