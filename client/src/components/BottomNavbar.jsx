import React from "react";

import { House, Tag, Sparkles, User } from "lucide-react";

import { useNavigate, useLocation } from "react-router-dom";

const BottomNavbar = () => {
  const navigate = useNavigate();

  const location = useLocation();

  const navItems = [
    {
      name: "Home",
      icon: <House size={20} />,
      path: "/",
    },

    {
      name: "Under ₹999",
      icon: <Tag size={20} />,
      path: "/under999",
    },

    {
      name: "Beauty",
      icon: <Sparkles size={20} />,
      path: "/beauty",
    },

    {
      name: "Profile",
      icon: <User size={20} />,
      path: "/profile",
    },
  ];

  return (
    <div style={styles.bottomNav}>
      {navItems.map((item) => (
        <div
          key={item.name}
          onClick={() => navigate(item.path)}
          style={{
            ...styles.navItem,

            color: location.pathname === item.path ? "#ff4f7b" : "#555",
          }}
        >
          {item.icon}

          <span style={styles.navText}>{item.name}</span>
        </div>
      ))}
    </div>
  );
};

const styles = {
  bottomNav: {
    position: "fixed",

    bottom: 0,

    left: 0,

    width: "100%",

    height: "55px",

    background: "white",

    display: "flex",

    justifyContent: "space-around",

    alignItems: "center",

    boxShadow: "0 -2px 10px rgba(0,0,0,0.08)",

    zIndex: 1000,

    borderTop: "1px solid #eee",
  },

  navItem: {
    display: "flex",

    flexDirection: "column",

    alignItems: "center",

    justifyContent: "center",

    cursor: "pointer",

    gap: "4px",

    fontSize: "12px",

    fontWeight: "500",

    transition: "0.3s",
  },

  navText: {
    fontSize: "10px",
  },
};

export default BottomNavbar;
