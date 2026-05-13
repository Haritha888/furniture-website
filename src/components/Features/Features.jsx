import React from "react";
import "./Features.css";

import {
  FaShippingFast,
  FaCreditCard,
  FaHeadset
} from "react-icons/fa";

const Features = () => {
  return (
    <section className="features">

      {/* FEATURE 1 */}
      <div className="feature-box">

        <div className="feature-icon">
          <FaShippingFast />
        </div>

        <div className="feature-content">
          <h4>Free Shipping</h4>
          <p>Free shipping for orders above $180</p>
        </div>

      </div>

      {/* FEATURE 2 */}
      <div className="feature-box">

        <div className="feature-icon">
          <FaCreditCard />
        </div>

        <div className="feature-content">
          <h4>Flexible Payment</h4>
          <p>Multiple secure payment options</p>
        </div>

      </div>

      {/* FEATURE 3 */}
      <div className="feature-box">

        <div className="feature-icon">
          <FaHeadset />
        </div>

        <div className="feature-content">
          <h4>24×7 Support</h4>
          <p>We support online all days</p>
        </div>

      </div>

    </section>
  );
};

export default Features;