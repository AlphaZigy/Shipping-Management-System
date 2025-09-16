import React from 'react';
import { Link } from 'react-router-dom';
import logo from '../assets/logo-white.png';
import { BsSearch } from 'react-icons/bs';
import { BiHomeSmile } from "react-icons/bi";

const NavBar = () => {
  return (
    <nav className="navbar navbar-expand-lg navbar-light nav-omni">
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
              <Link className="nav-link" to="/shop">
                Shop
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
                Brands
              </Link>
              <div className="dropdown-menu" aria-labelledby="navbarDropdown">
                <Link className="dropdown-item" to="/brand/Samsung">
                  Samsung
                </Link>
                <Link className="dropdown-item" to="/brand/X-Tigi">
                  X-Tigi
                </Link>
                <Link className="dropdown-item" to="/brand/Itel">
                  Itel
                </Link>
                <Link className="dropdown-item" to="/brand/Nokia">
                  Nokia
                </Link>
                <Link className="dropdown-item" to="/brand/Honor">
                  Honor
                </Link>
                <Link className="dropdown-item" to="/brand/Redmi">
                  Redmi
                </Link>
              </div>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/contact">
                Contact
              </Link>
            </li>
          </ul>
        </div>
        <Link to="https://omnicontact.biz/" className="go-home"><BiHomeSmile/> Main Website</Link>
      </div>
    </nav>
  );
};

export default NavBar;
