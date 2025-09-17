import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import "./category.css";

export default function Categories() {
  const [categories, setCategories] = useState([]);
  const [baseUrl, setBaseUrl] = useState("");

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await fetch("https://ayurdhan.com/ayurdhan-mobile-api/index.php/User/getAllTypes");
        const data = await res.json();

        if (Array.isArray(data.data)) {
          setCategories(data.data);
          setBaseUrl(data.base_url);
        }
      } catch (err) {
        console.error("Fetch Error:", err);
      }
    };

    fetchCategories();
  }, []);

  return (
    <div className="p-8">
      <h2 className="text-2xl font-bold text-center text-green-700 mb-8">
        Categories
      </h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-6 justify-center">
        {categories.map((cat) => (
          <Link key={cat.category_id} to={`/products/${cat.category_id}`}>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition cursor-pointer text-center p-4"
            >
              <img
                src={baseUrl + cat.category_image}
                alt={cat.category_name}
                className="w-20 h-20 mx-auto rounded-full object-cover mb-3"
              />
              <p className="font-medium text-gray-700">{cat.category_name}</p>
            </motion.div>
          </Link>
        ))}
      </div>
    </div>
  );
}
