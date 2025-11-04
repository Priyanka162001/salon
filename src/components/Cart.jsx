import React from "react";
import { useNavigate } from "react-router-dom";
import "./Cart.css";

const Cart = () => {
  const navigate = useNavigate();
  const cart = JSON.parse(localStorage.getItem("cart")) || [];

  // Calculate total price
  const calculateTotal = () => {
    return cart.reduce((total, item) => {
      const price = parseInt(item.price.replace(/[^0-9]/g, "")) || 0;
      return total + price * item.quantity;
    }, 0);
  };

  // Update quantity
  const updateQuantity = (id, newQuantity) => {
    if (newQuantity < 1) {
      removeItem(id);
      return;
    }
    
    const updatedCart = cart.map(item =>
      item.id === id ? { ...item, quantity: newQuantity } : item
    );
    localStorage.setItem("cart", JSON.stringify(updatedCart));
    window.location.reload(); // Refresh to show updated cart
  };

  // Remove item from cart
  const removeItem = (id) => {
    const updatedCart = cart.filter(item => item.id !== id);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
    window.location.reload(); // Refresh to show updated cart
  };

  // Format price with currency symbol
  const formatPrice = (price) => {
    return `Rs ${price}`;
  };

  const continueShopping = () => {
    navigate('/product-list');
  };

  // Add this function in your Cart component
  const proceedToCheckout = () => {
    navigate('/checkout');
  };

  if (cart.length === 0) {
    return (
      <div className="cart-page">
        <div className="cart-header">
          <h1>Shopping Cart</h1>
        </div>
        <div className="empty-cart">
          <p>Your cart is empty</p>
          <button className="continue-shopping-btn" onClick={continueShopping}>
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="cart-header">
        <h1>Shopping Cart</h1>
        <div className="cart-count">({cart.length} {cart.length === 1 ? 'item' : 'items'})</div>
      </div>

      <div className="cart-content">
        <div className="cart-items">
          {cart.map((item) => {
            const itemPrice = parseInt(item.price.replace(/[^0-9]/g, "")) || 0;
            const itemTotal = itemPrice * item.quantity;

            return (
              <div key={item.id} className="cart-item">
                <img 
                  src={item.image} 
                  alt={item.name}
                  className="cart-item-image"
                />
                
                <div className="cart-item-details">
                  <h3 className="cart-item-name">{item.name}</h3>
                  <p className="cart-item-description">{item.description}</p>
                  <p className="cart-item-price">{formatPrice(itemPrice)}</p>
                </div>

                <div className="cart-item-controls">
                  <div className="quantity-controls">
                    <button 
                      className="quantity-btn"
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    >
                      -
                    </button>
                    <span className="quantity">{item.quantity}</span>
                    <button 
                      className="quantity-btn"
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    >
                      +
                    </button>
                  </div>
                  
                  <button 
                    className="remove-btn"
                    onClick={() => removeItem(item.id)}
                  >
                    Remove
                  </button>
                </div>

                <div className="cart-item-total">
                  {formatPrice(itemTotal)}
                </div>
              </div>
            );
          })}
        </div>

        <div className="cart-summary">
          <div className="total-section">
            <div className="total-label">Total:</div>
            <div className="total-amount">{formatPrice(calculateTotal())}</div>
          </div>
          
          {/* Fixed: Added onClick handler to this button */}
          <button className="checkout-btn" onClick={proceedToCheckout}>
            Proceed to Checkout
          </button>
          
          <button className="continue-shopping-btn" onClick={continueShopping}>
            Continue Shopping
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cart;