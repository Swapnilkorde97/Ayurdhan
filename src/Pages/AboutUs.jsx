import React from 'react';
import './AboutUs.css'; // Create this CSS file or add styles
import Blogs from './Blogs';





const AboutUs = () => {
   
  return (
    <div className="about-us-container">
      <h2 className="about-heading">About us</h2>
      <div className="about-content">
        <div className="about-image">
          <img src="https://ayurdhan.com/admin_assets/images/product_image/9ef4cb1ba10c96795bb8f26fab364113.webp" alt="Spices and Herbs" />
          {/* Change the src above to your own image path */}
        </div>
        <div className="about-text">
          <h3 className="company-name">AYURDHAN WELLNESS PVT. LTD.</h3>
          <p>
            AYURDHAN WELLNESS PVT LTD, we take pride in our diverse range of business ventures,
            each catering to a unique aspect of our customers’ needs.
            Our commitment to excellence, quality, and customer satisfaction has made us a name to reckon with in the business world.
            With a firm foundation built on values, ethics, and innovation,
            we are dedicated to serving our customers and partners with the highest standards of professionalism and integrity.
          </p>
        </div>
      </div>
    <Blogs/>
   
 
    </div>
  );
};

export default AboutUs;
