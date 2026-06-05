import React from "react";

import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";

import Navbar from "./components/Navbar";
import ProductCard from "./components/ProductCard";
import Products from "./components/Products";

import Home from "./pages/Home";
import Men from "./pages/Men";
import Women from "./pages/Women";
import Kids from "./pages/Kids";
import Beauty from "./pages/Beauty";
import Genz from "./pages/Genz";

import Wishlist from "./pages/Wishlist";
import Bag from "./pages/Bag";
import Profile from "./pages/Profile";

import Login from "./pages/Login";
import Register from "./pages/Register";

import Orders from "./pages/Orders";
import Address from "./pages/Address";
import Payments from "./pages/Payments";
import Settings from "./pages/Settings";
import Search from "./pages/Search";

/* MAIN APP CONTENT */
const AppContent = () => {
  const location = useLocation();

  // CATEGORY PAGES
  const categoryPages = ["/men", "/women", "/kid", "/beauty", "/genz"];

  const isCategoryPage = categoryPages.includes(location.pathname);

  const isMobile = window.innerWidth <= 768;

  return (
    <>
      {/* NAVBAR */}
      {(!isCategoryPage || !isMobile) && <Navbar />}

      {/* ROUTES */}
      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/products" element={<Products />} />

        <Route path="/men" element={<Men />} />

        <Route path="/women" element={<Women />} />

        <Route path="/kid" element={<Kids />} />

        <Route path="/beauty" element={<Beauty />} />

        <Route path="/genz" element={<Genz />} />

        <Route path="/wishlist" element={<Wishlist />} />

        <Route path="/bag" element={<Bag />} />

        <Route path="/profile" element={<Profile />} />

        <Route path="/login" element={<Login />} />

        <Route path="/register" element={<Register />} />

        <Route path="/orders" element={<Orders />} />

        <Route path="/address" element={<Address />} />

        <Route path="/payments" element={<Payments />} />

        <Route path="/settings" element={<Settings />} />

        <Route path="/search" element={<Search />} />
      </Routes>
    </>
  );
};

/* APP */
const App = () => {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
};

export default App;
