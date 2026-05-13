import React from "react";
import "./Newsletter.css";

const Newsletter = () => {
  return (
    <section className="newsletter">

      <h2>Subscribe to Our Newsletter</h2>
      <p>Get latest updates and offers</p>

      <div className="newsletter-box">
        <input type="email" placeholder="Enter your email" />
        <button>Subscribe</button>
      </div>

    </section>
  );
};

export default Newsletter;