import React from "react";

import {
  User,
  ShoppingBag,
  Heart,
  MapPin,
  CreditCard,
  Settings,
  LogOut,
  Package,
  Edit,
} from "lucide-react";

import { useNavigate } from "react-router-dom";

const Profile = () => {
  const navigate = useNavigate();

 const token = localStorage.getItem("token");

 const user = token ? JSON.parse(localStorage.getItem("user")) : null;
  const wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

  const orders = JSON.parse(localStorage.getItem("orders")) || [];


  if (!user) {
    return (
      <div style={styles.notLoginContainer}>
        <div style={styles.notLoginCard}>
          <h1>Please Login First</h1>

          <button style={styles.loginBtn} onClick={() => navigate("/login")}>
            Go To Login
          </button>
        </div>
      </div>
    );
  }

const handleLogout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("user");

  navigate("/login", { replace: true });

  setTimeout(() => {
    window.location.reload();
  }, 100);
};
  return (
    <div style={styles.container}>
      {/* LEFT PANEL */}
      <div style={styles.sidebar}>
        <div style={styles.profileSection}>
          <div style={styles.avatar}>
            <User size={55} color="white" />
          </div>

          <h2 style={styles.username}>{user.username}</h2>

          <p style={styles.email}>{user.email}</p>

          <button style={styles.editProfileBtn}>
            <Edit size={16} />
            Edit Profile
          </button>
        </div>

        {/* MENU */}
        <div style={styles.menuItem} onClick={() => navigate("/orders")}>
          <Package size={24} />
          <span>Orders</span>
        </div>

        <div style={styles.menuItem} onClick={() => navigate("/wishlist")}>
          <Heart size={24} />
          <span>Wishlist</span>
        </div>

        <div style={styles.menuItem} onClick={() => navigate("/bag")}>
          <ShoppingBag size={24} />
          <span>My Bag</span>
        </div>

        <div style={styles.menuItem} onClick={() => navigate("/address")}>
          <MapPin size={24} />
          <span>Addresses</span>
        </div>

        <div style={styles.menuItem} onClick={() => navigate("/payments")}>
          <CreditCard size={24} />
          <span>Payments</span>
        </div>

        <div style={styles.menuItem} onClick={() => navigate("/settings")}>
          <Settings size={24} />
          <span>Settings</span>
        </div>
        <button style={styles.logoutBtn} onClick={handleLogout}>
          Logout
        </button>
      </div>

      {/* RIGHT CONTENT */}
      <div style={styles.content}>
        {/* TOP BANNER */}
        <div style={styles.banner}>
          <div>
            <h1 style={styles.bannerTitle}>Welcome Back </h1>

            <p style={styles.bannerText}>
              Manage your orders, wishlist and account settings.
            </p>
          </div>

          <div style={styles.bannerCircle}></div>
        </div>

        {/* STATS */}
        <div style={styles.statsGrid}>
          <div style={styles.statCard}>
            <h1>{orders.length}</h1>
            <p>Total Orders</p>
          </div>

          <div style={styles.statCard}>
            <h1>{wishlist.length}</h1>
            <p>Wishlist</p>
          </div>

          <div style={styles.statCard}>
            <h1>{orders.filter((item) => item.status === "Pending").length}</h1>
            <p>Pending</p>
          </div>

          <div style={styles.statCard}>
            <h1>
              {orders.filter((item) => item.status === "Delivered").length}
            </h1>
            <p>Delivered</p>
          </div>
        </div>

        {/* RECENT ORDERS */}
       {orders.length === 0 ? (
  <div style={styles.emptyOrders}>
    <Package size={50} color="#bbb" />
    <h3>No Orders Yet</h3>
    <p>Your recent orders will appear here.</p>
  </div>
) : (
  orders
    .slice()
    .reverse()
    .slice(0, 5)
    .map((order) => (
      <div key={order.id} style={styles.orderCard}>
        <img
          src={
            order.image ||
            "https://via.placeholder.com/100"
          }
          alt={order.name}
          style={styles.orderImage}
        />

        <div style={styles.orderInfo}>
          <h3>{order.name}</h3>

          <p style={styles.orderDate}>
            Ordered on{" "}
            {new Date(order.date).toLocaleDateString()}
          </p>
        </div>

        <div style={styles.orderRight}>
          <p
            style={
              order.status === "Delivered"
                ? styles.delivered
                : styles.pending
            }
          >
            {order.status}
          </p>

          <h3>₹{order.price}</h3>
        </div>
      </div>
    ))
)}
      </div>
    </div>
  );
};

