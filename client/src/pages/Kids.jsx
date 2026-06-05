import React, { useState, useEffect } from "react";
import TopNavbar from "../components/TopNavbar";
import ProductCard from "../components/ProductCard";
import BottomNavbar from "../components/BottomNavbar";

import { Search, Heart, ShoppingBag } from "lucide-react";

const Kids = () => {
  const [products, setProducts] = useState([]);

  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  // RESPONSIVE SCREEN
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // FETCH PRODUCTS
  useEffect(() => {
    fetch("http://localhost:5000/api/products")
      .then((res) => res.json())
      .then((data) => {
        const kidsProducts = data.filter((item) => item.category === "Kids");

        setProducts(kidsProducts);
      });
  }, []);

  return (
    <>
      {window.innerWidth <= 768 && <TopNavbar />}
      <div style={styles.container}>
        {/* MOBILE HEADER */}

        {/* HERO SECTION */}
        <div style={styles.hero}>
          <div style={styles.overlay}></div>

          <div style={styles.heroContent}>
            <h1
              style={{
                ...styles.title,
                fontSize: isMobile ? "34px" : "60px",
              }}
            >
              Kids Fashion Collection
            </h1>

            <p
              style={{
                ...styles.subtitle,
                fontSize: isMobile ? "15px" : "20px",
              }}
            >
              Explore cute, colorful and trendy outfits for kids.
            </p>

            <button style={styles.button}>Explore Now</button>
          </div>
        </div>

        {/* PRODUCTS */}
        <div style={styles.productsSection}>
          <h1
            style={{
              ...styles.heading,
              fontSize: isMobile ? "30px" : "42px",
            }}
          >
            Trending Products
          </h1>

          <div
            style={{
              ...styles.productsGrid,
              gridTemplateColumns: isMobile
                ? "repeat(2,1fr)"
                : window.innerWidth <= 1024
                  ? "repeat(3,1fr)"
                  : "repeat(4,1fr)",
            }}
          >
            {products.map((item) => (
              <ProductCard key={item._id} item={item} />
            ))}
          </div>
        </div>
      </div>

      {/* MOBILE ONLY BOTTOM NAVBAR */}
      {isMobile && <BottomNavbar />}
    </>
  );
};

const styles = {
  container: {
    background: "linear-gradient(to right, #F7D6D9, #F5ECE7)",

    minHeight: "100vh",

    fontFamily: "Arial",
  },

  /* MOBILE HEADER */

  mobileHeader: {
    height: "65px",

    background: "#fff",

    display: "flex",

    alignItems: "center",

    justifyContent: "space-between",

    padding: "0 16px",

    position: "sticky",

    top: 0,

    zIndex: 1000,

    boxShadow: "0 2px 10px rgba(0,0,0,0.06)",
  },

  mobileLeft: {
    display: "flex",

    alignItems: "center",

    gap: "14px",
  },

  backBtn: {
    border: "none",

    background: "transparent",

    fontSize: "28px",

    cursor: "pointer",

    color: "#333",
  },

  mobileLogo: {
    color: "#ec9da3",

    fontWeight: "bold",

    fontSize: "28px",

    margin: 0,
  },

  mobileIcons: {
    display: "flex",

    alignItems: "center",

    gap: "18px",

    color: "#333",
  },

  /* HERO */

  hero: {
    height: "50vh",

    backgroundImage:
      "url('https://images.openai.com/static-rsc-4/MCU16ogcuCcbIiPVpfti80kX--m2NqlAn09JXAPq_-4zmqGTlK9PPyrs2cFDD6QT0_THOT00mHv2P0GaNAZ9Avm12UQ_iZexWOwaweBHy1x96EELouEx6C7G0OVqQCK984XEn7hCYzGU07Z9H_UV7eKMGveVEjU_-x1qhomAQ1xM_glO2T4re87gHwsJxoCA?purpose=fullsize')",

    backgroundPosition: "center",

    position: "relative",

    display: "flex",

    alignItems: "center",

    justifyContent: "center",

    textAlign: "center",
  },

  overlay: {
    position: "absolute",

    inset: 0,

    background: "rgba(0,0,0,0.35)",
  },

  heroContent: {
    position: "relative",

    zIndex: 2,

    color: "white",

    padding: "20px",
  },

  title: {
    marginBottom: "18px",

    fontWeight: "bold",
  },

  subtitle: {
    maxWidth: "700px",

    lineHeight: "1.7",
  },

  button: {
    marginTop: "30px",

    padding: "14px 34px",

    border: "none",

    borderRadius: "40px",

    background: "#ec9da3",

    color: "white",

    fontSize: "17px",

    cursor: "pointer",

    fontWeight: "bold",

    transition: "0.3s",
  },

  /* PRODUCTS */

  productsSection: {
    padding: window.innerWidth <= 768 ? "35px 12px 90px" : "60px 40px",
  },

  heading: {
    textAlign: "center",

    color: "#ec9da3",

    marginBottom: "45px",
  },

  productsGrid: {
    display: "grid",

    gap: window.innerWidth <= 768 ? "12px" : "25px",
  },
};

export default Kids;
