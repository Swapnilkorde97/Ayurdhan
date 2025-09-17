import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import "./ProductPage.css";

export default function ProductPage() {
  const { categoryId } = useParams();
  const [products, setProducts] = useState([]);
  const [baseUrl, setBaseUrl] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch(
          "https://ayurdhan.com/ayurdhan-mobile-api/index.php/User/getProductListbyCategory",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/x-www-form-urlencoded",
            },
            body: new URLSearchParams({ category_id: categoryId }),
          }
        );

        const data = await response.json();
        setProducts(data.data || []);
        setBaseUrl(data.base_url || "https://ayurdhan.com/uploads/product/");
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [categoryId]);

  if (loading) {
    return <div className="text-center p-8">Loading products...</div>;
  }

  return (
    <div className="p-8">
      <h2 className="text-2xl font-bold text-green-700 mb-6 text-center">
        Products in Category {categoryId}
      </h2>

      <div className="product-grid">
        {products.map((product) => (
          <div key={product.product_id} className="product-card">
            {product.j_discount > 0 && (
              <div className="discount-badge">{product.j_discount}% OFF</div>
            )}

            <img
              src={baseUrl + product.product_image}
              alt={product.product_name}
              className="product-image"
            />

            <h3 className="product-title">{product.product_name}</h3>
            <p className="product-mrp">MRP: ₹{product.product_mrp}</p>



            
  <input
    type="checkbox"
    id={`toggle-${product.product_id}`}
    className="toggle-description"
  />
  <div
    className="description-container"
    dangerouslySetInnerHTML={{
      __html: product.description || "No description available",
    }}
  ></div>
  <label
    htmlFor={`toggle-${product.product_id}`}
    className="toggle-label"
  ></label>







          </div>
        ))}
      </div>
    </div>
  );
}
