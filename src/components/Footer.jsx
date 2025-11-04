import React from "react";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="small-footer">
      <p>© 2025 SalonPro. All Rights Reserved.</p>
      <div className="footer-contact">
        <p>
          Contact us:{" "}
          <a href="mailto:salonpro@gmail.com">salonpro@gmail.com</a> |{" "}
          <a href="tel:+919876543210">+91 98765 43210</a>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
