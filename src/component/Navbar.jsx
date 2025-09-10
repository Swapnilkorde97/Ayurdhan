import React, { useState } from "react";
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
        <li>Home</li>
        <li>About Us</li>
        <li>Media</li>
        <li>Blog</li>
        <li>FAQ</li>
        <li>Products</li>
        <li>Contact</li>
        <li>Dudhkandi</li>
        <li>Became A Partner</li>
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
