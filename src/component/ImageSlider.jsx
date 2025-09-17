import React, { useEffect, useState } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "./ImageSlider.css";

const ImageSlider = () => {
  const [images, setImages] = useState([]);

  useEffect(() => {
    fetch("https://ayurdhan.com/ayurdhan-mobile-api/index.php/User/getBannerList")
      .then((res) => res.json())
      .then((data) => {
        if (data.status) {
          const imageUrls = data.data.map(
            (item) => data.base_url + item.banner_image
          );
          setImages(imageUrls);
        } else {
          console.error("Failed to fetch images:", data.message);
        }
      })
      .catch((err) => console.error("Error fetching images:", err));
  }, []);

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
  };

  if (images.length === 0) {
    return <div>Loading images...</div>;
  }

  return (
    <div className="slider-container">
      <Slider {...settings}>
        {images.map((url, index) => (
          <div key={index}>
            <img src={url} alt={`Slide ${index}`} className="slider-image" />
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default ImageSlider;
