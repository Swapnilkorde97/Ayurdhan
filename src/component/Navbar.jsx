import React, { useState } from "react";
import { Link } from 'react-router-dom';

import { FaUserCircle, FaShoppingCart, FaBars, FaTimes } from "react-icons/fa";
import "./Navbar.css";
import Logo from "./Images/Logo.png";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen(!menuOpen);

  return (
    <nav className="navbar">
      <div className="navbar-left">
        <img src={Logo} alt="Logo" className="navbar-logo" />
      </div>

      <div className="hamburger" onClick={toggleMenu}>
        {menuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
      </div>

      <ul className={`navbar-links ${menuOpen ? "active" : ""}`}>
         <li><Link to="/">Home</Link></li>

         <Link to="/about">AboutUs</Link>
        <li><Link to="/media">Media</Link></li>
        <li><Link to="/blogs">Blog</Link></li>
        <li><Link to="/faq">FAQ</Link></li>
       <li><Link to="/products">Products</Link></li>
       <li><Link to="/contact">Contact</Link></li>
       <li><Link to="/dudhkandi">Dudhkandi</Link></li>
      <li><Link to="/partner">Become A Partner</Link></li>
       <li><Link to="/login">Login</Link></li>

      </ul>

      <div className="navbar-icons">
        <FaUserCircle size={24} className="icon" />
        <div className="cart-icon">
          <FaShoppingCart size={24} className="icon" />
          <span className="cart-count">0</span>
        </div>
      </div>

      
    </nav>
  );
};

export default Navbar;
