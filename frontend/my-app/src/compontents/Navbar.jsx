import React, { useContext} from 'react'
import { assets } from '../greencart_assets/assets'
//import { Link } from 'react-router-dom'
import { FaSearch } from "react-icons/fa";
import { MdOutlineShoppingCart } from "react-icons/md";
import { context } from '../pages/Provider';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';


const Navbar = () => {
    
    const {setShowLogin,search,setSearch,totalNumberInCart,isAuth,setIsAuth,setCart,setAddress,products} = useContext(context)
    const nav = useNavigate()
    const location = useLocation()
    const filterBySearch = ()=> {
        const product = products.find((item)=> {
            if(item.name.toLowerCase()===search.toLowerCase()) {
                return true
            }
            return false
        })
        return product
    }
    const logout = async()=> {
        try {
            const{data} = await axios.get("http://localhost:5000/api/auth/logout")
            if(data.success) {
                setIsAuth(false)
                setCart({})
                setAddress({})
                

                
            }
            else {
            toast.error(data.message)

            }
        } catch (error) {
            toast.error(error.message)
            
        }
    }


  return (
    <div className='flex items-center gap-[10px]'>
        <div>
            <Link to={"/"}>
                <img src={assets.logo} alt='' className='w-[200px] h-[100px]'/>
            </Link>
        </div>
        <ul className='flex items-center font-semibold text-gray-700 flex-1 justify-end gap-[20px] capitalize'>
            <li className={`cursor-pointer hidden lg:flex  ${location.pathname==="/"?"underline":""}`} onClick={()=> {
                nav("/")
            }}>
                home
            </li>
            <li className={`cursor-pointer hidden lg:flex  ${location.pathname==="/products"?"underline":""}`}  onClick={()=> {
                nav("/products")
            }}>
                all products
            </li>
            <li className={`cursor-pointer hidden lg:flex  ${location.pathname==="/contact"?"underline":""}`}onClick={()=> {
                nav("/contact")
            }}>
                contact
            </li>
            <li  className='hidden lg:flex items-center border-[2px] border-gray-400 px-[10px] py-[5px] rounded-full min-w-[300px]  '>
                <input type='text' value={search} placeholder='search products' className='flex-1 outline-none' onKeyDown={(e)=> {
                    if(e.key==="Enter") {
                        const searchProduct = filterBySearch()
                        setSearch("")
                        if(searchProduct) {
                            nav(`/product/${searchProduct.category}/${searchProduct._id}`)
                        }else {
                            
                        }

                    }
                }} onChange={(e)=> {
                    setSearch(e.target.value)
                }} />
                <span>
                    <FaSearch />
                </span>
            </li>
            {
                isAuth&&
            <li className='relative  cursor-pointer' onClick={()=> {
                if(isAuth) {
                    nav("/cart")
                }else {
                    setShowLogin(true)
                }
            }}>
                <div className='text-4xl'>
                    <MdOutlineShoppingCart />
                </div>
                <div className='rounded-full top-0 right-0 bg-green-500 text-white w-[18px] h-[18px] flex justify-center items-center absolute'>
                    {totalNumberInCart()}
                </div>
            </li>
            }

                {!isAuth?
                <li>
                <button className='bg-green-500 cursor-pointer text-white capitalize px-[20px] py-[5px] rounded-2xl'onClick={()=>{
                    setShowLogin(true)
                }}>
                    login
                </button>
                </li>:<>
                <li>
                <div className='relative parent'>
                    <img src={assets.profile_icon} alt="" className='w-[40px] h-[40px] rounded-full cursor-pointer' />
                    <ul className='absolute bottom-0 left-[20px]  translate-y-[100%] hidden bg-slate-100 border-[1px] shadow-xl z-[100] translate-x-[-100%] p-[10px] rounded-lg '>
                        <li className='mb-[10px] cursor-pointer hover:underline' onClick={()=> {
                            nav("/orders")
                        }}>profile</li>
                        <li  className='mb-[10px] cursor-pointer hover:underline'onClick={()=> {
                            logout()
                        }}>
                            logout
                        </li>
                    </ul>
                </div>
                </li>
                </>
                }
            
        </ul>
    </div>
  )
}

export default Navbar
