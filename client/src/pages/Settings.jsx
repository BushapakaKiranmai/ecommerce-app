import React, { useState ,useEffect} from "react";

import { User, Lock, Moon, Bell, LogOut, Camera, Shield } from "lucide-react";

import { useNavigate } from "react-router-dom";

const Settings = () => {
  const navigate = useNavigate();
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // DYNAMIC USER STATE
  const [user, setUser] = useState(() => {
    return (
      JSON.parse(localStorage.getItem("user")) || {
        username: "",
        email: "",
        phone: "",
        profile: "",
      }
    );
  });

  const [darkMode, setDarkMode] = useState(false);

  const [notifications, setNotifications] = useState(true);

  // HANDLE INPUT
  const handleChange = (e) => {
    setUser({
      ...user,

      [e.target.name]: e.target.value,
    });
  };

  // SAVE PROFILE
  const saveProfile = () => {
    localStorage.setItem("user", JSON.stringify(user));

    alert("Profile Updated");
  };

  // PROFILE IMAGE
  const handleImage = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onloadend = () => {
      const updatedUser = {
        ...user,

        profile: reader.result,
      };

      setUser(updatedUser);

      localStorage.setItem("user", JSON.stringify(updatedUser));
    };

    reader.readAsDataURL(file);
  };

  // LOGOUT
  const logout = () => {
    localStorage.clear();

    navigate("/login");
  };

  return (
    <div
      style={{
        ...styles.container,

        background: darkMode
          ? "#111"
          : "linear-gradient(to right, #F7D6D9, #F5ECE7)",
      }}
    >
      {/* HEADER */}
      <div style={styles.header}>
        <div>
          <h1
            style={{
              ...styles.title,

              color: darkMode ? "white" : "#222",
            }}
          >
            Settings
          </h1>

          <p
            style={{
              ...styles.subtitle,

              color: darkMode ? "#bbb" : "#666",
            }}
          >
            Manage your account settings
          </p>
        </div>
      </div>

      {/* MAIN LAYOUT */}
      <div
        style={{
          ...styles.mainLayout,
          gridTemplateColumns: isMobile ? "1fr" : "320px 1fr",
        }}
      >
        {/* LEFT SIDE */}
        <div style={styles.profileCard}>
          {/* PROFILE IMAGE */}
          <div style={styles.imageContainer}>
            {user.profile ? (
              <img
                src={user.profile}
                alt="profile"
                style={styles.profileImage}
              />
            ) : (
              <div style={styles.defaultAvatar}>
                <User size={45} color="white" />
              </div>
            )}

            <label style={styles.cameraBtn}>
              <Camera size={18} />

              <input type="file" hidden onChange={handleImage} />
            </label>
          </div>

          <h2
            style={{
              color: darkMode ? "white" : "#222",
            }}
          >
            {user.username || "User"}
          </h2>

          <p
            style={{
              color: darkMode ? "#bbb" : "#666",
            }}
          >
            {user.email || "example@gmail.com"}
          </p>

          <div style={styles.badge}>
            <Shield size={16} />
            Verified Account
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div style={styles.settingsContainer}>
          {/* PROFILE */}
          <div style={styles.settingCard}>
            <div style={styles.cardHeader}>
              <User size={22} />

              <h2>Profile Information</h2>
            </div>

            <div style={styles.inputGrid}>
              <input
                type="text"
                name="username"
                placeholder="Username"
                value={user.username}
                onChange={handleChange}
                style={styles.input}
              />

              <input
                type="email"
                name="email"
                placeholder="Email"
                value={user.email}
                onChange={handleChange}
                style={styles.input}
              />

              <input
                type="text"
                name="phone"
                placeholder="Phone Number"
                value={user.phone}
                onChange={handleChange}
                style={styles.input}
              />
            </div>

            {/* SAVE BUTTON */}
            <button style={styles.saveBtn} onClick={saveProfile}>
              Save Changes
            </button>
          </div>

          {/* SECURITY */}
          <div style={styles.settingCard}>
            <div style={styles.cardHeader}>
              <Lock size={22} />

              <h2>Security</h2>
            </div>

            <button style={styles.securityBtn}>Change Password</button>
          </div>

          {/* PREFERENCES */}
          <div style={styles.settingCard}>
            <div style={styles.cardHeader}>
              <Bell size={22} />

              <h2>Preferences</h2>
            </div>

            {/* NOTIFICATIONS */}
            <div style={styles.preferenceRow}>
              <div>
                <h3>Notifications</h3>

                <p>Receive order updates</p>
              </div>

              <button
                style={{
                  ...styles.toggleBtn,

                  background: notifications ? "#00b894" : "#ccc",
                }}
                onClick={() => setNotifications(!notifications)}
              >
                {notifications ? "ON" : "OFF"}
              </button>
            </div>

            {/* DARK MODE */}
            <div style={styles.preferenceRow}>
              <div>
                <h3>Dark Mode</h3>

                <p>Switch application theme</p>
              </div>

              <button
                style={{
                  ...styles.toggleBtn,

                  background: darkMode ? "#111" : "#ccc",
                }}
                onClick={() => setDarkMode(!darkMode)}
              >
                <Moon size={16} />

                {darkMode ? "ON" : "OFF"}
              </button>
            </div>
          </div>

          {/* LOGOUT */}
          <button style={styles.logoutBtn} onClick={logout}>
            <LogOut size={20} />
            Logout
          </button>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    minHeight: "100vh",
    padding: "24px",
    background:
      "linear-gradient(135deg, #fff0f3 0%, #f8f9ff 50%, #fff7ed 100%)",
    fontFamily: "'Inter', sans-serif",
    overflowX: "hidden",
  },

  header: {
    marginBottom: "30px",
  },

  title: {
    fontSize: "clamp(28px,5vw,42px)",
    fontWeight: "700",
    margin: 0,
    color: "#111827",
  },

  subtitle: {
    marginTop: "8px",
    color: "#6b7280",
    fontSize: "15px",
  },

  mainLayout: {
    display: "grid",
    gap: "24px",
    alignItems: "start",
  },

  profileCard: {
    background: "rgba(255,255,255,0.7)",
    backdropFilter: "blur(20px)",
    border: "1px solid rgba(255,255,255,0.5)",
    borderRadius: "28px",
    padding: "30px",
    textAlign: "center",
    boxShadow: "0 10px 40px rgba(0,0,0,0.08)",
    position: "sticky",
    top: "20px",
  },

  imageContainer: {
    position: "relative",
    width: "140px",
    height: "140px",
    margin: "0 auto 20px",
  },

  profileImage: {
    width: "100%",
    height: "100%",
    borderRadius: "50%",
    objectFit: "cover",
    border: "5px solid white",
    boxShadow: "0 8px 25px rgba(0,0,0,0.15)",
  },

  defaultAvatar: {
    width: "100%",
    height: "100%",
    borderRadius: "50%",
    background: "linear-gradient(135deg,#ff3f6c,#ff7b92)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    boxShadow: "0 10px 25px rgba(255,63,108,0.35)",
  },

  cameraBtn: {
    position: "absolute",
    right: "5px",
    bottom: "5px",
    width: "44px",
    height: "44px",
    borderRadius: "50%",
    background: "#111827",
    color: "#fff",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    cursor: "pointer",
    boxShadow: "0 5px 15px rgba(0,0,0,0.2)",
  },

  badge: {
    marginTop: "18px",
    display: "inline-flex",
    alignItems: "center",
    gap: "8px",
    background: "#dcfce7",
    color: "#166534",
    padding: "10px 16px",
    borderRadius: "999px",
    fontWeight: "600",
    fontSize: "14px",
  },

  settingsContainer: {
    display: "flex",
    flexDirection: "column",
    gap: "24px",
  },

  settingCard: {
    background: "rgba(255,255,255,0.75)",
    backdropFilter: "blur(18px)",
    borderRadius: "24px",
    padding: "28px",
    border: "1px solid rgba(255,255,255,0.4)",
    boxShadow: "0 10px 30px rgba(0,0,0,0.06)",
  },

  cardHeader: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    marginBottom: "22px",
    color: "#111827",
  },

  inputGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))",
    gap: "16px",
  },

  input: {
    width: "100%",
    boxSizing: "border-box",
    padding: "15px 18px",
    borderRadius: "14px",
    border: "1px solid #e5e7eb",
    background: "#fff",
    fontSize: "15px",
    outline: "none",
    transition: "0.3s",
  },

  saveBtn: {
    marginTop: "22px",
    border: "none",
    background: "linear-gradient(135deg,#ff3f6c,#ff758c)",
    color: "#fff",
    padding: "14px 24px",
    borderRadius: "14px",
    fontWeight: "600",
    cursor: "pointer",
    fontSize: "15px",
    boxShadow: "0 8px 20px rgba(255,63,108,0.25)",
  },

  securityBtn: {
    border: "none",
    background: "#111827",
    color: "#fff",
    padding: "14px 20px",
    borderRadius: "14px",
    cursor: "pointer",
    fontWeight: "600",
  },

  preferenceRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "18px 0",
    borderBottom: "1px solid #f1f5f9",
    gap: "20px",
    flexWrap: "wrap",
  },

  toggleBtn: {
    width: "70px",
    height: "36px",
    borderRadius: "999px",
    border: "none",
    color: "white",
    fontWeight: "600",
    cursor: "pointer",
  },

  logoutBtn: {
  border: "none",
  background: "#ef4444",
  color: "#fff",
  padding: "14px 28px",
  borderRadius: "14px",
  cursor: "pointer",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  gap: "10px",
  fontWeight: "600",
  fontSize: "15px",
  width: "fit-content",
  minWidth: "180px",
  alignSelf: "flex-end",
  boxShadow: "0 10px 25px rgba(239,68,68,0.25)",
  transition: "0.3s",
}
};

export default Settings;
