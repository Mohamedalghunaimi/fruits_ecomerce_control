import React, { createContext, useEffect, useState } from 'react'
import {  toast } from 'react-toastify';
import { dummyProducts } from '../greencart_assets/assets';
import axios from 'axios';

export const context = createContext()

const Provider = ({children}) => {
  const [showLogin,setShowLogin] = useState(false)
  const [search,setSearch] = useState("")
  const [cart,setCart] = useState(false)
  const [isAuth,setIsAuth] =  useState(false)
  const [address,setAddress] = useState(null)
    const [products,setProducts] = useState([])
  
  const addToCart = async(productId)=> {

    try {
        axios.defaults.withCredentials = true
        const {data} = await axios.post("http://localhost:5000/api/product/addProduct",{productId})
        if(data.success) {
          toast.success("product is added successfully")
          
          let templete = structuredClone(cart)
          if(templete[productId]) {
            templete[productId]++;
          }else {
            templete[productId]=1
          }
          setCart(templete)
          
        }else {
          setShowLogin(true)
        }
    } catch (error) {
      console.log(error)
      toast.error(error.message)
      
    }
  }
  const getCartData = async()=> {
    try {
        axios.defaults.withCredentials = true
      const {data} = await axios.get("http://localhost:5000/api/product/getCart")
      if(data.success) {
        setCart(data.cart)
      }else {
        toast.error(data.message)
      }
    } catch (error) {
        toast.error(error.message)
      
    }
  }
  const totalNumberInCart = ()=> {
    let count =0;
    for(let item of Object.values(cart)) {
      count+=item;
    }
    return count
  }
  const getTotalAmount = ()=> {
    let templete = structuredClone(cart)
    let totalPrice = 0;
    for(let item of Object.keys(templete)) {
      const product = products.find((element)=>element._id===item)
      totalPrice+=product.offerPrice*templete[item]
    }
    return totalPrice
  }
  const getAllProducts = async() => {
    try {
      const {data} = await axios.get("http://localhost:5000/api/product")
      if(data.success) {
        setProducts(data.products)

      }else {
        toast.error(data.message)
      }
    } catch (error) {
      console.error(error)

      
    }
  }
  useEffect(()=> {
    getAllProducts()

  },[])
    const updateFromCart = async(productId,value)=> {
        let copy = structuredClone(cart)
        copy[productId] = Number(value)
        setCart(copy)
        try {
          axios.defaults.withCredentials = true
          const {data} = await axios.post("http://localhost:5000/api/product/updateProduct",{productId,value:Number(value)})
          if(!data.success) {
            toast.error(data.message)
          }
        } catch (error) {
          toast.error(error.message)
          
        }

    }
    const removeFromCart = async(productId)=> {

        try {
          const {data} = await axios.post("http://localhost:5000/api/product/deleteProduct",{productId})
          if(data.success) {
            toast.success(data.message)
            setCart(data.cart)
          }
          console.log(data)
          
        } catch (error) {
          toast.error(error.message)
        }


    }
  const updateAtCart = async(productId,sign)=> {
    if(!isAuth) {
      return setShowLogin(true)
    }
    let temple = structuredClone(cart) 
    if(sign==="+") {
      temple[productId]++
      const {data} = await axios.post("http://localhost:5000/api/product/updateProduct",{productId,value:temple[productId]})
      if(!data.success) {
        toast.error(data.message)
      }
    }
    else {
      if(temple[productId]===0) {
    
        delete temple[productId]
        const {data} = await axios.post("http://localhost:5000/api/product/deleteProduct",{productId})
      if(!data.success) {
        toast.error(data.message)
      }
      }else {
        temple[productId]--
        const {data} = await axios.post("http://localhost:5000/api/product/updateProduct",{productId,value:temple[productId]})
        if(!data.success) {
          toast.error(data.message)
        }
      }
    }
    setCart(temple)

  }
  const verifyIsAuth = async()=> {
    try {
      axios.defaults.withCredentials = true
      const {data} = await axios.get("http://localhost:5000/api/auth/isAuth")
      if(data.success) {
        setIsAuth(data.user)
        setShowLogin(false)

      }
      else {
        setIsAuth(false)
      }
      
    } catch (error) {
      toast.error(error.message)
    }
  }
  useEffect(()=> {
    verifyIsAuth()
    
    
  },[])
  useEffect(()=> {
    if(isAuth) {
        getCartData()
    }

  },[isAuth])
  const [cartDetails,setCartDetails] = useState([])

  const value = {
    showLogin,setShowLogin,
    search,setSearch,
    cart,setCart,
    addToCart,totalNumberInCart,getTotalAmount,
    updateAtCart,isAuth,setIsAuth,getCartData,removeFromCart,updateFromCart,
    address,setAddress,cartDetails,setCartDetails,
    products,setProducts
  }
  return (
    <context.Provider value={value}>
      {children}
    </context.Provider>
   
  )
}

export default Provider
