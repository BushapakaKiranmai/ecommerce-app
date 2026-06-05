import React, { useState, useEffect } from "react";

import { Heart, ShoppingCart } from "lucide-react";

const Wishlist = () => {
  const [hovered, setHovered] = useState(null);

  const [products, setProducts] = useState([]);

  // LOAD WISHLIST ITEMS
  useEffect(() => {
    const wishlistItems = JSON.parse(localStorage.getItem("wishlist")) || [];

    setProducts(wishlistItems);
  }, []);

  // REMOVE FROM WISHLIST
  const removeFromWishlist = (index) => {
    const updatedWishlist = [...products];

    updatedWishlist.splice(index, 1);

    setProducts(updatedWishlist);

    localStorage.setItem("wishlist", JSON.stringify(updatedWishlist));
  };

  return (
    <div style={styles.container}>
      {/* HEADER */}
      <div style={styles.header}>
        <h1 style={styles.title}>My Wishlist ❤️</h1>

        <p style={styles.subtitle}>
          Save your favorite products and shop later.
        </p>
      </div>

      {/* EMPTY WISHLIST */}
      {products.length === 0 ? (
        <div style={styles.emptyContainer}>
          <h2>No Wishlist Items ❤️</h2>
        </div>
      ) : (
        /* PRODUCTS */
        <div style={styles.productsGrid}>
          {products.map((product, index) => (
            <div
              key={index}
              style={{
                ...styles.card,
                ...(hovered === index ? styles.cardHover : {}),
              }}
              onMouseEnter={() => setHovered(index)}
              onMouseLeave={() => setHovered(null)}
            >
              {/* IMAGE */}
              <div style={styles.imageWrapper}>
                <img
                  src={product.image}
                  alt={product.name}
                  style={{
                    ...styles.image,
                    ...(hovered === index ? styles.imageHover : {}),
                  }}
                />

                {/* REMOVE BUTTON */}
                <div
                  style={styles.heartIcon}
                  onClick={() => removeFromWishlist(index)}
                >
                  <Heart size={20} fill="red" color="red" />
                </div>
              </div>

              {/* CONTENT */}
              <div style={styles.cardContent}>
                <h3 style={styles.productName}>{product.name}</h3>

                <p style={styles.price}>₹{product.price}</p>

                <button style={styles.cartBtn}>
                  <ShoppingCart size={18} />
                  Add to Bag
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const styles = {
  container: {
    minHeight: "100vh",

    background: "linear-gradient(to right, #F7D6D9, #F5ECE7)",

    padding: "50px 40px",

    fontFamily: "Arial",

    overflowX: "hidden",
  },

  header: {
    textAlign: "center",

    marginBottom: "50px",
  },

  title: {
    fontSize: "55px",

    color: "#ec9da3",

    marginBottom: "12px",
  },

  subtitle: {
    fontSize: "18px",

    color: "#666",
  },

  emptyContainer: {
    display: "flex",

    justifyContent: "center",

    alignItems: "center",

    height: "300px",

    color: "#555",

    fontSize: "28px",

    fontWeight: "bold",
  },

  productsGrid: {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fill, minmax(320px, 320px))",
  justifyContent: "center",
  gap: "25px",
},

  card: {
    background: "white",

    borderRadius: "20px",

    overflow: "hidden",

    transition: "0.4s ease",

    cursor: "pointer",

    boxShadow: "0 5px 20px rgba(0,0,0,0.08)",

    minHeight: "420px",

    display: "flex",

    flexDirection: "column",
  },

  cardHover: {
    transform: "translateY(-10px)",

    boxShadow: "0 15px 30px rgba(236,157,163,0.35)",
  },

  imageWrapper: {
    position: "relative",

    width: "100%",

    height: "260px",

    overflow: "hidden",

    background: "#f3f3f3",
  },

  image: {
    width: "100%",

    height: "100%",

    objectFit: "cover",

    transition: "0.5s",

    display: "block",
  },

  imageHover: {
    transform: "scale(1.08)",
  },

  heartIcon: {
    position: "absolute",

    top: "15px",

    right: "15px",

    width: "40px",

    height: "40px",

    borderRadius: "50%",

    background: "white",

    display: "flex",

    justifyContent: "center",

    alignItems: "center",

    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",

    cursor: "pointer",
  },

  cardContent: {
    padding: "18px",

    textAlign: "center",

    flex: 1,
  },

  productName: {
    color: "#333",

    fontSize: "18px",

    marginBottom: "10px",
  },

  price: {
    color: "#ec9da3",

    fontSize: "20px",

    fontWeight: "bold",

    marginBottom: "18px",
  },

  cartBtn: {
    width: "100%",

    padding: "12px",

    border: "none",

    borderRadius: "10px",

    background: "#ec9da3",

    color: "white",

    cursor: "pointer",

    fontWeight: "bold",

    fontSize: "15px",

    display: "flex",

    alignItems: "center",

    justifyContent: "center",

    gap: "10px",
  },
};

export default Wishlist;
