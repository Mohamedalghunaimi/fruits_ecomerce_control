import React, { useContext } from 'react'
import Navbar from '../compontents/Navbar'
import Footer from '../compontents/Footer'
import { assets } from '../greencart_assets/assets'
import { useNavigate } from 'react-router-dom'
import { context } from './Provider'
import axios from 'axios'
import { toast } from 'react-toastify'

const AddAddress = () => {
    const nav=useNavigate()
    const {address,setAddress} = useContext(context)
    const saveAddress = (e)=> {
        setAddress({...address,[e.target.name]:e.target.value})
    }
    const submitSave = async()=> {
        try {
            axios.defaults.withCredentials = true
            const {data} = await axios.post("http://localhost:5000/api/address/setAddress",{
                address
            })
            console.log(data)
            if(data.success) {
                nav("/cart")
            }else {
                
                nav("/cart")
            }
        } catch (error) {
            toast.error(error.message)
        }

    }
  return (
    <div className='flex flex-col min-h-screen gap-[100px]'>
        <div className='container mx-auto py-[20px]'>
            <Navbar />
        </div>
        <div className='flex-1 container mx-auto flex  gap-[50px] items-center '>
            <div className='w-[50%]'>
                <h1 className=' capitalize mb-[10px] font-bold text-xl text-slate-700'>add shopping address</h1>
                <div className='flex gap-[10px] flex-wrap justify-between'>
                    <input type='text' name='firstName' placeholder='first name' className='w-[49%] border-[1px] p-[10px] capitalize' onChange={(e)=> {
                        saveAddress(e)
                    }}/>
                    <input type='text' name='lastName'  placeholder='last name' className='w-[49%] border-[1px] p-[10px] capitalize'  onChange={(e)=> {
                        saveAddress(e)
                    }}/>
                    <input type='email'  name='email'  placeholder='email address' className='w-[100%] border-[1px] p-[10px] capitalize' onChange={(e)=> {
                        saveAddress(e)
                    }} />
                    <input type='text' name='street' placeholder='street' className='w-[100%] border-[1px] p-[10px] capitalize'  onChange={(e)=> {
                        saveAddress(e)
                    }}/>
                    <input type='text' name='city'  placeholder='city' className='w-[49%] border-[1px] p-[10px] capitalize'  onChange={(e)=> {
                        saveAddress(e)
                    }}/>
                    <input type='text' name='state'  placeholder='state' className='w-[49%] border-[1px] p-[10px] capitalize'  onChange={(e)=> {
                        saveAddress(e)
                    }}/>
                    <input type='number' name='zipcode'  placeholder='zipcode' className='w-[49%] border-[1px] p-[10px] capitalize' onChange={(e)=> {
                        saveAddress(e)
                    }} />
                    <input type='text' name='country' placeholder='country' className='w-[49%] border-[1px] p-[10px] capitalize' onChange={(e)=> {
                        saveAddress(e)
                    }} />
                    <input type='number' name='phone' placeholder='phone' className='w-[100%] border-[1px] p-[10px] capitalize' onChange={(e)=> {
                        saveAddress(e)
                    }} />
                    <button className='w-[100%] mt-[20px] text-white bg-green-600 capitalize py-[10px] rounded-lg' onClick={()=>{
                        submitSave()

                    }}>
                        save address
                    </button>
                </div>
            </div>
            <div className='flex-1 flex justify-end'>
                <img src={assets.add_address_iamge} alt="" className='w-[100%] max-w-[500px]' />
            </div>
            
        </div>
        <Footer/>
      
    </div>
  )
}

export default AddAddress
