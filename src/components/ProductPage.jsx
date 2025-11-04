import React from "react";
import { useNavigate } from "react-router-dom";
import "./Product.css";

const ProductPage = () => {
  const navigate = useNavigate();

  const categorizedProducts = {
    "Hair Care": ["Shampoo", "Conditioner", "Hair Mask", "Hair Serum"],
    "Skincare": ["Sunscreen", "Toner", "Face Serum", "Night Cream"],
    "Body & Spa": ["Body Lotion", "Massage Oil", "Body Scrub", "Bath Salt"],
    "Tools & Accessories": ["Hair Dryer", "Straightener", "Curling Iron"],
  };

  return (
    <div className="product-page">
      <header className="product-header">
        <h1 className="page-title">Our Premium Products</h1>
        <p className="subtitle">
          Discover luxury beauty, hair, and skincare essentials curated just for you.
        </p>
      </header>

      <div className="category-list">
        {Object.keys(categorizedProducts).map((mainCat) => (
          <div key={mainCat} className="category-card">
            <h2 className="category-title">{mainCat}</h2>
            <div className="subcategory-list">
              {categorizedProducts[mainCat].map((subCat) => (
                <button
                  key={subCat}
                  className="subcategory-btn"
                  onClick={() => navigate(`/category/${subCat}`)}
                >
                  {subCat}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductPage;
