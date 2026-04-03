import React, { useContext, useEffect, useState } from 'react'
import { GrFormPrevious } from "react-icons/gr";
import { context } from '../pages/Provider';
import axios from "axios"
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';

const Login = () => {
    const [state,setState] = useState("login")
    const {setShowLogin} = useContext(context)
    const [name,setName] = useState("")
    const [email,setEmail] = useState("")
    const [password,setPassword] = useState("")
    const {setIsAuth,isAuth} = useContext(context)
    const nav = useNavigate()

    const loginOrRegister = async() => {
        axios.defaults.withCredentials = true
        if(state==='login') {
            const {data} = await axios.post("http://localhost:5000/api/auth/login",{email,password})
            if(data.success) {
                setIsAuth(data.user)
                setShowLogin(false)
            }else {
                toast.error(data.message)
            }
        }
        else {
            const {data} = await axios.post("http://localhost:5000/api/auth/register",{email,name,password})
            if(data.success) {
                setIsAuth(data.user)
                setShowLogin(false)

            }else {
                toast.error(data.message)
            }       
        }
        

    }
    useEffect(()=> {
        if(isAuth) {
            nav(-1)

        }

    },[])


  return (
    <div className='top-0 z-[100] left-0 fixed flex items-center justify-center w-[100%] bg-[#0000004d] h-screen'>
        <div className='bg-white  p-[25px] rounded-2xl min-w-[400px] relative  '>
            <span className='absolute top-[10px] right-[10px] text-2xl cursor-pointer' onClick={()=> {
                setShowLogin(false)
            }}>
                <GrFormPrevious />
            </span>

            <p className='flex justify-center gap-[10px] items-center mb-[20px] capitalize text-3xl font-bold'>
                <span className='text-green-500'>user</span>
                <span>
                    {state}
                </span>
            </p>
            <form className=' capitalize flex flex-col gap-[20px]'>
                {(state!=="login")&&
                <div>
                    <p className='mb-[5px] text-gray-700'>name</p>
                    <input type='text' placeholder='' className='border-[1px] w-[100%] outline-green-500  p-[5px]' value={name} onChange={(e)=> {
                        setName(e.target.value)
                    }}/>
                </div>}
                <div>
                    <p className='mb-[5px] text-gray-700'>email</p>
                    <input type='email' placeholder='' className='border-[1px] w-[100%] outline-green-500  p-[5px]' value={email} onChange={(e)=> {
                        setEmail(e.target.value)
                    }} />
                </div>
                <div>
                    <p className='mb-[5px] text-gray-700'>password</p>
                    <input type='password' placeholder='' className='border-[1px] w-[100%] outline-green-500  p-[5px]'  value={password} onChange={(e)=> {
                        setPassword(e.target.value)
                    }} />                
                </div>
                {state!=="login"?<>
                <div>
                    i have already account ?<span className='text-green-500 ml-[5px] font-semibold cursor-pointer text-sm' onClick={()=> {
                        setState("login")
                    }}>
                        click here
                    </span>
                </div>
                </>:<>
                <div>
                    create an account ?<span className='text-green-500 ml-[5px] font-semibold cursor-pointer text-sm' onClick={()=> {
                        setState("sign up")
                    }}>
                        click here
                    </span>
                </div>
                
                
                </>}

                <button className='bg-green-600 text-white py-[10px] rounded-lg capitalize' onClick={(e)=> {
                    e.preventDefault()
                    loginOrRegister()

                }}>
                    {state}
                </button>
            </form>
        
        </div>
      
    </div>
  )
}

export default Login
