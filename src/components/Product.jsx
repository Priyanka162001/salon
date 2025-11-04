import React from "react";
import { FaStar } from "react-icons/fa";
import "./Product.css";

const Product = ({ product }) => {
  return (
    <div className="product-card">
      <img src={product.image} alt={product.name} className="product-img" />
      <h3>{product.name}</h3>
      <p className="price">{product.price}</p>
      <div className="rating">
        <FaStar className="star-icon" /> {product.rating}
      </div>
      <button className="buy-btn">Add to Cart</button>
    </div>
  );
};

export default Product;
