import React from 'react';

import './Footer.css'; // Optional: style file for the footer

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* About Us Section */}
        <div className="footer-section about">
          <h3>About Us</h3>
          <img src="https://ayurdhan.com/admin_assets/images/product_image/fd1f5824251197e643d2082a906846f4.png" alt="Ayurdhan Wellness Logo" className="footer-logo" />
          <p>
            AYURDHAN WELLNESS PVT. LTD. FLAT NUMBER 304, LAXMI COLONY, NEAR ANANDI GARDEN,
            MANJARI BK HARIJANWASTI, SOLAPUR ROAD, HADAPSAR, Pune , 412307
          </p>
          <p>+91 95529 72298</p>
        </div>

        {/* Useful Links */}
        <div className="footer-section links">
          <h3>Useful Links</h3>
          <ul>
            <li><a href="#">Our values</a></li>
            <li><a href="#">Our advisory board</a></li>
            <li><a href="#">Our partners</a></li>
            <li><a href="#">Become a partner</a></li>
            <li><a href="#">Work at Future Learn</a></li>
            <li><a href="#">Quizlet Plus</a></li>
          </ul>
        </div>

        {/* Our Company */}
        <div className="footer-section company">
          <h3>Our Company</h3>
          <ul>
            <li><a href="#">About</a></li>
            <li><a href="#">Product</a></li>
            <li><a href="#">Dudhkandi</a></li>
            <li><a href="#">Blog</a></li>
            <li><a href="#">Media</a></li>
          </ul>
        </div>

        {/* Our Policy */}
        <div className="footer-section policy">
          <h3>Our Policy</h3>
          <ul>
            <li><a href="#">Contact Us</a></li>
            <li><a href="#">Goals</a></li>
            <li><a href="#">Return Policy</a></li>
            <li><a href="#">Refund Policy</a></li>
            <li><a href="#">Shipping Policy</a></li>
          </ul>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="footer-bottom">
        <p>
          © 2024 All Rights reserved @ Ayurdhan Wellness Pvt. Ltd.
          <a href="#"> Terms of Use</a>
          <a href="#"> Privacy Policy</a>
        </p>

        <div className="app-store-buttons">
          <a href="#"><img src="https://ayurdhan.com/assets/img/others/google-play.svg" alt="Google Play" /></a>
          <a href="#"><img src="https://ayurdhan.com/assets/img/others/apple-store.svg" alt="Apple Store" /></a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
