
import { Route, Routes } from 'react-router-dom'
import './App.css'
import Navbar from './compontents/Navbar'
import Sidebar from './compontents/Sidebar'
import Add from './compontents/Add'
import Login from './compontents/Login'
import { useContext } from 'react'
import { context } from './compontents/Provider'
  import { ToastContainer, toast } from 'react-toastify';
import List from './compontents/List'
import Loading from './compontents/Loading'
import Orders from './compontents/Orders'

function App() {
    const {admin,loading} = useContext(context)

  return (
    <>
    <ToastContainer/>

    {!admin?<>
    <Login/>
    </>:<>
    <>
    {loading&&<Loading/>}
    <Routes> 
      <Route path="/" element={<>
      <Navbar/>
      <div  className='flex '>
      <Sidebar />
      <Add/>
      </div>

      </>} />
      <Route path="/list" element={<><Navbar/>
      <div  className='flex '
      ><Sidebar />
      <List />
      </div></>} />
      <Route path="/orders" element={<><Navbar/>
      <div  className='flex '>
      <Sidebar />
      <Orders/>
      </div>
      </>} />


    </Routes>

    
    </>
    
    
    </>}
    
    </>
    
  )
}

export default App
