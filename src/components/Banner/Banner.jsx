import React from "react";
import "./Banner.css";
import banner from "../../assets/furniture-home.jpg";

const Banner = () => {
  return (
    <section
      className="banner"
      style={{ backgroundImage: `url(${banner})` }}
    >
      {/* Overlay */}
      <div className="overlay"></div>

      {/* HERO CONTENT */}
      <div className="banner-container">

        <div className="banner-content">
          <p className="tag">🪑 The Best Online Furniture Store</p>

          <h1>
            Explore Our <span>Modern</span><br />
            <span>Furniture Collection</span>
          </h1>

          <p className="desc">
            Discover premium furniture crafted for comfort,
            style, and durability. Upgrade your home with
            elegant and modern designs made for every space.
          </p>

          <div className="buttons">
            <button className="shop-btn">Shop Now →</button>
            <button className="view-btn">View All Products</button>
          </div>

          <div className="ratings">
            <div className="users">
              <img src="https://i.pravatar.cc/40?img=1" alt="" />
              <img src="https://i.pravatar.cc/40?img=2" alt="" />
              <img src="https://i.pravatar.cc/40?img=3" alt="" />
              <span>+</span>
            </div>

            <p>
              <strong>4.9 Ratings+</strong><br />
              Trusted by 50k+ customers
            </p>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Banner;