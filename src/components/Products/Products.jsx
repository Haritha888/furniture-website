import React, {
  useState,
  useContext,
} from "react";

import "./Products.css";

import {
  FaHeart,
  FaStar,
} from "react-icons/fa";

import products from "./productsData";

import {
  useNavigate,
  useLocation,
} from "react-router-dom";

import { CartContext }
from "../../context/CartContext";

import { WishlistContext }
from "../../context/WishlistContext";

const Products = () => {

  const [activeTab, setActiveTab] =
    useState("all");

  const [visible, setVisible] =
    useState(10);

  const navigate = useNavigate();

  const location = useLocation();

  const queryParams =
    new URLSearchParams(location.search);

  const search =
    queryParams.get("search") || "";

  const { addToCart } =
    useContext(CartContext);

  const { addToWishlist } =
    useContext(WishlistContext);

  // FILTER PRODUCTS

  const filteredProducts =
    products.filter((item) => {

      const categoryMatch =
        activeTab === "all" ||
        item.category === activeTab;

      const searchMatch =
        item.name
          .toLowerCase()
          .includes(search.toLowerCase());

      return categoryMatch && searchMatch;
    });

  // LOAD MORE

  const loadMore = () => {
    setVisible((prev) => prev + 10);
  };

  return (

    <section className="products">

      {/* TITLE */}

      <div className="title">

        <p>Our Furniture</p>

        <h2>
          Products <span>Collections</span>
        </h2>

      </div>

      {/* TABS */}

      <div className="tabs">

        <button
          onClick={() => setActiveTab("all")}
          className={
            activeTab === "all"
              ? "active"
              : ""
          }
        >
          All
        </button>

        <button
          onClick={() => setActiveTab("bed")}
          className={
            activeTab === "bed"
              ? "active"
              : ""
          }
        >
          Beds
        </button>

        <button
          onClick={() => setActiveTab("chair")}
          className={
            activeTab === "chair"
              ? "active"
              : ""
          }
        >
          Chairs
        </button>

        <button
          onClick={() => setActiveTab("sofa")}
          className={
            activeTab === "sofa"
              ? "active"
              : ""
          }
        >
          Sofas
        </button>

        <button
          onClick={() => setActiveTab("table")}
          className={
            activeTab === "table"
              ? "active"
              : ""
          }
        >
          Tables
        </button>

        <button
          onClick={() =>
            setActiveTab("cupboard")
          }
          className={
            activeTab === "cupboard"
              ? "active"
              : ""
          }
        >
          Cupboards
        </button>

      </div>

      {/* PRODUCTS GRID */}

      <div className="products-grid">

        {filteredProducts
          .slice(0, visible)
          .map((item) => (

          <div
            className="card"
            key={item.id}
          >

            {/* WISHLIST */}

            <FaHeart
              className="wishlist"
              onClick={() =>
                addToWishlist(item)
              }
            />

            {/* IMAGE */}

            <img
              src={item.img}
              alt={item.name}
              onClick={() =>
                navigate(
                  `/product/${item.id}`
                )
              }
            />

            {/* CONTENT */}

            <div className="card-content">

              <h4>{item.name}</h4>

              <div className="rating">

                <FaStar />

                <span>
                  {item.rating}
                </span>

              </div>

              <div className="price">

                <span className="new">
                  ${item.price}
                </span>

                <span className="old">
                  ${item.oldPrice}
                </span>

              </div>

              {/* ADD TO CART */}

              <button
                className="add-cart-btn"
                onClick={() =>
                  addToCart(item)
                }
              >
                Add To Cart
              </button>

            </div>

          </div>
        ))}

      </div>

      {/* LOAD MORE */}

      {visible < filteredProducts.length && (

        <div className="load-more">

          <button onClick={loadMore}>
            Load More
          </button>

        </div>
      )}

    </section>
  );
};

export default Products;