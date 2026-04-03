import React from 'react'
import { assets, footerLinks } from '../greencart_assets/assets'

const Footer = () => {
  return (
    <div className='w-[100%] bg-slate-100'>
        <div className='container mx-auto py-[20px] flex flex-wrap gap-[20px] flex-col items-center lg:justify-between lg:flex-row'> 
            <div className='flex flex-col gap-[10px] text-center lg:text-right'>
                <div className=''>
                    <img src={assets.logo} alt=''  className='mx-auto lg:mx-0'/>
                </div>
                <p className='max-w-[400px] text-sm font-semibold text-gray-700'>
                    Lorem ipsum dolor sit amet consectetur, adipisicing elit. Iste sapiente odit veniam, nemo illum iusto, obcaecati dolores ullam nihil magni repudiandae quas delectus culpa. Deleniti sunt commodi minima molestias consequatur.
                </p>
            </div>
            {
                footerLinks.map((link)=> {
                    return(<>
                    <ul className='flex flex-col gap-[10px]  text-center lg:text-right'>
                        <h1 className='font-bold capitalize text-xl'>{link.title}</h1>
                        {link.links.map((l)=> {
                            return(<>
                            <li className='text-gray-700 font-semibold '>{l.text}</li>
                            </>)
                        })}

                    </ul>
                    
                    
                    
                    </>)
                })
            }



        </div>
      
    </div>
  )
}

export default Footer
