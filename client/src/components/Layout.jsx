import React from 'react';
import { Outlet } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import NavBar from './Navbar';
import Promo from './Promo';

function Layout() {
  return (
    <div className="omni-layout">
      <Header />
      <Promo/>
      <div className="outlet">
        <Outlet />
      </div>
      <Footer />
    </div>
  );
}

export default Layout;
