import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function Categories() {
  const [categories, setCategories] = useState([]);
  const [baseUrl, setBaseUrl] = useState("");

  useEffect(() => {
    fetch("https://ayurdhan.com/ayurdhan-mobile-api/index.php/User/getAllTypes")
      .then((res) => res.json())
      .then((data) => {
        console.log("API Data:", data);
        setCategories(data.data);    // 👈 only array
        setBaseUrl(data.base_url);   // 👈 base_url for images
      })
      .catch((err) => console.error("Fetch Error:", err));
  }, []);

  return (
    <div className="p-8">
      <h2 className="text-2xl font-bold text-center text-green-700 mb-8">
        Categories
      </h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-6 justify-center">
        {categories.map((cat, index) => (
          <motion.div
            key={cat.id || index}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition cursor-pointer text-center p-4"
          >
            <img
              src={baseUrl + cat.image} // 👈 build image URL
              alt={cat.name || cat.type_name}
              className="w-20 h-20 mx-auto rounded-full object-cover mb-3"
            />
            <p className="font-medium text-gray-700">
              {cat.name || cat.type_name}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
