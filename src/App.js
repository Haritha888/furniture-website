import "./App.css";

import {
  Routes,
  Route,
} from "react-router-dom";

/* CONTEXT */

import CartProvider from "./context/CartContext";
import WishlistProvider from "./context/WishlistContext";

/* COMPONENTS */

import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";
import Home from "./components/Home/Home";

/* PAGES */

import Cart from "./pages/Cart";
import Wishlist from "./pages/Wishlist";
import Login from "./pages/Login";
import ProductDetails from "./pages/ProductDetails";
import Collections from "./pages/Collections";
import AboutPage from "./pages/AboutPage";
import BlogPage from "./pages/BlogPage";
import Contact from "./pages/Contact";
import Signup from "./pages/Signup";

function App() {

  return (

    <CartProvider>

      <WishlistProvider>

        <Header />

        <Routes>

          {/* HOME */}

          <Route
            path="/"
            element={<Home />}
          />

          {/* COLLECTIONS */}

          <Route
            path="/collections"
            element={<Collections />}
          />

          {/* PRODUCT DETAILS */}

          <Route
            path="/product/:id"
            element={<ProductDetails />}
          />

          {/* CART */}

          <Route
            path="/cart"
            element={<Cart />}
          />

          {/* WISHLIST */}

          <Route
            path="/wishlist"
            element={<Wishlist />}
          />

          <Route
            path="/signup"
            element={<Signup />}
          />

          {/* LOGIN */}

          <Route
            path="/login"
            element={<Login />}
          />

          {/* ABOUT */}

          <Route
            path="/about"
            element={<AboutPage />}
          />

          {/* BLOG */}

          <Route
            path="/blog"
            element={<BlogPage />}
          />

          {/* CONTACT */}

          <Route
            path="/contact"
            element={<Contact />}
          />

        </Routes>

        <Footer />

      </WishlistProvider>

    </CartProvider>

  );
}

export default App;