import { useParams } from "react-router-dom"
import Footer from "../compontents/Footer"
import Navbar from "../compontents/Navbar"
import { useEffect, useState } from "react";
import { dummyProducts } from "../greencart_assets/assets";

import CommenUse from "./commenUse";

const Category = () => {
    const {category} = useParams();
    const [filteredProducts,setFilteredProducts] = useState([])
    useEffect(()=> {
        const copy =dummyProducts.slice()
        setFilteredProducts(copy.filter((product)=> {
            if(product.category===category) {
                return true
            }
            return false
        }))

    },[dummyProducts])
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
