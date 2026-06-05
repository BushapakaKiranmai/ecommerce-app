import React, { useState} from "react";
import { Heart, ShoppingCart } from "lucide-react";
import { addToCart, addToWishlist } from "../utils/cart";

const ProductCard = ({ item }) => {
  const [showMessage, setShowMessage] = useState(false);
  const [hovered, setHovered] = useState(false);

  const [showWishlistMessage, setShowWishlistMessage] = useState(false);

  return (
    <>
      {showWishlistMessage && (
        <div style={styles.toast}>
          <div style={styles.toastIcon}>❤️</div>

          <div>
            <h3 style={styles.toastTitle}>Added to Wishlist</h3>

            <p style={styles.toastText}>Product added successfully</p>
          </div>
        </div>
      )}

      {showMessage && (
        <div style={styles.toast}>
          <div style={styles.toastIcon}>✅</div>

          <div>
            <h3 style={styles.toastTitle}>Added to cart</h3>

            <p style={styles.toastText}>Product added successfully</p>
          </div>
        </div>
      )}

      
        <div
          key={item._id}
          style={{
            ...styles.card,
            ...(hovered === item._id ? styles.cardHover : {}),
          }}
          onMouseEnter={() => setHovered(item._id)}
          onMouseLeave={() => setHovered(null)}
        >
          <div style={styles.imageWrapper}>
            <img
              src={item.image}
              alt={item.name}
              style={{
                ...styles.image,
                ...(hovered === item._id ? styles.imageHover : {}),
              }}
            />
          </div>

          {/* CONTENT */}
          <div style={styles.cardContent}>
            <h3 style={styles.productName}>{item.name}</h3>

            <p style={styles.price}>₹{item.price}</p>

            <div style={styles.buttonContainer}>
              <div
                style={styles.likeBtn}
                onClick={() => {
                  addToWishlist(item);

                  setShowWishlistMessage(true);

                  setTimeout(() => {
                    setShowWishlistMessage(false);
                  }, 1000);
                }}
              >
                <Heart size={22} color="red" />
              </div>

              <button
                style={styles.cartBtn}
                onClick={() => {
                  addToCart(item);

                  setShowMessage(true);

                  setTimeout(() => {
                    setShowMessage(false);
                  }, 1000);
                }}
              >
                <ShoppingCart size={18} />
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      
    </>
  );
}

const styles = {
  toast: {
    position: "fixed",
    top: "20px",
    right: "20px",
    background: "white",
    padding: "18px 24px",
    borderRadius: "16px",
    display: "flex",
    alignItems: "center",
    gap: "15px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.15)",
    zIndex: 9999,
  },

  toastIcon: {
    fontSize: "28px",
  },

  toastTitle: {
    margin: 0,
    fontSize: "18px",
    color: "#111",
  },

  toastText: {
    margin: 0,
    color: "#666",
    fontSize: "14px",
  },
  /* PRODUCTS */
  productsSection: {
    padding: window.innerWidth <= 768 ? "20px 10px" : "40px 50px",
  },

  //   heading: {
  //     textAlign: "center",
  //     fontSize: "42px",
  //     color: "#ec9da3",
  //     marginBottom: "45px",
  //   },

  card: {
    background: "white",
    borderRadius: "18px",
    overflow: "hidden",
    transition: "0.4s ease",
    cursor: "pointer",
    boxShadow: "0 5px 20px rgba(0,0,0,0.08)",
    minHeight: window.innerWidth <= 768 ? "300px" : "430px",
    display: "flex",
    flexDirection: "column",
    width: "100%",
    maxWidth: "320px",
    margin: "0 auto",
  },

  cardHover: {
    transform: "translateY(-10px)",
    boxShadow: "0 15px 30px rgba(236,157,163,0.35)",
  },

  imageWrapper: {
    width: "100%",
    height: window.innerWidth <= 768 ? "170px" : "300px",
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

  cardContent: {
    padding: "18px",
    textAlign: "center",
    flex: 1,
  },

  productName: {
    color: "#333",
    fontSize: window.innerWidth <= 768 ? "14px" : "18px",
    marginBottom: "10px",
  },

  price: {
    color: "#ec9da3",
    fontSize: window.innerWidth <= 768 ? "16px" : "20px",
    marginBottom: "15px",
  },

  cartBtn: {
    flex: 1,

    height: window.innerWidth <= 768 ? "34px" : "40px",

    border: "none",

    borderRadius: "14px",

    background: "linear-gradient(135deg,#ff758f,#ff8fa3)",

    color: "white",

    cursor: "pointer",

    fontWeight: "bold",

    fontSize: window.innerWidth <= 768 ? "11px" : "16px",

    display: "flex",

    alignItems: "center",

    justifyContent: "center",

    gap: "10px",

    boxShadow: "0 8px 20px rgba(255,118,143,0.35)",
    whiteSpace: "nowrap", 
    padding: "0 12px",
  },

  buttonContainer: {
    display: "flex",

    alignItems: "center",

    gap: "12px",

    marginTop: "10px",
  },

  likeBtn: {
    width: window.innerWidth <= 768 ? "34px" : "40px",

    height: window.innerWidth <= 768 ? "34px" : "40px",

    borderRadius: "14px",

    background: "white",

    display: "flex",

    justifyContent: "center",

    alignItems: "center",

    cursor: "pointer",

    border: "2px solid #ffd1dc",

    boxShadow: "0 5px 15px rgba(0,0,0,0.08)",

    transition: "0.3s",
  },
};

export default ProductCard;
