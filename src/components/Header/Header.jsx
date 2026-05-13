import "./Header.css";

import {
  Link,
  NavLink,
  useNavigate,
} from "react-router-dom";

import {
  FaSearch,
  FaHeart,
  FaShoppingCart,
  FaUser,
  FaBars,
  FaTimes,
} from "react-icons/fa";

import {
  useContext,
  useState,
} from "react";

import { CartContext }
from "../../context/CartContext";

import { WishlistContext }
from "../../context/WishlistContext";

const Header = () => {

  const { cartItems } =
    useContext(CartContext);

  const { wishlistItems } =
    useContext(WishlistContext);

  const [menuOpen, setMenuOpen] =
    useState(false);

  const [search, setSearch] =
    useState("");

  const navigate = useNavigate();

  // SEARCH FUNCTION

  const handleSearch = () => {

    if (search.trim() !== "") {

      navigate(
        `/collections?search=${search}`
      );

    }

  };

  return (

    <header className="header">

      {/* LOGO */}

      <div className="logo">

        <Link to="/">
          🪑 VK Furniture
        </Link>

      </div>

      {/* MOBILE MENU */}

      <div
        className="menu-toggle"
        onClick={() =>
          setMenuOpen(!menuOpen)
        }
      >

        {menuOpen ? <FaTimes /> : <FaBars />}

      </div>

      {/* NAVIGATION */}

      <nav
        className={`nav-links ${
          menuOpen ? "active" : ""
        }`}
      >

        <NavLink to="/">
          Home
        </NavLink>

        <NavLink to="/collections">
          Collections
        </NavLink>

        <NavLink to="/about">
          About
        </NavLink>

        <NavLink to="/blog">
          Blog
        </NavLink>

        <NavLink to="/contact">
          Contact
        </NavLink>

      </nav>

      {/* ICONS */}

      <div className="nav-icons">

        {/* SEARCH */}

        <div className="search-box">

          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
          />

          <FaSearch
            className="search-icon"
            onClick={handleSearch}
          />

        </div>

        {/* WISHLIST */}

        <Link
          to="/wishlist"
          className="icon-wrapper"
        >

          <FaHeart />

          {wishlistItems.length > 0 && (

            <span className="badge">

              {wishlistItems.length}

            </span>
          )}

        </Link>

        {/* CART */}

        <Link
          to="/cart"
          className="icon-wrapper"
        >

          <FaShoppingCart />

          {cartItems.length > 0 && (

            <span className="badge">

              {cartItems.length}

            </span>
          )}

        </Link>

        {/* USER */}

        <Link
          to="/signup"
          className="icon-wrapper"
        >

          <FaUser />

        </Link>

      </div>

    </header>
  );
};

export default Header;