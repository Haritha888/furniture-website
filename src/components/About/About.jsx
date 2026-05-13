import React from "react";
import "./About.css";

import aboutImg from "../../assets/furniture-home1.jpg";

const About = () => {
  return (
    <section className="about">

      {/* LEFT CONTENT */}
      <div className="about-left">

        <p className="about-tag">ABOUT US</p>

        <h2>
          We Create Modern &
          Elegant Furniture
        </h2>

        <p className="about-desc">
          At VK Furnitures, we believe furniture is more than
          just decoration — it’s a reflection of comfort,
          lifestyle, and personality. We provide premium
          quality modern furniture designed to bring beauty
          and functionality into every home.
        </p>

        <div className="about-features">
          <div className="feature">
            ✅ Premium Quality Products
          </div>

          <div className="feature">
            ✅ Modern & Stylish Designs
          </div>

          <div className="feature">
            ✅ Affordable Pricing
          </div>

          <div className="feature">
            ✅ Trusted by Thousands
          </div>
        </div>

        <button className="about-btn">
          Explore More
        </button>

      </div>

      {/* RIGHT IMAGE */}
      <div className="about-right">
        <img src={aboutImg} alt="Furniture" />
      </div>

    </section>
  );
};

export default About;