import React from 'react'
import Navbar from '../compontents/Navbar'
import Hero from '../compontents/Hero'
import Categories from '../compontents/Categories'
import BesSellers from '../compontents/BesSellers'
import Info from '../compontents/Info'
import Subscribe from '../compontents/Subscribe'
import Footer from '../compontents/Footer'

const Home = () => {
  return (
    <>
    <div className='container mx-auto py-[20px]'>
        <Navbar/>
        <Hero />
        <Categories />
        <BesSellers />
        <Info />
        <Subscribe />
    </div>
    <Footer />
    </>
  )
}

export default Home
