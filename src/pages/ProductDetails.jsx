import React, { useContext } from "react";

import { useParams } from "react-router-dom";

import products
from "../components/Products/productsData";

import { CartContext }
from "../context/CartContext";

import { WishlistContext }
from "../context/WishlistContext";

import {
  FaHeart,
  FaStar
} from "react-icons/fa";

import "./ProductDetails.css";

const ProductDetails = () => {

  const { id } = useParams();

  const { addToCart } =
    useContext(CartContext);

  const { addToWishlist } =
    useContext(WishlistContext);

  const product = products.find(
    (item) => item.id === Number(id)
  );

  if (!product) {
    return <h1>Product Not Found</h1>;
  }

  return (

    <section className="product-details">

      <div className="details-image">

        <img
          src={product.img}
          alt={product.name}
        />

      </div>

      <div className="details-content">

        <h1>{product.name}</h1>

        <div className="details-rating">

          <FaStar />

          <span>{product.rating}</span>

        </div>

        <div className="details-price">

          <span className="new-price">
            ${product.price}
          </span>

          <span className="old-price">
            ${product.oldPrice}
          </span>

        </div>

        <p className="details-desc">

          Experience premium comfort and
          modern elegance with this beautifully
          crafted furniture piece designed
          for luxury interiors.

        </p>

        <div className="details-buttons">

          <button
            className="cart-btn"
            onClick={() =>
              addToCart(product)
            }
          >
            Add To Cart
          </button>

          <button
            className="wish-btn"
            onClick={() =>
              addToWishlist(product)
            }
          >
            <FaHeart />
            Wishlist
          </button>

        </div>

      </div>

    </section>
  );
};

export default ProductDetails;