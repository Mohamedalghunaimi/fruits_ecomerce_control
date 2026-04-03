import { useContext } from 'react';
import './App.css';
import Home from './pages/Home';
import { context } from './pages/Provider';
import Login from './compontents/Login';
import { Route, Routes } from 'react-router-dom';
import Products from './pages/Products';
import Category from './pages/Category';
import SingleProduct from './pages/SingleProduct';
import { ToastContainer}from 'react-toastify';
import Cart from './pages/Cart';
import AddAddress from './pages/AddAddress';
import MyOrders from './pages/MyOrders';

function App() {
      const {showLogin,isAuth} = useContext(context)
  
  return (
    <>
    <ToastContainer />
    {showLogin&&<Login/>}
    <Routes>
      <Route path="/" element={<><Home /></>} />
      <Route path='/products' element={<><Products/></>} />
      <Route path="/product/:category" element={<><Category /></>} />
      <Route path='/product/:category/:id' element={<>
      <SingleProduct /> </>} />
      {isAuth && <Route path='/cart' element={<><Cart /></>} />}
      {isAuth && <Route path="/addAddress" element={<><AddAddress/></>}/>}
      {isAuth && <Route path="/orders" element={<><MyOrders/></>}/>}

    </Routes>
    
    </>

  );
}

export default App;
