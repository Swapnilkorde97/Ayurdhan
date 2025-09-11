import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import "./ProductPage.css"; // 👈 include CSS file

export default function ProductPage() {
  const { categoryId } = useParams();
  const [products, setProducts] = useState([]);
  const [baseUrl, setBaseUrl] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(
      "https://ayurdhan.com/ayurdhan-mobile-api/index.php/User/getProductListbyCategory",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: new URLSearchParams({ category_id: categoryId }),
      }
    )
      .then((res) => res.json())
      .then((data) => {
        setProducts(data.data || []);
        setBaseUrl(data.base_url || "https://ayurdhan.com/uploads/product/");
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching products:", err);
        setLoading(false);
      });
  }, [categoryId]);

  if (loading) return <div className="text-center p-8">Loading products...</div>;

  return (
    <div className="p-8">
      <h2 className="text-2xl font-bold text-green-700 mb-6 text-center">
        Products in Category {categoryId}
      </h2>

      <div className="product-grid">
        {products.map((product) => (
          <div key={product.product_id} className="product-card">
            {/* Discount Badge */}
            {product.j_discount > 0 && (
              <div className="discount-badge">{product.j_discount}% OFF</div>
            )}

            {/* Product Image */}
            <img
              src={baseUrl + product.product_image}
              alt={product.product_name}
              className="product-image"
            />

            {/* Product Details */}
            <h3 className="product-title">{product.product_name}</h3>
            <p className="product-mrp">MRP: ₹{product.product_mrp}</p>
            <p className="product-description">
              {product.description || "No description available"}
            </p>
          </div>
        ))}
      </div>

      {/* Back Button */}
      <div className="text-center mt-8">
        <Link to="/" className="back-button">
          ← Back to Categories
        </Link>
      </div>
    </div>
  );
}
