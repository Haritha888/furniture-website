import React, { useContext } from "react";

import { WishlistContext }
from "../context/WishlistContext";

import "./Wishlist.css";

const Wishlist = () => {

  const {
    wishlistItems,
    removeWishlist,
  } = useContext(WishlistContext);

  return (

    <div className="wishlist-page">

      <h1>Wishlist</h1>

      {wishlistItems.length === 0 ? (

        <h2>No wishlist items</h2>

      ) : (

        wishlistItems.map((item) => (

          <div
            className="wishlist-item"
            key={item.id}
          >

            <img
              src={item.img}
              alt={item.name}
            />

            <div>

              <h3>{item.name}</h3>

              <p>${item.price}</p>

              <button
                onClick={() =>
                  removeWishlist(item.id)
                }
              >
                Remove
              </button>

            </div>

          </div>
        ))
      )}

    </div>
  );
};

export default Wishlist;