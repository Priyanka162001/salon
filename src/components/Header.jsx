import React from 'react';
import { Link } from 'react-router-dom';
import './Header.css';

const Header = ({ cart = [] }) => {
  return (
    <header className="header">
      <div className="container">
        <nav className="nav">
          <div className="logo">
            <Link to="/">SalonPro</Link>
          </div>
          <ul className="nav-links">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/book-appointments">Book Appointments</Link></li>
            <li><Link to="/view-stylists">View Stylists</Link></li>
            <li><Link to="/product-list">Products</Link></li>
            <li><Link to="/login">Login</Link></li>
          </ul>
          <div className="header-actions">
            <Link to="/cart" className="cart-icon">
              🛒
              {cart.length > 0 && (
                <span className="cart-count">{cart.length}</span>
              )}
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Header;