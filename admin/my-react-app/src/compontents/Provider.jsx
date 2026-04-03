import axios from 'axios'
import React, { createContext, useEffect, useState } from 'react'
export const context = createContext()
const Provider = ({children}) => {
    const [admin,setAdmin] = useState(false)
    const [loading ,setLoading] = useState(false)
    const logOut = async()=> {
        try {
            axios.defaults.withCredentials = true
            const {data} = await axios.get("http://localhost:5000/api/admin/logout")
            console.log(data)
            if(data.success) {
                setAdmin(false)

            }
        } catch (error) {
            console.log(error)
        }
    }
    const value = {
        admin,setAdmin,logOut,loading,setLoading

    }

    const isAuthAsAdmin = async()=> {
        try {
            axios.defaults.withCredentials = true
            const {data} = await axios.get("http://localhost:5000/api/admin/isAuth")
            if(data.success) {
                setAdmin(true)
            }

        } catch (error) {
            console.log(error)
        }

    }
    

    useEffect(()=> {
        isAuthAsAdmin()

    },[])
  return (
    <context.Provider value={value}>
        {children}
    </context.Provider>

  )
}

export default Provider
