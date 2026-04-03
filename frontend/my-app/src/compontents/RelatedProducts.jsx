import React, { useEffect, useState } from 'react'
import { dummyProducts } from '../greencart_assets/assets';
import CommenUse from '../pages/commenUse';

const RelatedProducts = ({product}) => {
    const [relatedProducts,setRelatedProducts] = useState([]);
    useEffect(()=> {
        const copy = dummyProducts.slice()
        setRelatedProducts(copy.filter((item)=> {
            if(product.category===item.category&&product!==item) {
                return true
            }
            return false
        }))

    },[product,dummyProducts])

  return (
    <>
    <h1 className='text-center capitalize text-3xl font-bold mb-[30px]'>related products</h1>
    <CommenUse products={relatedProducts} />
    </>

  )
}

export default RelatedProducts
