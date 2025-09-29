import React from "react";
import { useNavigate } from "react-router-dom";
import "./Blogs.css";

const blogData = [
  {
    id: 1,
    title: "Ashwagandha",
    date: "17 October, 2024",
    description:
      "Ashwagandha, an adaptogenic herb, is widely used in traditional Ayurvedic medicine for its numerous health benefits. It is known for its ability to reduce stress and anxiety, promote relaxation, and enhance overall mental well-being.",
    image:
      "https://ayurdhan.com/admin_assets/images/product_image/4117871d54dcf1789305c5ba5b6a1f11.webp",
  },
  {
    id: 2,
    title: "Shilajit",
    date: "26 July, 2024",
    description:
      "Shilajit is a natural substance found in the mountains.In Ayurvedic practices, shilajit is used to improve stamina, aid in the management of stress, and boost the immune system.",
    image:
      "https://ayurdhan.com/admin_assets/images/product_image/130414b2e9563464da4e1eac3f8c97f6.webp",
  },
  {
    id: 3,
    title: "Gokharu",
    date: "17 July, 2024",
    description:
      "Gokhru, or Tribulus terrestris, is a versatile herb widely used in traditional medicine for its numerous health benefits. It is primarily recognized for enhancing libido and supporting urinary health, making it beneficial for kidney function.",
    image:
      "https://ayurdhan.com/admin_assets/images/product_image/f3d5140f4e44a7018598a539e8e4c90d.webp",
  },
  {
    id: 4,
    title: "Aloevera",
    date: "18 July, 2024",
    description:
      "Aloe vera is renowned for its diverse health and beauty benefits. It soothes skin irritations, hydrates without greasiness, and possesses anti-inflammatory properties, making it effective for conditions like acne and eczema.",
    image:
      "https://ayurdhan.com/admin_assets/images/product_image/91337254f1f7ba80b379d66c24bb4f11.webp",
  },
  {
    id: 5,
    title: "Women Health",
    date: "27 September, 2024",
    description:
      "In this blog post, we explore the unique health needs of women and how Ayurveda offers natural solutions for common issues such as menstrual health, hormonal balance, and stress management. Discover lifestyle tips, herbal remedies, and nutritional advice that empower women to embrace their well-being holistically.",
    image:
      "https://ayurdhan.com/admin_assets/images/product_image/372a28eb9fa226642658339727a49db4.webp",
  },
  {
    id: 6,
    title: "Cattle health",
    date: "27 September, 2024",
    description:
      "Explore the importance of cattle health in sustainable farming and how Ayurvedic principles can be applied to animal care. This post will discuss natural remedies, dietary considerations, and practices that promote the well-being of livestock, ensuring healthier animals and better produce.",
    image:
      "https://ayurdhan.com/admin_assets/images/product_image/24457bbbea8b296d507c64dab7bd623f.webp",
  },
  {
    id: 7,
    title: "Ayurveda",
    date: "27 September, 2024",
    description:
      "Dive into the principles of Ayurveda, an ancient system of medicine that promotes balance and wellness. This blog will cover the three doshas—Vata, Pitta, and Kapha—and how understanding your unique constitution can guide you in achieving optimal health through diet, lifestyle, and herbal treatments.",
    image:
      "https://ayurdhan.com/admin_assets/images/product_image/24457bbbea8b296d507c64dab7bd623f.webp",
  },
  {
    id: 8,
    title: "Organic Fertilizer",
    date: "27 September, 2024",
    description:
      "Learn about the benefits of using organic fertilizers and how they contribute to soil health and sustainable farming practices. This blog will discuss various types of organic fertilizers, their advantages over chemical alternatives, and how to create your own at home to nourish your garden naturally.",
    image:
      "https://ayurdhan.com/admin_assets/images/product_image/671b9b392e22ca40aba0af565f92c93d.webp",
  },
  {
    id: 9,
    title: "Best Ayurvedic Solutions to Boost Milk Production in Cattle",
    date: "06 June, 2025",
    description:
      "Ayurveda, the ancient science of natural healing, has proven its value across human and animal healthcare for centuries. In the context of dairy farming, especially in India, boosting milk production without harming animal health is crucial. Chemical enhancers may offer short-term results.",
    image:
      "https://ayurdhan.com/admin_assets/images/product_image/add0df0dae2c06f7d6cc943ec5264664.png",
  },
  {
    id: 10,
    title: "Benefits of Dudhkandi+ as a Milk Booster for Cattle",
    date: "06 June, 2025",
    description:
      "Dudhkandi+ is one of Ayurdhan’s flagship products, designed to naturally increase milk production in dairy animals. Made with a unique blend of Ayurvedic herbs, this supplement has become a reliable choice for thousands of farmers across India. It contains Shatavari, a renowned galactagogue that enhances milk secretion and hormonal health; Ashwagandha, which reduces stress, ",
    image:
      "https://ayurdhan.com/admin_assets/images/product_image/dd92941e27aa7799d4125dcad0c4dd8f.png",
  },
  {
    id: 11,
    title: "Bull Power – Naturally Boost Animal Strength and Fertility",
    date: "06 June, 2025",
    description:
      "For breeding bulls and male cattle, strength, vitality, and fertility are critical for effective breeding cycles and healthy offspring. Modern farming methods often neglect the nutritional and hormonal needs of male animals, resulting in decreased performance. ",
    image:
      "https://ayurdhan.com/admin_assets/images/product_image/1afa9c2a4be885785c1cc704da9a6262.png",
  },
  {
    id: 12,
    title: "How to Improve Cattle Immunity Using Ayurvedic Supplements",
    date: "06 June, 2025",
    description:
      "Cattle immunity plays a vital role in preventing diseases, improving productivity, and ensuring the overall well-being of livestock. Weak immune systems in animals can lead to frequent infections, reduced milk yield, slower growth,",
    image:
      "https://ayurdhan.com/admin_assets/images/product_image/3f900816463ff40e9aa9dc47d4eb57eb.png",
  },
];

const Blogs = () => {
  const navigate = useNavigate();

  const handleClick = (blog) => {
    navigate(`/blogs/${blog.id}`, { state: { blog } });
  };

  return (
    <div className="blogs-container">
      <h2 className="blogs-title">Blogs</h2>
      <div className="blogs-list">
        {blogData.map((blog) => (
          <div key={blog.id} className="blog-card">
            <img
              src={blog.image}
              alt={blog.title}
              className="blog-image"
              onClick={() => handleClick(blog)}
              style={{ cursor: "pointer" }}
            />
            <p className="blog-date">📅 {blog.date}</p>
            <h3
              className="blog-title"
              onClick={() => handleClick(blog)}
              style={{ cursor: "pointer" }}
            >
              {blog.title}
            </h3>
            <p className="blog-description">{blog.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Blogs;
