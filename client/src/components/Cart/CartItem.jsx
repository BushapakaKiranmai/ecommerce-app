import React from "react";

const CartItem = ({
  item,
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
}) => {
  return (
    <div style={styles.card}>
      <img src={item.image} alt={item.name} style={styles.image} />

      <h2>{item.name}</h2>

      <p style={styles.price}>₹ {item.price}</p>

      {/* QUANTITY */}
      <div style={styles.quantityBox}>
        <button
          style={styles.qtyBtn}
          onClick={() => decreaseQuantity(item._id)}
        >
          -
        </button>

        <span style={styles.quantity}>{item.quantity}</span>

        <button
          style={styles.qtyBtn}
          onClick={() => increaseQuantity(item._id)}
        >
          +
        </button>
      </div>

      {/* TOTAL */}
      <p style={styles.total}>Total: ₹{item.price * item.quantity}</p>

      {/* REMOVE */}
      <button style={styles.removeBtn} onClick={() => removeFromCart(item._id)}>
        Remove
      </button>
    </div>
  );
};

const styles = {
  card: {
    background: "rgba(255,255,255,0.1)",

    backdropFilter: "blur(10px)",

    borderRadius: "20px",

    padding: "20px",

    textAlign: "center",

    color: "white",

    transition: "0.3s",
  },

  image: {
    width: "100%",

    height: "250px",

    objectFit: "cover",

    borderRadius: "15px",
  },

  price: {
    fontSize: "18px",

    marginTop: "10px",
  },

  quantityBox: {
    display: "flex",

    justifyContent: "center",

    alignItems: "center",

    gap: "15px",

    margin: "15px 0",
  },

  qtyBtn: {
    padding: "8px 15px",

    border: "none",

    borderRadius: "8px",

    cursor: "pointer",

    fontWeight: "bold",

    fontSize: "18px",
  },

  quantity: {
    fontSize: "18px",

    fontWeight: "bold",
  },

  total: {
    fontSize: "18px",

    marginTop: "10px",
  },

  removeBtn: {
    marginTop: "15px",

    padding: "10px 15px",

    border: "none",

    borderRadius: "10px",

    background: "crimson",

    color: "white",

    cursor: "pointer",

    fontWeight: "bold",
  },
};

export default CartItem;
