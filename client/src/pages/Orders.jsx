import React, { useEffect, useState } from "react";

import { Truck, RotateCcw, XCircle, CheckCircle } from "lucide-react";

const Orders = () => {
  const [orders, setOrders] = useState([]);

  // LOAD ORDERS
  useEffect(() => {
    const savedOrders = JSON.parse(localStorage.getItem("orders")) || [];

    setOrders(savedOrders.reverse());
  }, []);

  // CANCEL ORDER
  const cancelOrder = (index) => {
    const updatedOrders = [...orders];

    updatedOrders[index].status = "Cancelled";

    setOrders(updatedOrders);

    localStorage.setItem(
      "orders",
      JSON.stringify([...updatedOrders].reverse()),
    );
  };

  // BUY AGAIN
  const buyAgain = (items) => {
    localStorage.setItem("cart", JSON.stringify(items));

    window.location.href = "/cart";
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>My Orders</h1>

      {orders.length === 0 ? (
        <div style={styles.emptyBox}>
          <h2>No Orders Found</h2>
        </div>
      ) : (
        orders.map((order, orderIndex) => (
          <div key={orderIndex} style={styles.orderCard}>
            {/* TOP */}
            <div style={styles.orderTop}>
              <div>
                <h2 style={styles.orderId}>
                  Order ID : # ORD{10000 + orderIndex}
                </h2>

                <p style={styles.orderDate}>
                  Ordered on: {new Date(order.orderDate).toDateString()}
                </p>
              </div>

              <div
                style={{
                  ...styles.statusBadge,

                  background:
                    order.status === "Delivered"
                      ? "#d4f8d4"
                      : order.status === "Cancelled"
                        ? "#ffd6d6"
                        : "#fff3cd",

                  color:
                    order.status === "Delivered"
                      ? "green"
                      : order.status === "Cancelled"
                        ? "red"
                        : "#b8860b",
                }}
              >
                {order.status || "Pending"}
              </div>
            </div>

            <hr style={styles.hr} />

            {/* PRODUCTS */}
            {order.items.map((item, itemIndex) => (
              <div key={itemIndex} style={styles.productCard}>
                <img src={item.image} alt={item.name} style={styles.image} />

                <div style={{ flex: 1 }}>
                  <h2>{item.name}</h2>

                  <p>Category: {item.category}</p>

                  <p>Size: {item.size}</p>

                  <p>Quantity: {item.quantity}</p>

                  <h2 style={styles.price}>₹{item.price * item.quantity}</h2>

                  <p>
                    Payment:{" "}
                    {order.paymentMethod === "COD"
                      ? "Cash On Delivery"
                      : "Online Payment"}
                  </p>

                  {/* ADDRESS */}
                  <div style={styles.addressBox}>
                    <h4>Delivery Address</h4>

                    <p>{order.address.name}</p>

                    <p>{order.address.phone}</p>

                    <p>{order.address.address}</p>

                    <p>
                      {order.address.city}, {order.address.state} -{" "}
                      {order.address.pincode}
                    </p>
                  </div>
                </div>
              </div>
            ))}

            {/* TRACKING */}
            {order.status !== "Cancelled" && (
              <div style={styles.tracking}>
                <div style={styles.step}>
                  <div
                    style={{
                      ...styles.circle,

                      background: "green",
                    }}
                  />

                  <p>Ordered</p>
                </div>

                <div style={styles.line} />

                <div style={styles.step}>
                  <div
                    style={{
                      ...styles.circle,

                      background:
                        order.status === "Shipped" ||
                        order.status === "Delivered"
                          ? "green"
                          : "#ccc",
                    }}
                  />

                  <p>Shipped</p>
                </div>

                <div style={styles.line} />

                <div style={styles.step}>
                  <div
                    style={{
                      ...styles.circle,

                      background:
                        order.status === "Delivered" ? "green" : "#ccc",
                    }}
                  />

                  <p>Delivered</p>
                </div>
              </div>
            )}

            {/* BUTTONS */}
            <div style={styles.buttonGroup}>
              <button style={styles.trackBtn}>
                <Truck size={20} />
                Track Order
              </button>

              <button
                style={styles.buyAgainBtn}
                onClick={() => buyAgain(order.items)}
              >
                <RotateCcw size={20} />
                Buy Again
              </button>

              {order.status !== "Cancelled" && (
                <button
                  style={styles.cancelBtn}
                  onClick={() => cancelOrder(orderIndex)}
                >
                  <XCircle size={20} />
                  Cancel Order
                </button>
              )}
            </div>
          </div>
        ))
      )}
    </div>
  );
};

