import React, { useContext } from "react";

import { CartContext }
from "../context/CartContext";

import "./Cart.css";

const Cart = () => {

  const {
    cartItems,
    removeFromCart,
    increaseQty,
    decreaseQty,
    totalPrice,
  } = useContext(CartContext);

  return (

    <div className="cart-page">

      <h1>Shopping Cart</h1>

      {cartItems.length === 0 ? (

        <h2>Your cart is empty</h2>

      ) : (

        <>

          {cartItems.map((item) => (

            <div
              className="cart-item"
              key={item.id}
            >

              <img
                src={item.img}
                alt={item.name}
              />

              <div className="cart-details">

                <h3>{item.name}</h3>

                <p>${item.price}</p>

                <div className="qty-buttons">

                  <button
                    onClick={() =>
                      decreaseQty(item.id)
                    }
                  >
                    -
                  </button>

                  <span>
                    {item.quantity}
                  </span>

                  <button
                    onClick={() =>
                      increaseQty(item.id)
                    }
                  >
                    +
                  </button>

                </div>

                <button
                  className="remove-btn"
                  onClick={() =>
                    removeFromCart(item.id)
                  }
                >
                  Remove
                </button>

              </div>

            </div>
          ))}

          <h2 className="total-price">
            Total: ${totalPrice}
          </h2>

        </>

      )}

    </div>
  );
};

export default Cart;