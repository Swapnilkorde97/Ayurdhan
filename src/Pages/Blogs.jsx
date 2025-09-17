import React from "react";
import "./Blogs.css";

const blogData = [
  {
    id: 1,
    title: "Ashwagandha",
    date: "17 October, 2024",
    description:
      "Ashwagandha, an adaptogenic herb, is widely used in traditional Ayurvedic medicine for its numerous...",
    image:
      "https://ayurdhan.com/admin_assets/images/product_image/4117871d54dcf1789305c5ba5b6a1f11.webp",
  },
  {
    id: 2,
    title: "Shilajit",
    date: "26 July, 2024",
    description:
      "Shilajit is a natural substance found in the mountains.In Ayurvedic practices, shilajit is used to...",
    image:
      "https://ayurdhan.com/admin_assets/images/product_image/130414b2e9563464da4e1eac3f8c97f6.webp",
  },
  {
    id: 3,
    title: "Gokharu",
    date: "17 July, 2024",
    description:
      "Gokhru, or Tribulus terrestris, is a versatile herb widely used in traditional medicine for its numero...",
    image:
      "https://ayurdhan.com/admin_assets/images/product_image/f3d5140f4e44a7018598a539e8e4c90d.webp",
  },
  {
    id: 4,
    title: "Aloevera",
    date: "18 July, 2024",
    description:
      "Aloe vera is renowned for its diverse health and beauty benefits. It soothes skin irritations, hyd...",
    image:
      "https://ayurdhan.com/admin_assets/images/product_image/91337254f1f7ba80b379d66c24bb4f11.webp",
  },
  {
    id: 5,
    title: "Women Health",
    date: "27 September, 2024",
    description:
      "In this blog post, we explore the unique health needs of women and how Ayurvedic offers natural...",
    image:
      "https://ayurdhan.com/admin_assets/images/product_image/372a28eb9fa226642658339727a49db4.webp", // Replace with actual URL if needed
  },
  {
    id: 6,
    title: "Cattle health",
    date: "27 September, 2024",
    description:
      "Explore the importance of cattle health in sustainable farming and how Ayurvedic principles...",
    image:
      "https://ayurdhan.com/admin_assets/images/product_image/24457bbbea8b296d507c64dab7bd623f.webp", // Replace with actual URL if needed
  },
  {
    id: 7,
    title: "Ayurveda",
    date: "27 September, 2024",
    description:
      "Dive into the principles of Ayurveda, an ancient system of medicine that promotes balance and...",
    image:
      "https://ayurdhan.com/admin_assets/images/product_image/24457bbbea8b296d507c64dab7bd623f.webp", // Replace with actual URL if needed
  },
  {
    id: 8,
    title: "Organic Fertilizer",
    date: "27 September, 2024",
    description:
      "Learn about the benefits of using organic fertilizers and how they contribute to soil health and...",
    image:
      "https://ayurdhan.com/admin_assets/images/product_image/671b9b392e22ca40aba0af565f92c93d.webp", // Replace with actual URL if needed
  },
   {
    id: 9,
    title: "Best Ayurvedic Solutions to Boost Milk Production in Cattle",
    date: "06 June, 2025",
    description:
      "Ayurveda, the ancient science of natural healing, has proven its value across human and animal...",
    image:
      "https://ayurdhan.com/admin_assets/images/product_image/add0df0dae2c06f7d6cc943ec5264664.png", // Or replace with a URL
  },
  {
    id: 10,
    title: "Benefits of Dudhkandi+ as a Milk Booster for Cattle",
    date: "06 June, 2025",
    description:
      "Dudhkandi+ is one of Ayurdhan’s flagship products, designed to naturally increase milk production in...",
    image:
      "https://ayurdhan.com/admin_assets/images/product_image/dd92941e27aa7799d4125dcad0c4dd8f.png", // Replace accordingly
  },
  {
    id: 11,
    title: "Bull Power – Naturally Boost Animal Strength and Fertility",
    date: "06 June, 2025",
    description:
      "For breeding bulls and male cattle, strength, vitality, and fertility are critical for effective breeding cycle...",
    image:
      "https://ayurdhan.com/admin_assets/images/product_image/1afa9c2a4be885785c1cc704da9a6262.png", // Replace accordingly
  },
  {
    id: 12,
    title: "How to Improve Cattle Immunity Using Ayurvedic Supplements",
    date: "06 June, 2025",
    description:
      "Cattle immunity plays a vital role in preventing diseases, improving productivity, and ensuring...",
    image:
      "https://ayurdhan.com/admin_assets/images/product_image/3f900816463ff40e9aa9dc47d4eb57eb.png", // Replace accordingly
  },
];


const Blogs = () => {
  return (
    <div className="blogs-container">
      <h2 className="blogs-title">Blogs</h2>
      <div className="blogs-list">
        {blogData.map(({ id, title, date, description, image }) => (
          <div key={id} className="blog-card">
            <img src={image} alt={title} className="blog-image" />
            <p className="blog-date">
              <span role="img" aria-label="calendar">
                📅
              </span>{" "}
              {date}
            </p>
            <h3 className="blog-title">{title}</h3>
            <p className="blog-description">{description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Blogs;
