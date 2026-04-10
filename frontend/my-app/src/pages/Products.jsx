import React, { useContext, useEffect, useState } from 'react'
import Navbar from '../compontents/Navbar'
import Footer from '../compontents/Footer'
import CommenUse from './commenUse';
import axios from 'axios';
import { toast } from 'react-toastify';
import { context } from './Provider';


const Products = () => {
  const {products,setProducts} = useContext(context)

  return (
    <>
    <div className='flex flex-col min-h-screen gap-[60px] '>
        <div className='container mx-auto py-[20px]'>
        <Navbar/>
        </div>
        <CommenUse products={products} />

        <Footer />
    </div>
    </>
  )
}

export default Products
