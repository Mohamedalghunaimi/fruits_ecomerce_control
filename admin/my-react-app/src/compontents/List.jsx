import axios from 'axios'
import React, { useEffect, useRef, useState } from 'react'
import { toast } from 'react-toastify'

const List = () => {
    const [products,setProducts] = useState([])
    const ref = useRef([]);
    const updateShape = async(index)=> {
        ref.current[index].classList.toggle("active")

    }
    const getAllProducts = async()=> {
        try {
            axios.defaults.withCredentials = true
            const {data} = await axios.get("http://localhost:5000/api/admin/allProducts");
            if(data.success) {
                setProducts(data.products)

            }
            else {
                toast.error(data.message)
            }
        } catch (error) {
            toast.error(error.message)
        }
    }
    const updateStock = async(productId)=> {
        try {
            axios.defaults.withCredentials = true
            const {data} = await axios.post("http://localhost:5000/api/admin/updateStock",{productId});
            if(!data.success) {
                toast.error(data.message)

            }
        } catch (error) {
            console.log(error)
            
        }

    }
    useEffect(()=> {
        getAllProducts()

    },[])
  return (
    <div className='flex-1  p-[20px]'>
        <table className='w-full capitalize'>
            <thead className='font-semibold '>
                <tr>
                    <td>
                        product
                    </td>
                    <td>
                        category
                    </td>
                    <td>
                        selling price
                    </td>
                    <td>
                        instock
                    </td>
                </tr>

            </thead>
            <tbody className=''>
                {
                    products.map((ele,index)=> {
                        return(<>
                        <tr className='my-[10px]'>
                            <td className='flex  items-center gap-[5px]'>
                                <div className='border-[1px] border-[#ddd]'>
                                    <img src={ele.image[0]} alt='' className='w-[100px] h-[100px]' />
                                </div>
                                <span className='font-semibold'>
                                    {ele.name}
                                </span>

                            </td>
                            <td>
                                {ele.category}
                            </td>
                            <td>
                                {ele.offerPrice}$
                            </td>
                            <td>
                                <div ref={(ele)=>ref.current[index]=ele} onClick={((e)=> {
                                    updateStock(ele._id)
                                    updateShape(index)
                                    
                                })} className={`w-[70px] h-[30px] items-center  rounded-3xl flex duration-500 bg-slate-200  ${ele.inStock?"active":""} overflow-hidden cursor-pointer`}>
                                    <div className='w-[25px] bg-white h-[25px] rounded-full duration-500'></div>
                                </div>
                            </td>
                        </tr>
                        </>)
                    })
                }

            </tbody>
        </table>

    </div>
  ) 
}

export default List
