import React, { useEffect, useState } from "react";

import {
  MapPin,
  Plus,
  Trash2,
  CheckCircle,
  LocateFixed,
  Home,
  Briefcase,
} from "lucide-react";

const Address = () => {
  const [addresses, setAddresses] = useState([]);

  const [loadingLocation, setLoadingLocation] = useState(false);

  const [formData, setFormData] = useState({
    type: "Home",
    name: "",
    phone: "",
    pincode: "",
    city: "",
    state: "",
    address: "",
  });
  

  // LOAD ADDRESSES
  useEffect(() => {
    const savedAddresses = JSON.parse(localStorage.getItem("addresses")) || [];

    setAddresses(savedAddresses);
  }, []);

  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);
  // HANDLE INPUT
  const handleChange = (e) => {
    setFormData({
      ...formData,

      [e.target.name]: e.target.value,
    });
  };

  // CURRENT LOCATION
  const getLocation = () => {
    if (!navigator.geolocation) {
      alert("Geolocation not supported");

      return;
    }

    setLoadingLocation(true);

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const latitude = position.coords.latitude;

        const longitude = position.coords.longitude;

        try {
          const response = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`,
          );

          const data = await response.json();

          setFormData((prev) => ({
            ...prev,

            city:
              data.address.city ||
              data.address.town ||
              data.address.village ||
              "",

            state: data.address.state || "",

            pincode: data.address.postcode || "",

            address: data.display_name || "",
          }));

          setLoadingLocation(false);
        } catch (error) {
          setLoadingLocation(false);

          alert("Unable to fetch location");
        }
      },

      () => {
        setLoadingLocation(false);

        alert("Location permission denied");
      },
    );
  };

  // SAVE ADDRESS
  const saveAddress = () => {
    if (!formData.name || !formData.phone || !formData.address) {
      alert("Please fill all fields");

      return;
    }

    const updatedAddresses = [
      ...addresses,

      {
        ...formData,

        id: Date.now(),

        default: addresses.length === 0,
      },
    ];

    setAddresses(updatedAddresses);

    localStorage.setItem("addresses", JSON.stringify(updatedAddresses));

    setFormData({
      type: "Home",
      name: "",
      phone: "",
      pincode: "",
      city: "",
      state: "",
      address: "",
    });
  };

  // DELETE
  const deleteAddress = (id) => {
    const filtered = addresses.filter((item) => item.id !== id);

    setAddresses(filtered);

    localStorage.setItem("addresses", JSON.stringify(filtered));
  };

  // DEFAULT ADDRESS
  const setDefault = (id) => {
    const updated = addresses.map((item) => ({
      ...item,

      default: item.id === id,
    }));

    setAddresses(updated);

    localStorage.setItem("addresses", JSON.stringify(updated));
  };

  return (
    <div style={styles.container}>
      {/* HEADER */}
      <div style={styles.header}>
        <div>
          <h1 style={styles.title}>Delivery Addresses</h1>

          <p style={styles.subtitle}>Manage your saved addresses</p>
        </div>

        <div style={styles.headerBadge}>{addresses.length} Saved</div>
      </div>

      {/* MAIN LAYOUT */}
      <div
        style={{
          ...styles.mainLayout,
          gridTemplateColumns: isMobile ? "1fr" : "1.1fr 0.9fr",
        }}
      >
        {/* LEFT SIDE */}
        <div style={styles.leftSection}>
          <div style={styles.sectionHeader}>
            <h2>Saved Addresses</h2>
          </div>

          {addresses.length === 0 ? (
            <div style={styles.emptyCard}>
              <img
                src="https://cdn-icons-png.flaticon.com/512/684/684908.png"
                alt="empty"
                style={styles.emptyImage}
              />

              <h3>No Address Added</h3>

              <p>Add your first delivery address</p>
            </div>
          ) : (
            addresses.map((item) => (
              <div
                key={item.id}
                style={styles.addressCard}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-6px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0px)";
                }}
              >
                {/* TOP */}
                <div style={styles.cardTop}>
                  <div style={styles.typeBadge}>
                    {item.type === "Home" ? (
                      <Home size={16} />
                    ) : (
                      <Briefcase size={16} />
                    )}

                    {item.type}
                  </div>

                  {item.default && (
                    <div style={styles.defaultBadge}>
                      <CheckCircle size={15} />
                      Default
                    </div>
                  )}
                </div>

                {/* CONTENT */}
                <div style={styles.cardContent}>
                  <div style={styles.iconBox}>
                    <MapPin size={24} color="white" />
                  </div>

                  <div style={{ flex: 1 }}>
                    <h3>{item.name}</h3>

                    <p style={styles.phone}>{item.phone}</p>

                    <p style={styles.addressText}>{item.address}</p>

                    <p style={styles.cityText}>
                      {item.city}, {item.state} - {item.pincode}
                    </p>
                  </div>
                </div>

                {/* ACTIONS */}
                <div style={styles.actions}>
                  {!item.default && (
                    <button
                      style={styles.defaultBtn}
                      onClick={() => setDefault(item.id)}
                    >
                      Set Default
                    </button>
                  )}

                  <button
                    style={styles.deleteBtn}
                    onClick={() => deleteAddress(item.id)}
                  >
                    <Trash2 size={16} />
                    Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* RIGHT SIDE */}
        <div style={styles.rightSection}>
          <div style={styles.formCard}>
            <h2 style={styles.formTitle}>Add New Address</h2>

            {/* ADDRESS TYPE */}
            <div style={styles.typeContainer}>
              <button
                style={{
                  ...styles.typeBtn,

                  background: formData.type === "Home" ? "#111" : "white",

                  color: formData.type === "Home" ? "white" : "#111",
                }}
                onClick={() =>
                  setFormData({
                    ...formData,
                    type: "Home",
                  })
                }
              >
                <Home size={16} />
                Home
              </button>

              <button
                style={{
                  ...styles.typeBtn,

                  background: formData.type === "Work" ? "#111" : "white",

                  color: formData.type === "Work" ? "white" : "#111",
                }}
                onClick={() =>
                  setFormData({
                    ...formData,
                    type: "Work",
                  })
                }
              >
                <Briefcase size={16} />
                Work
              </button>
            </div>

            {/* INPUTS */}
            <div style={styles.inputGrid}>
              <input
                type="text"
                name="name"
                placeholder="Full Name"
                value={formData.name}
                onChange={handleChange}
                style={styles.input}
              />

              <input
                type="text"
                name="phone"
                placeholder="Phone Number"
                value={formData.phone}
                onChange={handleChange}
                style={styles.input}
              />

              <input
                type="text"
                name="pincode"
                placeholder="Pincode"
                value={formData.pincode}
                onChange={handleChange}
                style={styles.input}
              />

              <input
                type="text"
                name="city"
                placeholder="City"
                value={formData.city}
                onChange={handleChange}
                style={styles.input}
              />

              <input
                type="text"
                name="state"
                placeholder="State"
                value={formData.state}
                onChange={handleChange}
                style={styles.input}
              />
            </div>

            {/* TEXTAREA */}
            <textarea
              name="address"
              placeholder="Full Address"
              value={formData.address}
              onChange={handleChange}
              style={styles.textarea}
            />

            {/* BUTTONS */}
            <div style={styles.buttonGroup}>
              <button style={styles.locationBtn} onClick={getLocation}>
                <LocateFixed size={18} />

                {loadingLocation ? "Fetching..." : "Current Location"}
              </button>

              <button style={styles.addBtn} onClick={saveAddress}>
                <Plus size={18} />
                Save Address
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    minHeight: "100vh",
    padding: window.innerWidth <= 768 ? "15px" : "35px",
    fontFamily: "'Inter', sans-serif",
    background: "linear-gradient(to right, #F7D6D9, #F5ECE7)",
    overflowX: "hidden",
  },

  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "30px",
    flexWrap: "wrap",
    gap: "15px",
  },

  title: {
    fontSize: "clamp(28px,5vw,42px)",
    fontWeight: "700",
    color: "#222",
    marginBottom: "8px",
  },

  subtitle: {
    color: "#666",
    fontSize: "15px",
  },

  headerBadge: {
    background: "#111",
    color: "#fff",
    padding: "12px 20px",
    borderRadius: "999px",
    fontWeight: "600",
    fontSize: "14px",
  },

  mainLayout: {
    display: "grid",
    gridTemplateColumns: window.innerWidth <= 992 ? "1fr" : "1.1fr 0.9fr",
    gap: "25px",
    alignItems: "start",
  },

  leftSection: {
    width: "100%",
  },

  rightSection: {
    width: "100%",
  },

  sectionHeader: {
    marginBottom: "20px",
  },

  emptyCard: {
    background: "rgba(255,255,255,0.75)",
    backdropFilter: "blur(18px)",
    borderRadius: "24px",
    padding: "40px 20px",
    textAlign: "center",
    boxShadow: "0 8px 25px rgba(0,0,0,0.08)",
  },

  emptyImage: {
    width: "100px",
    maxWidth: "100%",
    marginBottom: "20px",
  },

  addressCard: {
    background: "rgba(255,255,255,0.75)",
    backdropFilter: "blur(18px)",
    borderRadius: "24px",
    padding: "20px",
    marginBottom: "20px",
    boxShadow: "0 8px 25px rgba(0,0,0,0.08)",
    transition: "0.3s",
    cursor: "pointer",
    width: "100%",
    boxSizing: "border-box",
  },

  cardTop: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "18px",
    flexWrap: "wrap",
    gap: "10px",
  },

  typeBadge: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    background: "#111",
    color: "#fff",
    padding: "8px 15px",
    borderRadius: "20px",
    fontSize: "13px",
    fontWeight: "600",
  },

  defaultBadge: {
    display: "flex",
    alignItems: "center",
    gap: "6px",
    background: "#dcfce7",
    color: "#166534",
    padding: "8px 14px",
    borderRadius: "20px",
    fontWeight: "600",
    fontSize: "13px",
  },

  cardContent: {
    display: "flex",
    gap: "16px",
    flexWrap: "wrap",
    alignItems: "flex-start",
    wordBreak: "break-word",
  },

  iconBox: {
    width: "55px",
    height: "55px",
    borderRadius: "14px",
    background: "linear-gradient(to right,#ff3f6c,#ff758c)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    flexShrink: 0,
  },

  phone: {
    marginTop: "6px",
    color: "#666",
    wordBreak: "break-word",
  },

  addressText: {
    marginTop: "10px",
    lineHeight: "1.6",
    color: "#555",
    wordBreak: "break-word",
  },

  cityText: {
    marginTop: "8px",
    fontWeight: "500",
    wordBreak: "break-word",
  },

  actions: {
    marginTop: "20px",
    display: "flex",
    gap: "12px",
    flexWrap: "wrap",
  },

  defaultBtn: {
    border: "none",
    background: "#111",
    color: "#fff",
    padding: "12px 18px",
    borderRadius: "12px",
    cursor: "pointer",
    fontWeight: "600",
  },

  deleteBtn: {
    border: "none",
    background: "#ef4444",
    color: "#fff",
    padding: "12px 18px",
    borderRadius: "12px",
    display: "flex",
    alignItems: "center",
    gap: "8px",
    cursor: "pointer",
    fontWeight: "600",
  },

  formCard: {
    position: window.innerWidth <= 992 ? "static" : "sticky",
    top: "20px",
    background: "rgba(255,255,255,0.75)",
    backdropFilter: "blur(18px)",
    borderRadius: "24px",
    padding: "25px",
    boxShadow: "0 8px 25px rgba(0,0,0,0.08)",
    width: "100%",
    boxSizing: "border-box",
  },

  formTitle: {
    marginBottom: "22px",
    fontSize: "24px",
    fontWeight: "700",
  },

  typeContainer: {
    display: "flex",
    flexWrap: "wrap",
    gap: "12px",
    marginBottom: "22px",
  },

  typeBtn: {
    border: "1px solid #ddd",
    padding: "12px 18px",
    borderRadius: "12px",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    gap: "8px",
    fontWeight: "600",
    transition: "0.3s",
  },

  inputGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
    gap: "16px",
  },

  input: {
    width: "100%",
    boxSizing: "border-box",
    padding: "14px",
    borderRadius: "14px",
    border: "1px solid #e5e7eb",
    outline: "none",
    fontSize: "15px",
    background: "#fff",
  },

  textarea: {
    width: "100%",
    boxSizing: "border-box",
    marginTop: "18px",
    padding: "16px",
    borderRadius: "14px",
    border: "1px solid #e5e7eb",
    outline: "none",
    minHeight: "120px",
    resize: "vertical",
    fontSize: "15px",
  },

  buttonGroup: {
    display: "flex",
    flexDirection: window.innerWidth <= 768 ? "column" : "row",
    gap: "14px",
    marginTop: "22px",
  },

  locationBtn: {
    border: "none",
    background: "#111",
    color: "#fff",
    padding: "14px 20px",
    borderRadius: "14px",
    cursor: "pointer",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    gap: "10px",
    fontWeight: "600",
    width: window.innerWidth <= 768 ? "100%" : "auto",
  },

  addBtn: {
    border: "none",
    background: "linear-gradient(to right,#ff3f6c,#ff758c)",
    color: "#fff",
    padding: "14px 20px",
    borderRadius: "14px",
    cursor: "pointer",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    gap: "10px",
    fontWeight: "600",
    width: window.innerWidth <= 768 ? "100%" : "auto",
  },
};
const styleSheet = document.styleSheets[0];

styleSheet.insertRule(
  `
@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(20px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}
`,
  styleSheet.cssRules.length,
);

export default Address;
