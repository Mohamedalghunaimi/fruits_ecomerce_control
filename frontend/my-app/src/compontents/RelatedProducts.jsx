import React, { useContext, useEffect, useState } from 'react'
import { dummyProducts } from '../greencart_assets/assets';
import CommenUse from '../pages/commenUse';
import { context } from '../pages/Provider';

const RelatedProducts = ({product}) => {
    const {products} = useContext(context)
    const [relatedProducts,setRelatedProducts] = useState([]);
    useEffect(()=> {
        if(product&&products.length)  {
        const copy = products.slice()
        setRelatedProducts(
            copy.filter((item)=> {
            if(product.category.toLowerCase()===item.category.toLowerCase()&&product._id!==item._id) {
                return true
            }
            return false
        }))
        }


    },[products,product])

  return relatedProducts.length>0? (
    <>
    <h1 className='text-center capitalize text-3xl font-bold mb-[30px]'>related products</h1>
    <CommenUse products={relatedProducts} />
    </>

  ):(<></>)
}

export default RelatedProducts
