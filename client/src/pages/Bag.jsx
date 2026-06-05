import React, { useEffect, useState } from "react";
import { Trash2, ShoppingBag } from "lucide-react";

const Bag = () => {
  const [hovered, setHovered] = useState(null);
  const [bagItems, setBagItems] = useState([]);

  // LOAD CART ITEMS
  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem("cart")) || [];

    setBagItems(storedCart);
  }, []);

  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // REMOVE ITEM
  const removeItem = (indexToRemove) => {
    const updatedCart = bagItems.filter((_, index) => index !== indexToRemove);

    setBagItems(updatedCart);

    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  // INCREASE QUANTITY
  const increaseQuantity = (indexToUpdate) => {
    const updatedCart = bagItems.map((item, index) =>
      index === indexToUpdate
        ? {
            ...item,
            quantity: item.quantity + 1,
          }
        : item,
    );

    setBagItems(updatedCart);

    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  // DECREASE QUANTITY
  const decreaseQuantity = (indexToUpdate) => {
    const updatedCart = bagItems.map((item, index) =>
      index === indexToUpdate
        ? {
            ...item,
            quantity: item.quantity > 1 ? item.quantity - 1 : 1,
          }
        : item,
    );

    setBagItems(updatedCart);

    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  // TOTAL PRICE
  const total = bagItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0,
  );
  const loadRazorpay = () => {
    return new Promise((resolve) => {
      const script = document.createElement("script");

      script.src = "https://checkout.razorpay.com/v1/checkout.js";

      script.onload = () => {
        resolve(true);
      };

      script.onerror = () => {
        resolve(false);
      };

      document.body.appendChild(script);
    });
  };

  const handlePayment = async () => {
    try {
      const res = await loadRazorpay();

      if (!res) {
        alert("Razorpay SDK failed to load");
        return;
      }

      const response = await fetch(
        "http://localhost:5000/api/payment/create-order",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            amount: total,
          }),
        },
      );

      const order = await response.json();

      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY_ID,
        key_secret: import.meta.env.VITE_RAZORPAY_KEY_SECRET,

        amount: order.amount,
        currency: order.currency,
        name: "ShopEase",
        description: "Order Payment",
        order_id: order.id,

        handler: function (response) {
          alert("Payment Successful");

          console.log(response);

          localStorage.setItem("cart", JSON.stringify([]));

          window.location.reload();
        },

        theme: {
          color: "#ec9da3",
        },
      };

      const paymentObject = new window.Razorpay(options);

      paymentObject.open();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div style={styles.container}>
      {/* HEADER */}
      <div style={styles.header}>
        <h1 style={styles.title}>Shopping Bag 🛍️</h1>

        <p style={styles.subtitle}>Review your selected products.</p>
      </div>

      {bagItems.length === 0 ? (
        <div style={styles.emptyContainer}>
          <h2>Your Bag is Empty 😢</h2>

          <p>Add some trendy products now.</p>
        </div>
      ) : (
        <div style={styles.content}>
          {/* BAG ITEMS */}
          <div style={styles.itemsSection}>
            {bagItems.map((item, index) => (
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
                  <img src={item.image} alt={item.name} style={styles.image} />
                </div>

                {/* INFO */}
                <div style={styles.info}>
                  <h2 style={styles.productName}>{item.name}</h2>

                  <p style={styles.price}>₹{item.price}</p>

                  {/* QUANTITY */}
                  <div style={styles.quantityContainer}>
                    <button
                      style={styles.qtyBtn}
                      onClick={() => decreaseQuantity(index)}
                    >
                      -
                    </button>

                    <span style={styles.qtyText}>{item.quantity}</span>

                    <button
                      style={styles.qtyBtn}
                      onClick={() => increaseQuantity(index)}
                    >
                      +
                    </button>
                  </div>

                  {/* REMOVE BUTTON */}
                  <button
                    style={styles.removeBtn}
                    onClick={() => removeItem(index)}
                  >
                    <Trash2 size={18} />
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* SUMMARY */}
          <div style={styles.summary}>
            <h2 style={styles.summaryTitle}>Price Details</h2>

            <div style={styles.row}>
              <span>Total Items</span>

              <span>{bagItems.length}</span>
            </div>

            <div style={styles.row}>
              <span>Total Price</span>

              <span>₹{total}</span>
            </div>

            <div style={styles.row}>
              <span>Delivery</span>

              <span style={styles.green}>FREE</span>
            </div>

            <hr style={styles.hr} />

            <div style={styles.totalRow}>
              <span>Total Amount</span>

              <span>₹{total}</span>
            </div>

            <button style={styles.checkoutBtn} onClick={handlePayment}>
              <ShoppingBag size={20} />
              Proceed to Checkout
            </button>
          </div>
        </div>
      )}
     
    </div>
  );
};

