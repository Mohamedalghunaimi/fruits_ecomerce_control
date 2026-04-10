import React, {  useEffect, useState } from 'react'
import Navbar from '../compontents/Navbar'
import Footer from '../compontents/Footer'
import axios from 'axios'


const MyOrders = () => {
    const [myOrders,setMyOrders] = useState([])
    const getOrders = async()=> {
        try {
            axios.defaults.withCredentials = true
            const {data} = await axios.get("http://localhost:5000/api/order/orders")
            if(data.success) {
                setMyOrders(data.orders)
            }else {
                //toast.error(data.message)
                //nav("/login")


            }
        } catch (error) {
            //toast.error(error.message)
        }

    }
    useEffect(()=> {
        getOrders()

    },[])
  return  (
    <div className='flex flex-col min-h-screen '>
        <div className='container mx-auto py-[20px]'>
            <Navbar />
        </div>
        {myOrders.length?
        <div className='flex-1 container mx-auto'>
            <h1>
                my orders
            </h1>
            <div>
                {
                    myOrders.map((item)=> {
                        return(<>
                        <div className='border-[1px] capitalize mb-[10px] p-[20px]'>
                            <div className='flex justify-between items-center mb-[20px]'>
                                <span>
                                    id:{item._id}
                                </span>
                                <span>
                                    payment method:<span>
                                        {item.paymentMethod}
                                    </span>
                                </span>
                                <span>
                                    total amount :
                                    <span>
                                        {item.amount}$
                                    </span>
                                </span>
                            </div>
                            {
                                item.items.map((element)=> {
                                    return(<>
                                    <div className='flex justify-between items-center mb-[10px]'>
                                        <div className='flex gap-[10px] items-center'>
                                            <div className='border-[1px]'>
                                                <img src={element.image[0]} className='w-[100px] h-[100px]' alt='' />
                                            </div>
                                            <div className='flex flex-col'>
                                                <span>
                                                    {element.name}
                                                </span>
                                                <span>
                                                    category:{element.category}
                                                </span>
                                            </div>
                                        </div>
                                        <div className='flex flex-col gap-[5px]'>
                                            <span>
                                                quantity:{element.quantity}
                                            </span>
                                            <span>
                                                status:{item.status}
                                            </span>
                                            <span>
                                                date:{item.updatedAt}
                                            </span>

                                        </div>
                                        <span>
                                            amount:{element.offerPrice * element.quantity}$

                                        </span>
                                    </div>
                                    
                                    </>)
                                })
                            }
                        </div>
                        
                        
                        
                        </>)
                    })
                }

            </div>

        </div>
        :<div className=' flex-1 w-full flex justify-center items-center capitalize text-slate-700 text-2xl font-bold'>
            there is no order yet
        </div>}

        <Footer />
      
    </div>
  )
  

}

export default MyOrders
