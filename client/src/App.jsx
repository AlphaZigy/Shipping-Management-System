import React from 'react'
import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout';
import Home from './pages/Home';
import Product from './pages/Product';
import Contact from './pages/Contact';
import Cart from './pages/Cart';
import Payment from './pages/Payment';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Signin from './pages/Signin';
import Signup from './pages/Signup';
import Tracking from './pages/Tracking';
import Dash from './pages/dashboard/Dash';
import Thanks from './pages/Thanks';
import Services from './pages/Services';

function App() {
  return (
    <>
      <BrowserRouter>
        <ToastContainer 
          position="bottom-center" 
          hideProgressBar={true}
        />
        <Routes>
          <Route path="/" element={<Layout/>}>
            <Route index element={<Home/>}/>
            <Route path="cart" element={<Cart/>}/>
            <Route path="payment" element={<Payment/>}/>
            <Route path="service/:id/:serviceName" element={<Product/>}/>
            <Route path="contact" element={<Contact/>}/>
            <Route path="tracking" element={<Tracking/>}/>
            <Route path="thanks" element={<Thanks/>}/>
            <Route path="services" element={<Services/>}/>
            
          </Route>
          <Route element={<Layout/>}>
            <Route path="admin" element={<Dash/>}/>
          </Route>
          <Route path="sign-in" element={<Signin/>}/>
          <Route path="sign-up" element={<Signup/>}/>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