const styles = {
  container: {
    minHeight: "100vh",
    background: "linear-gradient(to right, #F7D6D9, #F5ECE7)",
    padding: window.innerWidth <= 768 ? "20px 12px 120px" : "50px 40px",
  },

  header: {
    textAlign: "center",
    marginBottom: "50px",
  },

  title: {
    fontSize: "50px",
    color: "#ec9da3",
    marginBottom: "12px",
  },

  subtitle: {
    fontSize: "18px",
    color: "#666",
  },

  emptyContainer: {
    textAlign: "center",
    marginTop: "100px",
    color: "#555",
  },

  content: {
    display: "grid",
    gridTemplateColumns: window.innerWidth <= 768 ? "1fr" : "2fr 1fr",
    gap: "25px",
  },

  itemsSection: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill,minmax(320px,320px))",
    justifyContent: "center",
    gap: "25px",
  },

  card: {
    background: "white",
    borderRadius: "22px",
    overflow: "hidden",
    transition: "0.4s ease",
    boxShadow: "0 5px 20px rgba(0,0,0,0.08)",
    width: "320px",
  },

  cardHover: {
    transform: "translateY(-5px)",
    boxShadow: "0 15px 30px rgba(236,157,163,0.25)",
  },

  imageWrapper: {
    width: "100%",
    height: "260px",
    overflow: "hidden",
  },

  image: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    display: "block",
  },

  info: {
    padding: "20px",
    textAlign: "center",
  },

  productName: {
    fontSize: window.innerWidth <= 768 ? "20px" : "22px",
    marginBottom: "12px",
    color: "#333",
  },

  price: {
    fontSize: "20px",
    color: "#ec9da3",
    fontWeight: "bold",
    marginBottom: "15px",
  },

  quantityContainer: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    gap: "15px",
    marginBottom: "20px",
  },

  qtyBtn: {
    width: "35px",
    height: "35px",
    border: "none",
    borderRadius: "8px",
    background: "#ec9da3",
    color: "white",
    fontSize: "20px",
    cursor: "pointer",
    fontWeight: "bold",
  },

  qtyText: {
    fontSize: "20px",
    fontWeight: "bold",
    color: "#333",
  },

  removeBtn: {
    width: "100%",
    padding: "12px",
    border: "none",
    borderRadius: "10px",
    background: "#ffe5e7",
    color: "#ec9da3",
    fontWeight: "bold",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "10px",
    cursor: "pointer",
  },

 summary: {
  background: "white",
  padding: "30px",
  borderRadius: "22px",
  boxShadow: "0 5px 20px rgba(0,0,0,0.08)",

  width: window.innerWidth <= 768
    ? "100%"
    : "380px",

  minWidth: window.innerWidth <= 768
    ? "100%"
    : "380px",

  height: "fit-content",

  position: window.innerWidth <= 768
    ? "static"
    : "sticky",

  top: "100px",

  justifySelf: "start",
},

  summaryTitle: {
    fontSize: "28px",
    marginBottom: "25px",
    color: "#333",
  },

  row: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "18px",
    fontSize: "18px",
    color: "#555",
  },

  green: {
    color: "green",
    fontWeight: "bold",
  },

  hr: {
    margin: "25px 0",
    border: "1px solid #eee",
  },

  totalRow: {
    display: "flex",
    justifyContent: "space-between",
    fontSize: "24px",
    fontWeight: "bold",
    marginBottom: "30px",
  },

  checkoutBtn: {
    width: "100%",
    padding: "16px",
    border: "none",
    borderRadius: "14px",
    background: "#ec9da3",
    color: "white",
    fontSize: "18px",
    fontWeight: "bold",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "12px",
    cursor: "pointer",
  },
};

export default Bag;
