import React from "react";
import { useParams } from "react-router-dom";
import "./ProductDetails.css";

const ProductDetails = ({ allProducts, addToCart }) => {
  const { id } = useParams();
  const productId = parseInt(id);

  // Flatten allProducts into one array
  const allItems = Object.values(allProducts).flat();
  const product = allItems.find((item) => item.id === productId);

  if (!product) {
    return <h2 style={{ textAlign: "center" }}>Product not found</h2>;
  }

  return (
    <div className="product-details-page">
      <div className="product-details-container">
        <img src={product.image} alt={product.name} className="details-image" />
        <div className="details-info">
          <h2>{product.name}</h2>
          <p className="details-description">{product.description}</p>
          <p className="details-price">{product.price}</p>
          <p className="details-rating">⭐ {product.rating}</p>

          <div className="details-buttons">
            <button
              className="add-to-cart-btn"
              onClick={() => addToCart(product)}
            >
              Add to Cart
            </button>
            <button
              className="buy-now-btn"
              onClick={() => alert("Proceeding to checkout...")}
            >
              Buy Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
