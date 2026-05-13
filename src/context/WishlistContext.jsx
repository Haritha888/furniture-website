import { createContext, useState } from "react";

export const WishlistContext = createContext();

const WishlistProvider = ({ children }) => {

  const [wishlistItems, setWishlistItems] =
    useState([]);

  // ADD TO WISHLIST

  const addToWishlist = (product) => {

    const exist = wishlistItems.find(
      (item) => item.id === product.id
    );

    if (!exist) {
      setWishlistItems([
        ...wishlistItems,
        product,
      ]);
    }
  };

  // REMOVE

  const removeWishlist = (id) => {

    setWishlistItems(
      wishlistItems.filter(
        (item) => item.id !== id
      )
    );
  };

  return (
    <WishlistContext.Provider
      value={{
        wishlistItems,
        addToWishlist,
        removeWishlist,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
};

export default WishlistProvider;