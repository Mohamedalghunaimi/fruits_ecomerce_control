import { useParams } from "react-router-dom"
import Footer from "../compontents/Footer"
import Navbar from "../compontents/Navbar"
import { useContext, useEffect, useState } from "react";
import { dummyProducts } from "../greencart_assets/assets";

import CommenUse from "./commenUse";
import { context } from "./Provider";

const Category = () => {
    const {category} = useParams();
    const [filteredProducts,setFilteredProducts] = useState([])
    const {products,setProducts} = useContext(context)
    useEffect(()=> {
        if(products.length>0) {
        const copy =products.slice()
        setFilteredProducts(copy.filter((product)=> {
            if(product.category.toLowerCase().trim()===category.toLowerCase().trim()) {
                return true
            }
            return false
        }))
        }


    },[products])
  return (
     <div className='flex flex-col min-h-screen gap-[60px] '>
        <div className='container mx-auto py-[20px]'>
            <Navbar/>
        </div>
        <CommenUse products={filteredProducts} />
        <Footer />
    </div>
  )
}

export default Category