const styles = {
  container: {
    minHeight: "100vh",

    padding: "40px",

    fontFamily: "Arial",

    background:
      "linear-gradient(135deg, #ffe5ec 0%, #ffc2d1 45%, #f8edeb 100%)",
  },

  heading: {
    fontSize: "52px",

    fontWeight: "bold",

    marginBottom: "35px",

    color: "#222",

    letterSpacing: "-1px",
  },

  emptyBox: {
    background: "rgba(255,255,255,0.7)",

    backdropFilter: "blur(18px)",

    padding: "60px",

    borderRadius: "30px",

    textAlign: "center",

    boxShadow: "0 10px 40px rgba(0,0,0,0.08)",
  },

  orderCard: {
    background: "rgba(255,255,255,0.7)",

    backdropFilter: "blur(18px)",

    borderRadius: "35px",

    padding: "35px",

    marginBottom: "35px",

    border: "1px solid rgba(255,255,255,0.4)",

    boxShadow: "0 12px 40px rgba(0,0,0,0.08)",

    transition: "0.4s ease",
  },

  orderTop: {
    display: "flex",

    justifyContent: "space-between",

    alignItems: "center",

    flexWrap: "wrap",

    gap: "15px",
  },

  orderId: {
    fontSize: "28px",

    marginBottom: "10px",

    color: "#111",
  },

  orderDate: {
    color: "#666",

    fontSize: "16px",
  },

  statusBadge: {
    padding: "12px 24px",

    borderRadius: "30px",

    fontWeight: "bold",

    fontSize: "15px",

    boxShadow: "0 5px 15px rgba(0,0,0,0.08)",
  },

  hr: {
    margin: "28px 0",

    border: "none",

    borderTop: "1px solid rgba(0,0,0,0.08)",
  },

  productCard: {
    display: "flex",

    gap: "28px",

    padding: "22px",

    borderRadius: "28px",

    background:
      "linear-gradient(to right, rgba(255,255,255,0.92), rgba(255,240,245,0.82))",

    marginBottom: "25px",

    boxShadow: "0 8px 24px rgba(255,105,135,0.08)",

    flexWrap: "wrap",
  },

  image: {
    width: "190px",

    height: "190px",

    objectFit: "cover",

    borderRadius: "24px",

    background: "#f5f5f5",

    boxShadow: "0 8px 20px rgba(0,0,0,0.12)",
  },

  price: {
    marginTop: "18px",

    marginBottom: "18px",

    color: "#ff4d6d",

    fontSize: "34px",

    fontWeight: "bold",
  },

  addressBox: {
    marginTop: "20px",

    background: "rgba(255,255,255,0.7)",

    padding: "18px",

    borderRadius: "20px",

    lineHeight: "1.8",

    boxShadow: "0 5px 15px rgba(0,0,0,0.05)",
  },

  tracking: {
    display: "flex",

    alignItems: "center",

    justifyContent: "center",

    marginTop: "40px",

    marginBottom: "35px",

    flexWrap: "wrap",
  },

  step: {
    display: "flex",

    flexDirection: "column",

    alignItems: "center",

    gap: "12px",
  },

  circle: {
    width: "28px",

    height: "28px",

    borderRadius: "50%",

    boxShadow: "0 4px 10px rgba(0,0,0,0.15)",
  },

  line: {
    width: "140px",

    height: "5px",

    background: "linear-gradient(to right, #ddd, #bbb)",

    margin: "0 18px",

    borderRadius: "10px",
  },

  buttonGroup: {
    display: "flex",

    gap: "18px",

    flexWrap: "wrap",

    marginTop: "25px",
  },

  trackBtn: {
    border: "none",

    background: "linear-gradient(to right, #111, #333)",

    color: "white",

    padding: "16px 28px",

    borderRadius: "18px",

    display: "flex",

    alignItems: "center",

    gap: "10px",

    cursor: "pointer",

    fontWeight: "bold",

    fontSize: "16px",

    boxShadow: "0 8px 18px rgba(0,0,0,0.2)",
  },

  buyAgainBtn: {
    border: "none",

    background: "linear-gradient(to right, #ff4d6d, #ff758f)",

    color: "white",

    padding: "16px 28px",

    borderRadius: "18px",

    display: "flex",

    alignItems: "center",

    gap: "10px",

    cursor: "pointer",

    fontWeight: "bold",

    fontSize: "16px",

    boxShadow: "0 10px 22px rgba(255,77,109,0.35)",
  },

  cancelBtn: {
    border: "none",

    background: "linear-gradient(to right, #ff1744, #ff5252)",

    color: "white",

    padding: "16px 28px",

    borderRadius: "18px",

    display: "flex",

    alignItems: "center",

    gap: "10px",

    cursor: "pointer",

    fontWeight: "bold",

    fontSize: "16px",

    boxShadow: "0 10px 22px rgba(255,23,68,0.3)",
  },
};

export default Orders;
