
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Checkout.css";

const Checkout = () => {
  const navigate = useNavigate();
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  
  const [shippingInfo, setShippingInfo] = useState({
    fullName: "",
    address: "",
    city: "",
    postalCode: "",
    phone: "",
    email: ""
  });

  const [paymentMethod, setPaymentMethod] = useState('card'); // card, upi, cod

  const [paymentInfo, setPaymentInfo] = useState({
    cardNumber: "",
    expiryDate: "",
    cvv: "",
    nameOnCard: "",
    upiId: ""
  });

  const [errors, setErrors] = useState({});
  const [isProcessing, setIsProcessing] = useState(false);

  const calculateTotal = () => {
    return cart.reduce((total, item) => {
      const price = parseInt(item.price.replace(/[^0-9]/g, "")) || 0;
      return total + price * item.quantity;
    }, 0);
  };

  // Format card number with spaces
  const formatCardNumber = (value) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    const matches = v.match(/\d{4,16}/g);
    const match = (matches && matches[0]) || '';
    const parts = [];
    
    for (let i = 0; i < match.length; i += 4) {
      parts.push(match.substring(i, i + 4));
    }
    
    return parts.length ? parts.join(' ') : value;
  };

  // Format expiry date
  const formatExpiryDate = (value) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/g, '');
    if (v.length >= 2) {
      return `${v.substring(0, 2)}/${v.substring(2, 4)}`;
    }
    return value;
  };

  // Validate form
  const validateForm = () => {
    const newErrors = {};

    // Shipping validation
    if (!shippingInfo.fullName.trim()) newErrors.fullName = "Full name is required";
    if (!shippingInfo.address.trim()) newErrors.address = "Address is required";
    if (!shippingInfo.city.trim()) newErrors.city = "City is required";
    if (!shippingInfo.postalCode.trim()) newErrors.postalCode = "Postal code is required";
    if (!shippingInfo.phone.trim()) newErrors.phone = "Phone number is required";
    if (!shippingInfo.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(shippingInfo.email)) {
      newErrors.email = "Email is invalid";
    }

    // Payment validation based on method
    if (paymentMethod === 'card') {
      const cardNumber = paymentInfo.cardNumber.replace(/\s/g, '');
      if (cardNumber.length !== 16) newErrors.cardNumber = "Card number must be 16 digits";
      
      if (!paymentInfo.expiryDate.trim()) {
        newErrors.expiryDate = "Expiry date is required";
      } else {
        const [month, year] = paymentInfo.expiryDate.split('/');
        const currentYear = new Date().getFullYear() % 100;
        const currentMonth = new Date().getMonth() + 1;
        
        if (!month || !year || month < 1 || month > 12 || year < currentYear || (year == currentYear && month < currentMonth)) {
          newErrors.expiryDate = "Invalid expiry date";
        }
      }
      
      if (paymentInfo.cvv.length !== 3) newErrors.cvv = "CVV must be 3 digits";
      if (!paymentInfo.nameOnCard.trim()) newErrors.nameOnCard = "Name on card is required";
    }

    if (paymentMethod === 'upi') {
      if (!paymentInfo.upiId.trim()) {
        newErrors.upiId = "UPI ID is required";
      } else if (!/^[a-zA-Z0-9.\-_]{2,49}@[a-zA-Z]{2,}$/.test(paymentInfo.upiId)) {
        newErrors.upiId = "Invalid UPI ID format";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleCardNumberChange = (e) => {
    const formatted = formatCardNumber(e.target.value);
    setPaymentInfo({...paymentInfo, cardNumber: formatted});
  };

  const handleExpiryDateChange = (e) => {
    const formatted = formatExpiryDate(e.target.value);
    setPaymentInfo({...paymentInfo, expiryDate: formatted});
  };

  const handleCvvChange = (e) => {
    const value = e.target.value.replace(/\D/g, '').slice(0, 3);
    setPaymentInfo({...paymentInfo, cvv: value});
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsProcessing(true);

    // Simulate payment processing
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Clear cart and redirect
      localStorage.removeItem("cart");
      setIsProcessing(false);
      
      navigate("/order-confirmation", { 
        state: { 
          orderTotal: calculateTotal(),
          shippingAddress: shippingInfo,
          paymentMethod: paymentMethod
        }
      });
      
    } catch (error) {
      setIsProcessing(false);
      alert("Payment failed. Please try again.");
    }
  };

  if (cart.length === 0) {
    return (
      <div className="checkout-page">
        <div className="empty-checkout">
          <h2>Your cart is empty</h2>
          <p>Add some items to your cart before checking out</p>
          <button 
            className="continue-shopping-btn"
            onClick={() => navigate("/product-list")}
          >
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="checkout-page">
      <div className="checkout-header">
        <h1>Checkout</h1>
        <div className="checkout-steps">
          <span className="step active">1. Shopping Cart</span>
          <span className="step active">2. Checkout</span>
          <span className="step">3. Confirmation</span>
        </div>
      </div>
      
      <div className="checkout-content">
        <div className="order-summary">
          <h2>Order Summary</h2>
          <div className="order-items">
            {cart.map(item => {
              const itemPrice = parseInt(item.price.replace(/[^0-9]/g, "")) || 0;
              const itemTotal = itemPrice * item.quantity;
              
              return (
                <div key={item.id} className="checkout-item">
                  <div className="item-image">
                    <img src={item.image} alt={item.name} />
                  </div>
                  <div className="item-details">
                    <h4>{item.name}</h4>
                    <p className="item-quantity">Quantity: {item.quantity}</p>
                    <p className="item-price">Rs {itemPrice} each</p>
                  </div>
                  <div className="item-total">Rs {itemTotal}</div>
                </div>
              );
            })}
          </div>
          <div className="order-totals">
            <div className="subtotal">
              <span>Subtotal:</span>
              <span>Rs {calculateTotal()}</span>
            </div>
            <div className="shipping">
              <span>Shipping:</span>
              <span>FREE</span>
            </div>
            <div className="tax">
              <span>Tax:</span>
              <span>Rs 0</span>
            </div>
            <div className="checkout-total">
              <strong>Total:</strong>
              <strong>Rs {calculateTotal()}</strong>
            </div>
          </div>
        </div>

        <form className="checkout-form" onSubmit={handleSubmit}>
          <div className="shipping-section">
            <h2>Shipping Information</h2>
            <div className="input-group">
              <input
                type="text"
                placeholder="Full Name"
                value={shippingInfo.fullName}
                onChange={(e) => setShippingInfo({...shippingInfo, fullName: e.target.value})}
                className={errors.fullName ? 'error' : ''}
                required
              />
              {errors.fullName && <span className="error-message">{errors.fullName}</span>}
            </div>
            
            <div className="input-group">
              <input
                type="text"
                placeholder="Address"
                value={shippingInfo.address}
                onChange={(e) => setShippingInfo({...shippingInfo, address: e.target.value})}
                className={errors.address ? 'error' : ''}
                required
              />
              {errors.address && <span className="error-message">{errors.address}</span>}
            </div>
            
            <div className="form-row">
              <div className="input-group">
                <input
                  type="text"
                  placeholder="City"
                  value={shippingInfo.city}
                  onChange={(e) => setShippingInfo({...shippingInfo, city: e.target.value})}
                  className={errors.city ? 'error' : ''}
                  required
                />
                {errors.city && <span className="error-message">{errors.city}</span>}
              </div>
              
              <div className="input-group">
                <input
                  type="text"
                  placeholder="Postal Code"
                  value={shippingInfo.postalCode}
                  onChange={(e) => setShippingInfo({...shippingInfo, postalCode: e.target.value})}
                  className={errors.postalCode ? 'error' : ''}
                  required
                />
                {errors.postalCode && <span className="error-message">{errors.postalCode}</span>}
              </div>
            </div>

            <div className="input-group">
              <input
                type="tel"
                placeholder="Phone Number"
                value={shippingInfo.phone}
                onChange={(e) => setShippingInfo({...shippingInfo, phone: e.target.value})}
                className={errors.phone ? 'error' : ''}
                required
              />
              {errors.phone && <span className="error-message">{errors.phone}</span>}
            </div>

            <div className="input-group">
              <input
                type="email"
                placeholder="Email"
                value={shippingInfo.email}
                onChange={(e) => setShippingInfo({...shippingInfo, email: e.target.value})}
                className={errors.email ? 'error' : ''}
                required
              />
              {errors.email && <span className="error-message">{errors.email}</span>}
            </div>
          </div>

          <div className="payment-section">
            <h2>Payment Method</h2>
            
            {/* Payment Method Selection */}
            <div className="payment-methods">
              <label className="payment-option">
                <input 
                  type="radio" 
                  value="card" 
                  checked={paymentMethod === 'card'}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                />
                <span className="radio-custom"></span>
                Credit/Debit Card
              </label>
              
              <label className="payment-option">
                <input 
                  type="radio" 
                  value="upi" 
                  checked={paymentMethod === 'upi'}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                />
                <span className="radio-custom"></span>
                UPI Payment
              </label>
              
              <label className="payment-option">
                <input 
                  type="radio" 
                  value="cod" 
                  checked={paymentMethod === 'cod'}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                />
                <span className="radio-custom"></span>
                Cash on Delivery
              </label>
            </div>

            {/* Card Payment Details */}
            {paymentMethod === 'card' && (
              <div className="card-details">
                <div className="input-group">
                  <label>Card Number</label>
                  <input
                    type="text"
                    placeholder="1234 5678 9012 3456"
                    value={paymentInfo.cardNumber}
                    onChange={handleCardNumberChange}
                    maxLength="19"
                    className={errors.cardNumber ? 'error' : ''}
                    required
                  />
                  {errors.cardNumber && <span className="error-message">{errors.cardNumber}</span>}
                </div>

                <div className="form-row">
                  <div className="input-group">
                    <label>Expiry Date</label>
                    <input
                      type="text"
                      placeholder="MM/YY"
                      value={paymentInfo.expiryDate}
                      onChange={handleExpiryDateChange}
                      maxLength="5"
                      className={errors.expiryDate ? 'error' : ''}
                      required
                    />
                    {errors.expiryDate && <span className="error-message">{errors.expiryDate}</span>}
                  </div>

                  <div className="input-group">
                    <label>CVV</label>
                    <input
                      type="password"
                      placeholder="123"
                      value={paymentInfo.cvv}
                      onChange={handleCvvChange}
                      maxLength="3"
                      className={errors.cvv ? 'error' : ''}
                      required
                    />
                    {errors.cvv && <span className="error-message">{errors.cvv}</span>}
                  </div>
                </div>

                <div className="input-group">
                  <label>Name on Card</label>
                  <input
                    type="text"
                    placeholder="John Doe"
                    value={paymentInfo.nameOnCard}
                    onChange={(e) => setPaymentInfo({...paymentInfo, nameOnCard: e.target.value})}
                    className={errors.nameOnCard ? 'error' : ''}
                    required
                  />
                  {errors.nameOnCard && <span className="error-message">{errors.nameOnCard}</span>}
                </div>
              </div>
            )}

            {/* UPI Payment Option */}
            {paymentMethod === 'upi' && (
              <div className="upi-section">
                <div className="input-group">
                  <label>UPI ID</label>
                  <input
                    type="text"
                    placeholder="yourname@upi"
                    value={paymentInfo.upiId}
                    onChange={(e) => setPaymentInfo({...paymentInfo, upiId: e.target.value})}
                    className={errors.upiId ? 'error' : ''}
                    required
                  />
                  {errors.upiId && <span className="error-message">{errors.upiId}</span>}
                </div>
                <p className="upi-hint">Enter your UPI ID (e.g., yourname@paytm, yourname@ybl)</p>
              </div>
            )}

            {/* Cash on Delivery Option */}
            {paymentMethod === 'cod' && (
              <div className="cod-section">
                <div className="cod-info">
                  <p>💰 Pay when your order is delivered</p>
                  <p>Extra ₹30 charges may apply for COD orders</p>
                </div>
              </div>
            )}

            {/* Security Features */}
            <div className="security-features">
              <div className="secure-badge">
                <span>🔒</span>
                <span>Secure SSL Encryption</span>
              </div>
              <div className="payment-security">
                <p>Your payment information is secure and encrypted</p>
              </div>
            </div>
          </div>

          <button 
            type="submit" 
            className="place-order-btn"
            disabled={isProcessing}
          >
            {isProcessing ? (
              <>
                <div className="spinner"></div>
                Processing...
              </>
            ) : (
              `Place Order • Rs ${calculateTotal()}`
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Checkout;