const styles = {
  container: {
    minHeight: "100vh",

    background:
      "linear-gradient(135deg, #f8cdda 0%, #fbd3e9 35%, #d9e4f5 100%)",

    display: "flex",

    gap: "25px",

    padding: "30px",

    fontFamily: "Arial",

    flexWrap: "wrap",
  },

  /* LOGIN */
  notLoginContainer: {
    minHeight: "100vh",

    display: "flex",

    justifyContent: "center",

    alignItems: "center",

    background:
      "linear-gradient(135deg, #ffdde1 0%, #ee9ca7 45%, #c9d6ff 100%)",

    position: "relative",

    overflow: "hidden",
  },

  notLoginCard: {
    width: "420px",

    padding: "60px 40px",

    borderRadius: "35px",

    background: "rgba(255,255,255,0.18)",

    backdropFilter: "blur(25px)",

    border: "1px solid rgba(255,255,255,0.25)",

    boxShadow: "0 20px 45px rgba(0,0,0,0.12)",

    textAlign: "center",

    position: "relative",

    overflow: "hidden",
  },

  notLoginTitle: {
    fontSize: "52px",

    fontWeight: "bold",

    marginBottom: "18px",

    background: "linear-gradient(to right, #ffffff, #ffe5ec)",

    WebkitBackgroundClip: "text",

    WebkitTextFillColor: "transparent",

    lineHeight: "1.1",
  },

  notLoginText: {
    color: "rgba(255,255,255,0.85)",

    fontSize: "18px",

    lineHeight: "1.7",

    marginBottom: "35px",
  },

  loginBtn: {
    padding: "16px 38px",

    border: "none",

    borderRadius: "18px",

    background: "linear-gradient(to right, #ff758c, #ff7eb3)",

    color: "white",

    fontWeight: "bold",

    fontSize: "17px",

    cursor: "pointer",

    transition: "0.4s ease",

    boxShadow: "0 10px 25px rgba(255,118,140,0.35)",
  },

  

  /* SIDEBAR */

  sidebar: {
    width: "300px",

    background:
      "linear-gradient(145deg, rgba(255,255,255,0.85), rgba(255,245,247,0.7))",

    backdropFilter: "blur(20px)",

    borderRadius: "35px",

    padding: "28px",

    boxShadow: "0 15px 35px rgba(0,0,0,0.08)",
  },

  profileSection: {
    textAlign: "center",

    marginBottom: "35px",
  },

  avatar: {
    width: "125px",

    height: "125px",

    borderRadius: "50%",

    background: "linear-gradient(to right, #ec9da3, #f8b6bc)",

    display: "flex",

    justifyContent: "center",

    alignItems: "center",

    margin: "0 auto 22px",

    boxShadow: "0 12px 28px rgba(236,157,163,0.35)",
  },

  username: {
    fontSize: "30px",

    marginBottom: "8px",

    color: "#333",

    fontWeight: "bold",
  },

  email: {
    color: "#666",

    marginBottom: "22px",

    fontSize: "15px",
  },

  editProfileBtn: {
    padding: "12px 22px",

    border: "none",

    borderRadius: "14px",

    background: "linear-gradient(to right, #ec9da3, #f7b8bd)",

    color: "white",

    fontWeight: "bold",

    display: "flex",

    alignItems: "center",

    gap: "8px",

    margin: "0 auto",

    cursor: "pointer",

    transition: "0.3s",

    boxShadow: "0 6px 18px rgba(236,157,163,0.25)",
  },

  menu: {
    display: "flex",

    flexDirection: "column",

    gap: "15px",
  },

  menuItem: {
    display: "flex",

    alignItems: "center",

    gap: "15px",

    padding: "17px",
    marginBottom:"10px",

    borderRadius: "18px",

    background:
      "linear-gradient(145deg, rgba(255,255,255,0.9), rgba(255,240,245,0.75))",

    cursor: "pointer",

    fontWeight: "bold",

    transition: "0.3s",

    boxShadow: "0 5px 15px rgba(0,0,0,0.05)",

    color: "#333",
  },

  logoutBtn: {
    marginTop: "28px",

    width: "100%",

    padding: "16px",

    border: "none",

    borderRadius: "18px",

    background: "linear-gradient(to right, #ffd1d1, #ffe5e7)",

    color: "#ec9da3",

    fontWeight: "bold",

    display: "flex",

    justifyContent: "center",

    alignItems: "center",

    gap: "10px",

    cursor: "pointer",

    fontSize: "16px",

    transition: "0.3s",
  },

  /* CONTENT */

  content: {
    flex: 1,

    minWidth: "320px",
  },

  /* BANNER */

  banner: {
    height: "240px",

    borderRadius: "35px",

    padding: "40px",

    background: "linear-gradient(to right, #ec9da3, #f8b6bc, #f7d6d9)",

    color: "white",

    display: "flex",

    justifyContent: "space-between",

    alignItems: "center",

    overflow: "hidden",

    position: "relative",

    boxShadow: "0 15px 35px rgba(236,157,163,0.3)",
  },

  bannerTitle: {
    fontSize: "54px",

    marginBottom: "12px",

    fontWeight: "bold",
  },

  bannerText: {
    fontSize: "18px",

    maxWidth: "500px",

    lineHeight: "1.7",
  },

  bannerCircle: {
    width: "260px",

    height: "260px",

    borderRadius: "50%",

    background: "rgba(255,255,255,0.18)",

    position: "absolute",

    right: "-60px",

    top: "-40px",
  },

  /* STATS */

  statsGrid: {
    display: "grid",

    gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",

    gap: "22px",

    marginTop: "32px",
  },

  statCard: {
    background:
      "linear-gradient(145deg, rgba(255,255,255,0.88), rgba(255,240,245,0.7))",

    backdropFilter: "blur(18px)",

    borderRadius: "28px",

    padding: "35px",

    textAlign: "center",

    boxShadow: "0 10px 25px rgba(0,0,0,0.06)",

    transition: "0.3s",
  },

  /* ORDERS */

  ordersSection: {
    marginTop: "32px",

    background:
      "linear-gradient(145deg, rgba(255,255,255,0.88), rgba(255,240,245,0.7))",

    backdropFilter: "blur(18px)",

    borderRadius: "35px",

    padding: "35px",

    boxShadow: "0 10px 25px rgba(0,0,0,0.06)",
  },

  sectionHeader: {
    display: "flex",

    justifyContent: "space-between",

    alignItems: "center",

    marginBottom: "28px",
  },

  viewBtn: {
    border: "none",

    background: "linear-gradient(to right, #ec9da3, #f7b8bd)",

    color: "white",

    padding: "11px 20px",

    borderRadius: "12px",

    cursor: "pointer",

    fontWeight: "bold",

    boxShadow: "0 5px 15px rgba(236,157,163,0.2)",
  },

  orderCard: {
    display: "flex",

    alignItems: "center",

    justifyContent: "space-between",

    gap: "20px",

    background: "linear-gradient(to right, #fff5f7, #ffffff)",

    borderRadius: "24px",

    padding: "20px",

    marginBottom: "20px",

    flexWrap: "wrap",

    boxShadow: "0 5px 18px rgba(0,0,0,0.04)",
  },

  orderImage: {
    width: "95px",

    height: "95px",

    objectFit: "cover",

    borderRadius: "20px",
  },

  orderInfo: {
    flex: 1,
  },

  orderDate: {
    color: "#777",

    marginTop: "8px",

    fontSize: "14px",
  },

  orderRight: {
    textAlign: "right",
  },

  delivered: {
    color: "green",

    fontWeight: "bold",

    marginBottom: "8px",
  },

  pending: {
    color: "orange",

    fontWeight: "bold",

    marginBottom: "8px",
  },
};
export default Profile;
