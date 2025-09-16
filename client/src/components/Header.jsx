import React, { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import logo from '../assets/logo-light.png'
import { BiHomeSmile } from "react-icons/bi";

import { BsSearch } from 'react-icons/bs'
import { useSelector } from "react-redux";
import { BsCart4, BsPersonCircle } from "react-icons/bs";


const Header = () => {
    const products = useSelector((state) => state.ps.products);
    const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);
    const navigate = useNavigate();

    const logout = () => {
      localStorage.removeItem('accessToken');
      localStorage.removeItem('user');
      navigate('/sign-in');
    };

  return (
    <>
      <header className='header-top-strip py-2'>
      <div className="container-xxl">
        <p className="text-white text-center mb-0">Book & Track Your Shipments Online in Real Time! <span className="badge bg-danger ms-2 text-uppercase">NEW</span></p>
      </div>
    </header>

    <header className="header-upper py-3">
  <div className="container">
    <div className="header-upp">
      <div className="ps-links">
        <nav className="navbar navbar-expand-lg nav-ps">
          <div className="container">
            <button
              className="navbar-toggler"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#navbarNav"
              aria-controls="navbarNav"
              aria-expanded="false"
              aria-label="Toggle navigation"
            >
              <span className="navbar-toggler-icon"></span>
            </button>
            <div className="collapse navbar-collapse" id="navbarNav">
              <ul className="navbar-nav">
                <li className="nav-item">
                  <Link className="nav-link" to="/">
                    Home
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/tracking">
                    Track Shipment
                  </Link>
                </li>
                <li className="nav-item dropdown">
                  <Link
                    className="nav-link dropdown-toggle"
                    to="/products"
                    id="navbarDropdown"
                    role="button"
                    data-bs-toggle="dropdown"
                    aria-haspopup="true"
                    aria-expanded="false"
                  >
                    Services
                  </Link>
                  <div className="dropdown-menu" aria-labelledby="navbarDropdown">
                    <Link className="dropdown-item" to="/service/1/Package Delivery">
                      Package Delivery
                    </Link>
                    <Link className="dropdown-item" to="/service/2/Freight Forwarding">
                      Freight Forwarding
                    </Link>
                    <Link className="dropdown-item" to="/service/3/Warehousing">
                      Warehousing
                    </Link>
                    <Link className="dropdown-item" to="/service/4/Logistics Planning">
                      Custom Logistics Planning
                    </Link>
                  </div>
                </li>
               
              </ul>
            </div>
          </div>
        </nav>
      </div>
      <div className="ps-logo">
        <Link to="/">
          <img className="p-2" height={70} src={logo} alt="Logo"/>
        </Link>
      </div>
      
      <div className="header-items">
        <div className="header-upper-links d-flex align-items-center justify-content-evenly gap-5">
          <div className="cart">
            <Link className="d-flex align-items-center gap-10 text-white" to="/cart">
              <BsCart4 className="cart-icon"/>
              <p className="text-white mb-0 text-h">Cart
              
              {products.length >= 0 && (
                <>
                    <span className="cart-count">{products.length}</span>
                </>
              )}
              </p>
            </Link>
          </div>


          {/* <div>
            <Link className="d-flex align-items-center gap-10 text-white" to="#">
              <img src={wishlist} alt="User" />
              <p className="mb-0 text-h">Your <br className="mb-0"/>Wishlist</p>
            </Link>
          </div> */}
          
          <div>
            {!isAuthenticated ? (
              <Link className="d-flex align-items-center gap-10 text-white" to="/sign-in">
                <BsPersonCircle className="cart-icon"/>
                <p className="mb-0 text-h">Login</p>
              </Link>
            ) : (
              <button
                className="d-flex align-items-center gap-10 text-white btn btn-link p-0"
                onClick={logout}
                style={{ textDecoration: 'none' }}
              >
                <BsPersonCircle className="cart-icon"/>
                <p className="mb-0 text-h">Logout</p>
              </button>
            )}
          </div>

         
        </div>
      </div>
    </div>
  </div>
</header>


    </>
  )
}

export default Header
