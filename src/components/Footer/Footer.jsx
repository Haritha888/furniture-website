import React from "react";
import "./Footer.css";

import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="footer">

      <div className="footer-container">

        {/* LOGO SECTION */}
        <div className="footer-box">
          <h2>🪑 VK Furnitures</h2>

          <p>
            Premium quality furniture designed
            for modern homes with comfort,
            elegance, and style.
          </p>
        </div>

        {/* QUICK LINKS */}
        <div className="footer-box">
          <h4>Quick Links</h4>

          <ul>
            <li>
              <Link to="/">Home</Link>
            </li>

            <li>
              <Link to="/collections">
                Collections
              </Link>
            </li>

            <li>
              <Link to="/about">
                About
              </Link>
            </li>

            <li>
              <Link to="/blog">
                Blog
              </Link>
            </li>

            <li>
              <Link to="/contact">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        {/* CONTACT */}
        <div className="footer-box">
          <h4>Contact Info</h4>

          <p>Email: info@vkfurnitures.com</p>

          <p>Phone: +91 9876543210</p>

          <p>Location: Hyderabad, India</p>
        </div>

      </div>

      {/* COPYRIGHT */}
      <div className="footer-bottom">
        <p>
          © 2026 VK Furnitures. All Rights Reserved.
        </p>
      </div>

    </footer>
  );
};

export default Footer;