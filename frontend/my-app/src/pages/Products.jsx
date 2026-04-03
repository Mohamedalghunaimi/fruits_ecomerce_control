import React from 'react'
import Navbar from '../compontents/Navbar'
import Footer from '../compontents/Footer'
import { dummyProducts } from '../greencart_assets/assets'

import CommenUse from './commenUse';


const Products = () => {
  return (
    <>
    <div className='flex flex-col min-h-screen gap-[60px] '>
        <div className='container mx-auto py-[20px]'>
        <Navbar/>
        </div>
        <CommenUse products={dummyProducts} />

        <Footer />
    </div>
    </>
  )
}

export default Products
