import React, { useState, useEffect } from "react";

import { Search, Heart, ShoppingBag, User } from "lucide-react";

import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();

  const [search, setSearch] = useState("");

  // MOBILE SCREEN STATE
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  // SCREEN RESIZE LISTENER
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // ENTER KEY SEARCH
  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      navigate(`/search?query=${search}`);
    }
  };

  return (
    <nav
      style={{
        ...styles.navbar,
        height: isMobile ? "70px" : "80px",
        padding: isMobile ? "0 12px" : "0 30px",
        overflowX: "auto",
      }}
    >
      {/* LEFT SECTION */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: isMobile ? "18px" : "40px",
          width: "100%",
        }}
      >
        {/* LOGO */}
        <Link
          to="/"
          style={{
            ...styles.logo,
            fontSize: isMobile ? "24px" : "32px",
            whiteSpace: "nowrap",
          }}
        >
          ShopEase
        </Link>

        {/* LINKS */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: isMobile ? "18px" : "25px",
            width: isMobile ? "100%" : "55%",
            flex: isMobile ? 1 : 0,
            minWidth: 0,
          }}
        >
          <Link to="/men" style={styles.link}>
            MEN
          </Link>

          <Link to="/women" style={styles.link}>
            WOMEN
          </Link>

          <Link to="/kid" style={styles.link}>
            KID
          </Link>

          <Link to="/beauty" style={styles.link}>
            BEAUTY
          </Link>

          <Link to="/genz" style={styles.link}>
            GENZ
          </Link>
        </div>
      </div>

      {/* DESKTOP ONLY */}
      {!isMobile && (
        <>
          {/* SEARCH */}
          <div style={styles.searchBox}>
            <Search size={18} color="#777" />

            <input
              type="text"
              placeholder="Search products..."
              style={styles.searchInput}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onKeyDown={handleKeyDown}
            />
          </div>

          {/* ICONS */}
          <div style={styles.icons}>
            <Link to="/profile" style={styles.iconBox}>
              <User size={20} />
              <span>Profile</span>
            </Link>

            <Link to="/wishlist" style={styles.iconBox}>
              <Heart size={20} />
              <span>Wishlist</span>
            </Link>

            <Link to="/bag" style={styles.iconBox}>
              <ShoppingBag size={20} />
              <span>Bag</span>
            </Link>
          </div>
        </>
      )}
    </nav>
  );
  
};

const styles = {
  navbar: {
    position: "sticky",
    top: 0,
    zIndex: 1000,
    width: "100%",
    display: "flex",
    alignItems: "center",
    justifyContent: "flex-start",
    background: "linear-gradient(to right, #F7D6D9, #F5ECE7)",
    boxShadow: "0 2px 15px rgba(0,0,0,0.08)",
    boxSizing: "border-box",
    gap: "20px",
  },

  logo: {
    textDecoration: "none",
    fontWeight: "bold",
    color: "#ec9da3",
  },

  links: {
    display: "flex",
  },

  link: {
    textDecoration: "none",
    color: "#333",
    fontWeight: "bold",
    fontSize: "15px",
  },

  searchBox: {
    flex: 1.5,
    minWidth: "250px",
    maxWidth: "650px",
    display: "flex",
    alignItems: "center",
    gap: "10px",
    background: "white",
    padding: "14px 20px",
    borderRadius: "14px",
    margin: "0 18px",
  },
  searchInput: {
    border: "none",
    outline: "none",
    width: "100%",
    background: "transparent",
    fontSize: "14px",
  },

  icons: {
    display: "flex",
    gap: "22px",
  },

  iconBox: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    textDecoration: "none",
    color: "#333",
    fontSize: "12px",
  },
};

export default Navbar;
