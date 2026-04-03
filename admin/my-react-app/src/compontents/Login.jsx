import axios from 'axios'
import React, { useContext, useState } from 'react'
import { context } from './Provider'

const Login = () => {
    const {admin,setAdmin} = useContext(context)
    const [email,setEmail] = useState("")
    const [password,setPassword] = useState("")
    const adminLogin = async()=> {
        try{
        axios.defaults.withCredentials = true
        const {data} = await axios.post("http://localhost:5000/api/admin/login",{email,password})
        if(data.success) {
            setAdmin(true)
        }
        }catch(error) {
            console.log(error)
        }
        


    }

  return (
    <div className='w-[100%] h-screen flex justify-center items-center'>
        <div className='flex flex-col gap-[20px] p-[30px] w-[400px]    rounded-xl shadow-xl border-[1px] border-[#ddd]'>
            <h1 className='text-center capitalize text-2xl  font-semibold'>
                <span className='mr-[5px] text-green-500'>
                    seller
                </span>
                login
            </h1>
            <form  className='flex flex-col gap-[20px]'>
                <input type='email' placeholder='enter admin email' className='border-[1px] outline-none p-[5px] ' value={email} onChange={(e)=> {
                    setEmail(e.target.value)

                }}/>
                <input type='password' placeholder='enter admin password' className='border-[1px] outline-none p-[5px] ' value={password} onChange={(e)=> {
                    setPassword(e.target.value)

                }} />
                <button className='bg-green-600 text-white py-[10px] text-lg rounded-lg cursor-pointer' onClick={(e)=> {
                    e.preventDefault()
                    adminLogin()
                }}>
                    login
                </button>
            </form>
        </div>
      
    </div>
  )
}

export default Login
