import React from "react";

const Footer = () => {
  return (
    <footer style={styles.footer}>
      <p>© 2026 ShopEase. All rights reserved.</p>
    </footer>
  );
};

const styles = {
  footer: {
    backgroundColor: "#ec9da3",
    color: "white",
    textAlign: "center",
    padding: "15px",
    marginTop: "20px",
  },
};

export default Footer;
