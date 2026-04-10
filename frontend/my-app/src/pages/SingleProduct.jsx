import React, { useContext, useEffect, useState } from 'react'
import Navbar from '../compontents/Navbar'
import Footer from '../compontents/Footer'
import { Link, useParams} from 'react-router-dom'
import { dummyProducts } from '../greencart_assets/assets'
import { FaStar } from "react-icons/fa";
import { FaRegStar } from "react-icons/fa";
import { FaShoelace } from "react-icons/fa6";
import RelatedProducts from '../compontents/RelatedProducts'
import { context } from './Provider'
import axios from 'axios'
import { toast } from 'react-toastify'

const SingleProduct = () => {
  const {id,category}= useParams();
  const [product,setProduct] = useState(false)
  const [index,setIndex] = useState(0)
  const {addToCart} = useContext(context)
  const getItem = async()=> {
    try {
      const {data} = await axios.get(`http://localhost:5000/api/product/${id}`);
      if(data.success) {
        setProduct(data.product)
      } else {
        toast.error(data.message)
      }
      
    } catch (error) {
      console.error(error)
      
    } finally {

    }

  }
  useEffect(()=> {

   if(id) {
   getItem()

   }
  },[id])


  return product? (
    <div className='flex flex-col min-h-screen h-auto'>
        <div className='container mx-auto py-[20px]'>
            <Navbar/>
        </div>
        <div className='flex-1'>
          <h1 className='container mx-auto capitalize font-semibold'>
            <span className='hover:underline' ><Link to="/">home</Link></span>/<span className='hover:underline' ><Link to={"/products"}>products</Link></span>/<span className='hover:underline' ><Link to={`/product/${category}`}>{category}</Link></span>/<span className='text-green-400'>{product.name}</span>

          </h1>
          <div className='container mx-auto px-5   grid grid-cols-1 gap-10 items-start lg:grid-cols-2 my-[50px] '>
            <div className=' min-h-[400px]   flex gap-[10px] items-start flex-wrap lg:flex-nowrap'>
              <div className='grid grid-cols-4 grid-rows-1   sm:grid-rows-4  sm:grid-cols-1 justify-between'>
                {product.image.map((img,ind)=> {
                  return(<>
                  <div className=' w-[150px] h-[150px] cursor-pointer border-[1px]' onClick={()=> {
                    setIndex(ind)
                  }}>
                    <img src={img} alt="" className='w-[100%] h-[100%]'/>
                  </div>
                  </>)
                })}
              </div>
              <div className='border-[1px]'>
                <img src={product.image[index]} alt="" className='' />
              </div>
            </div>
            <div className='flex-1 flex flex-col gap-[10px]'>
              <p className='font-bold text-2xl text-slate-700'>{product.name}</p>
              <div className='flex gap-[5px]'>
                {Array(4).fill(0).map(()=> {
                  return(<>
                  <span className='text-green-600'><FaStar/></span>
                  </>)
                })}
                <span><FaRegStar/></span>
              </div>
              <p className='uppercase text-gray-400 line-through'>
                mrp.${product.price}
              </p>
              <p className='uppercase text-4xl font-semibold text-slate-700'>
                mrp.${product.offerPrice}
              </p>
              <p className='text-gray-500'>(inclusive of all taxes)</p>
              <ul>
                <h1 className=' capitalize font-bold'>about product</h1>
                {product.description.map((item,index)=> {
                  return(<> 
                  <li className='flex items-center gap-[4px]' key={index}>
                    <span>
<FaShoelace />

                    </span>
                    
                    {item}</li>
                  </>)
                })}
              </ul>
              <div className='flex gap-[10px] capitalize mt-[40px]'>
                <button className='w-[50%] duration-100 hover:bg-green-500 hover:text-white bg-slate-200 py-[10px] capitalize rounded-lg'onClick={()=> {
                    addToCart(product._id)
                }}>
                  add to cart

                </button>
                <button className='bg-green-500 text-white flex-1 py-[10px] capitalize rounded-lg'>
                  buy now

                </button>
              </div>
            </div>
          </div>
          <RelatedProducts product={product} />

        </div>

        <Footer/>
      
    </div>
  ):(<>

  </>)
}

export default SingleProduct
