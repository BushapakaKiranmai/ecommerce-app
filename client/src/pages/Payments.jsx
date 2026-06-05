import React, { useEffect, useState } from "react";

import { CreditCard, Wallet, Truck, CheckCircle, MapPin } from "lucide-react";

const Payment = () => {
  const [addresses, setAddresses] = useState([]);

  const [selectedAddress, setSelectedAddress] = useState(null);

  const [paymentMethod, setPaymentMethod] = useState("COD");

  const [cartItems, setCartItems] = useState([]);

  // LOAD DATA
  useEffect(() => {
    // LOAD ADDRESSES
    const savedAddresses = JSON.parse(localStorage.getItem("addresses")) || [];

    setAddresses(savedAddresses);

    // AUTO SELECT DEFAULT ADDRESS
    const defaultAddress = savedAddresses.find((item) => item.default === true);

    if (defaultAddress) {
      setSelectedAddress(defaultAddress);
    }

    // LOAD CART
    const savedCart = JSON.parse(localStorage.getItem("cart")) || [];

    setCartItems(savedCart);
  }, []);

  // TOTAL PRICE
  const totalPrice = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0,
  );

  // LOAD RAZORPAY SCRIPT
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

  // PLACE ORDER
  const handlePlaceOrder = async () => {
    // CHECK ADDRESS
    if (!selectedAddress) {
      alert("Please select address");

      return;
    }

    // CHECK CART
    if (cartItems.length === 0) {
      alert("Cart is empty");

      return;
    }

    // ======================================
    // CASH ON DELIVERY
    // ======================================
    if (paymentMethod === "COD") {
      const orderData = {
        items: cartItems,

        address: selectedAddress,

        paymentMethod: "COD",

        total: totalPrice,

        status: "Pending",

        orderDate: new Date(),
      };

      const existingOrders = JSON.parse(localStorage.getItem("orders")) || [];

      localStorage.setItem(
        "orders",
        JSON.stringify([...existingOrders, orderData]),
      );

      // CLEAR CART
      localStorage.removeItem("cart");

      alert("Order placed successfully with Cash On Delivery");

      window.location.href = "/orders";

      return;
    }

    // ======================================
    // ONLINE PAYMENT
    // ======================================
    if (paymentMethod === "ONLINE") {
      try {
        const res = await loadRazorpay();

        if (!res) {
          alert("Razorpay SDK failed to load");

          return;
        }

        // CREATE ORDER FROM BACKEND
        const response = await fetch(
          "http://localhost:5000/api/payment/create-order",
          {
            method: "POST",

            headers: {
              "Content-Type": "application/json",
            },

            body: JSON.stringify({
              amount: totalPrice,
            }),
          },
        );

        const order = await response.json();

        // RAZORPAY OPTIONS
        const options = {
          key: import.meta.env.VITE_RAZORPAY_KEY_ID,

          amount: order.amount,

          currency: order.currency,

          name: "ShopEase",

          description: "Order Payment",

          order_id: order.id,

          handler: function (response) {
            const orderData = {
              items: cartItems,

              address: selectedAddress,

              paymentMethod: "ONLINE",

              paymentId: response.razorpay_payment_id,

              total: totalPrice,

              status: "Pending",

              orderDate: new Date(),
            };

            const existingOrders =
              JSON.parse(localStorage.getItem("orders")) || [];

            localStorage.setItem(
              "orders",
              JSON.stringify([...existingOrders, orderData]),
            );

            // CLEAR CART
            localStorage.removeItem("cart");

            alert("Payment Successful");

            window.location.href = "/orders";
          },

          prefill: {
            name: selectedAddress.name,

            contact: selectedAddress.phone,
          },

          notes: {
            address: selectedAddress.address,
          },

          theme: {
            color: "#ec9da3",
          },
        };

        const paymentObject = new window.Razorpay(options);

        paymentObject.open();
      } catch (error) {
        console.log(error);

        alert("Payment Failed");
      }
    }
  };

  return (
    <div style={styles.container}>
      {/* HEADER */}
      <div style={styles.header}>
        <h1 style={styles.heading}>Payment</h1>

        <p style={styles.subheading}>Complete your order securely</p>
      </div>

      <div style={styles.layout}>
        {/* LEFT SIDE */}
        <div>
          {/* ADDRESS SECTION */}
          <div style={styles.card}>
            <h2 style={styles.sectionTitle}>
              <MapPin size={22} />
              Select Delivery Address
            </h2>

            {addresses.length === 0 ? (
              <div style={styles.emptyBox}>
                <p>No address added</p>

                <button
                  style={styles.addAddressBtn}
                  onClick={() => (window.location.href = "/address")}
                >
                  Add Address
                </button>
              </div>
            ) : (
              addresses.map((item) => (
                <div
                  key={item.id}
                  style={{
                    ...styles.addressCard,

                    border:
                      selectedAddress?.id === item.id
                        ? "2px solid #ff3f6c"
                        : "1px solid #ddd",
                  }}
                  onClick={() => setSelectedAddress(item)}
                >
                  <input
                    type="radio"
                    checked={selectedAddress?.id === item.id}
                    readOnly
                  />

                  <div style={{ flex: 1 }}>
                    <div style={styles.addressTop}>
                      <h3>{item.name}</h3>

                      {item.default && (
                        <span style={styles.defaultBadge}>Default</span>
                      )}
                    </div>

                    <p style={styles.phone}>{item.phone}</p>

                    <p style={styles.addressText}>{item.address}</p>

                    <p style={styles.cityText}>
                      {item.city}, {item.state} - {item.pincode}
                    </p>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* PAYMENT SECTION */}
          <div style={styles.card}>
            <h2 style={styles.sectionTitle}>
              <Wallet size={22} />
              Select Payment Method
            </h2>

            {/* COD */}
            <div
              style={{
                ...styles.paymentCard,

                border:
                  paymentMethod === "COD"
                    ? "2px solid #ff3f6c"
                    : "1px solid #ddd",
              }}
              onClick={() => setPaymentMethod("COD")}
            >
              <input type="radio" checked={paymentMethod === "COD"} readOnly />

              <Truck size={24} />

              <div>
                <h3>Cash On Delivery</h3>

                <p>Pay after delivery</p>
              </div>
            </div>

            {/* ONLINE */}
            <div
              style={{
                ...styles.paymentCard,

                border:
                  paymentMethod === "ONLINE"
                    ? "2px solid #ff3f6c"
                    : "1px solid #ddd",
              }}
              onClick={() => setPaymentMethod("ONLINE")}
            >
              <input
                type="radio"
                checked={paymentMethod === "ONLINE"}
                readOnly
              />

              <CreditCard size={24} />

              <div>
                <h3>Online Payment</h3>

                <p>Pay securely using Razorpay</p>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div>
          <div style={styles.summaryCard}>
            <h2 style={styles.summaryTitle}>Order Summary</h2>

            {cartItems.length === 0 ? (
              <p>Cart is empty</p>
            ) : (
              <>
                {cartItems.map((item, index) => (
                  <div key={index} style={styles.productRow}>
                    <img
                      src={item.image}
                      alt={item.name}
                      style={styles.productImage}
                    />

                    <div
                      style={{
                        flex: 1,
                      }}
                    >
                      <h4>{item.name}</h4>

                      <p>Qty: {item.quantity}</p>
                    </div>

                    <h4>₹{item.price * item.quantity}</h4>
                  </div>
                ))}

                <hr style={styles.hr} />

                <div style={styles.priceRow}>
                  <span>Subtotal</span>

                  <span>₹{totalPrice}</span>
                </div>

                <div style={styles.priceRow}>
                  <span>Delivery</span>

                  <span>FREE</span>
                </div>

                <div style={styles.totalRow}>
                  <span>Total</span>

                  <span>₹{totalPrice}</span>
                </div>

                <button style={styles.placeOrderBtn} onClick={handlePlaceOrder}>
                  <CheckCircle size={20} />

                  {paymentMethod === "ONLINE"
                    ? "Proceed To Payment"
                    : "Place Order"}
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    minHeight: "100vh",

    background: "linear-gradient(to right,#fff1f4,#fff7f8,#fdf2f8)",

    padding: window.innerWidth <= 768 ? "18px 12px" : "40px 60px",

    fontFamily: "Arial",
  },

  header: {
    marginBottom: "30px",
  },

  heading: {
    fontSize: window.innerWidth <= 768 ? "32px" : "48px",

    fontWeight: "bold",

    color: "#111",

    marginBottom: "10px",
  },

  subheading: {
    color: "#666",

    fontSize: window.innerWidth <= 768 ? "14px" : "17px",
  },

  layout: {
    display: "grid",

    gridTemplateColumns: window.innerWidth <= 768 ? "1fr" : "1.5fr 0.8fr",

    gap: "30px",

    alignItems: "start",
  },

  card: {
    background: "rgba(255,255,255,0.75)",

    backdropFilter: "blur(18px)",

    borderRadius: "28px",

    padding: window.innerWidth <= 768 ? "18px" : "28px",

    marginBottom: "25px",

    border: "1px solid rgba(255,255,255,0.3)",

    boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
  },

  sectionTitle: {
    display: "flex",

    alignItems: "center",

    gap: "12px",

    fontSize: window.innerWidth <= 768 ? "18px" : "24px",

    color: "#111",

    marginBottom: "22px",
  },

  addressCard: {
    display: "flex",

    gap: "18px",

    padding: "18px",

    borderRadius: "22px",

    background: "white",

    marginBottom: "18px",

    cursor: "pointer",

    transition: "0.3s",

    alignItems: "flex-start",

    boxShadow: "0 4px 18px rgba(0,0,0,0.06)",
  },

  addressTop: {
    display: "flex",

    alignItems: "center",

    gap: "10px",

    marginBottom: "6px",
  },

  defaultBadge: {
    background: "linear-gradient(135deg,#ff3f6c,#ff6f91)",

    color: "white",

    padding: "4px 12px",

    borderRadius: "30px",

    fontSize: "12px",

    fontWeight: "bold",
  },

  phone: {
    color: "#444",

    marginBottom: "5px",
  },

  addressText: {
    color: "#666",

    lineHeight: "1.6",
  },

  cityText: {
    color: "#111",

    fontWeight: "500",

    marginTop: "5px",
  },

  paymentCard: {
    display: "flex",

    alignItems: "center",

    gap: "18px",

    padding: "18px",

    borderRadius: "22px",

    background: "white",

    marginTop: "18px",

    cursor: "pointer",

    transition: "0.3s",

    boxShadow: "0 4px 18px rgba(0,0,0,0.06)",
  },

  summaryCard: {
    background: "white",

    borderRadius: "28px",

    padding: window.innerWidth <= 768 ? "20px" : "28px",

    position: window.innerWidth <= 768 ? "static" : "sticky",

    top: "20px",

    boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
  },

  summaryTitle: {
    fontSize: window.innerWidth <= 768 ? "22px" : "28px",

    marginBottom: "25px",

    color: "#111",
  },

  productRow: {
    display: "flex",

    gap: "15px",

    alignItems: "center",

    marginBottom: "20px",
  },

  productImage: {
    width: window.innerWidth <= 768 ? "70px" : "90px",

    height: window.innerWidth <= 768 ? "70px" : "90px",

    borderRadius: "16px",

    objectFit: "cover",

    background: "#f3f3f3",
  },

  hr: {
    border: "none",

    borderTop: "1px solid #eee",

    margin: "20px 0",
  },

  priceRow: {
    display: "flex",

    justifyContent: "space-between",

    marginBottom: "14px",

    color: "#555",

    fontSize: "16px",
  },

  totalRow: {
    display: "flex",

    justifyContent: "space-between",

    marginTop: "20px",

    fontWeight: "bold",

    fontSize: window.innerWidth <= 768 ? "20px" : "24px",

    color: "#111",
  },

  placeOrderBtn: {
    width: "100%",

    border: "none",

    padding: window.innerWidth <= 768 ? "15px" : "18px",

    marginTop: "28px",

    borderRadius: "20px",

    background: "linear-gradient(135deg,#ff3f6c,#ff6f91)",

    color: "white",

    fontWeight: "bold",

    fontSize: window.innerWidth <= 768 ? "15px" : "18px",

    cursor: "pointer",

    display: "flex",

    justifyContent: "center",

    alignItems: "center",

    gap: "12px",

    boxShadow: "0 14px 28px rgba(255,63,108,0.35)",

    transition: "0.3s",
  },

  emptyBox: {
    background: "white",

    borderRadius: "24px",

    padding: window.innerWidth <= 768 ? "35px 20px" : "60px",

    textAlign: "center",

    boxShadow: "0 4px 18px rgba(0,0,0,0.06)",
  },

  addAddressBtn: {
    marginTop: "18px",

    border: "none",

    padding: "14px 24px",

    borderRadius: "14px",

    background: "linear-gradient(135deg,#ff3f6c,#ff6f91)",

    color: "white",

    fontWeight: "bold",

    cursor: "pointer",
  },
};
export default Payment;
