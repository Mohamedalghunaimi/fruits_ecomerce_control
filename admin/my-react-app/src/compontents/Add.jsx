import React, { useCallback, useState } from 'react'
import { assets } from '../assets/greencart_assets/assets'
import axios from 'axios'
import {  toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import { useContext } from 'react';
import { context } from './Provider';

const Add = () => {
    const nav = useNavigate()
    const {loading,setLoading} = useContext(context)
  const [img1,setImg1] = useState(false);
  const [img2,setImg2] = useState(false);
  const [img3,setImg3] = useState(false);
  const [img4,setImg4] = useState(false);
  const [description,setDescription] = useState("")
  const [name,setName] = useState("")
  const [category,setCategory] = useState("vegetables")
  const [price,setPrice] = useState(0);
  const [offerPrice,setOfferPrice] = useState(0)
  const addProductFromAdmin = async()=> {
    const formData = new FormData()
    img1&&formData.append("image1",img1)
    img2&&formData.append("image2",img2)
    img3&&formData.append("image3",img3)
    img4&&formData.append("image4",img4)
    formData.append("name",name)
    formData.append("description",description)
    formData.append("category",category)
    formData.append("price",price)
    formData.append("offerPrice",offerPrice)
    console.log(formData)
    
    try {
      axios.defaults.withCredentials = true
      const {data} = await axios.post("http://localhost:5000/api/admin/add",formData)
      if(data.success) {
        toast.success(data.message)
        setLoading(false)
      }else {
        toast.error(data.message)
      }

      
    } catch (error) {
        toast.error(error.message)
    }




  }



  return (
    <div className='flex-1 p-[20px] flex flex-col gap-[10px] capitalize'>
        <h1 className='text-xl font-semibold text-slate-900'>product image</h1>
        <div className='flex gap-[10px]'>
          <label htmlFor="img1" className='cursor-pointer'>
            <input id="img1" type='file'   required hidden onChange={(e)=> {
              setImg1(e.target.files[0])
            }} />
            <img src={!img1?assets.upload_area:URL.createObjectURL(img1)} alt='' className='w-[120px] h-[100px]'/>
          </label>
          <label htmlFor="img2" className='cursor-pointer'>
            <input id="img2" type='file'  hidden onChange={(e)=> {
              setImg2(e.target.files[0])
            }}  />
            <img src={!img2?assets.upload_area:URL.createObjectURL(img2)} alt='' className='w-[120px] h-[100px]'/>
          </label>          
          <label htmlFor="img3" className='cursor-pointer'>
            <input id="img3" type='file'  hidden onChange={(e)=> {
              setImg3(e.target.files[0])
            }}   />
            <img src={!img3?assets.upload_area:URL.createObjectURL(img3)} alt='' className='w-[120px] h-[100px]'/>
          </label>          
          <label htmlFor="img4" className='cursor-pointer'>
            <input id="img4" type='file'  hidden onChange={(e)=> {
              setImg4(e.target.files[0])
            }}   />
            <img src={!img4?assets.upload_area:URL.createObjectURL(img4)} alt='' className='w-[120px] h-[100px]'/>
          </label>        
        </div>
        <div className='flex flex-col gap-[10px]'>
          <h1 className='text-xl font-semibold text-slate-900'>product name</h1>
          <input type='text' placeholder='type here'className='p-[5px] border-[1px] border-gray-500 outline-none capitalize w-[50%]'  value={name}  onChange={(e)=> {
            setName(e.target.value)
          }} />
        </div>
        <div className='flex flex-col gap-[10px]'>
          <h1 className='text-xl font-semibold text-slate-900'>product description</h1>
          <textarea  placeholder='description here' className='p-[5px] border-[1px] border-gray-500 outline-none capitalize w-[50%]'  value={description}  onChange={(e)=> {
            setDescription(e.target.value)
          }}  ></textarea>
        </div>
        <div className='flex flex-col gap-[10px]'>
          <h1  className='text-xl font-semibold text-slate-900'>category</h1>
          <select  className='border-[1px] w-[50%] p-[5px] capitalize cursor-pointer' value={category} onChange={(e)=> {
            setCategory(e.target.value)
          }} >
            <option value={"vegetables"}>
              vegetables
            </option>
            <option value={"drinks"}>
              drinks
            </option>
            <option value={"fruits"}>
              fruits
            </option>
            <option value={"instant"}>
              instant
            </option>
            <option value={"dairy"}>
              dairy
            </option>
            <option value={"bakry"}>
              bakry
            </option>
            <option value={"grains"}>
              grains
            </option>

          </select>
        </div>
        <div className='flex items-center gap-[10px] max-w-[50%]'>
          <div className='flex flex-col gap-[10px]'>
            <span>
              product price
            </span>
            <input type='number' placeholder='0' className='border-[1px] p-[5px]'  value={price}  onChange={(e)=> {
            setPrice(Number(e.target.value))
          }}  />
          </div>
          <div className='flex flex-col gap-[10px]'>
            <span>
              offer price
            </span>
            <input type='number' placeholder='0' className='border-[1px] p-[5px]'   value={offerPrice}  onChange={(e)=> {
            setOfferPrice(Number(e.target.value))
          }}  />
          </div>
        </div>
        <button className=' capitalize py-[10px] px-[30px] cursor-pointer text-white bg-green-500 w-fit rounded-lg' onClick={(e)=> {
          e.preventDefault();
          setLoading(true)
          addProductFromAdmin()

        }}>
          add
        </button>

    </div>
  )
}

export default Add
