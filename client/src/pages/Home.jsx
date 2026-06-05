import React, { useState,useEffect } from "react";
import ProductCard from "../components/ProductCard";
const Home = () => {
  const [hovered, setHovered] = useState(null);
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const animationStyles = `
  @keyframes float {
    0% {
      transform: translateY(0px);
    }

    50% {
      transform: translateY(-12px);
    }

    100% {
      transform: translateY(0px);
    }
  }

  @keyframes fadeIn {
    from {
      opacity: 0;
      transform: translateY(40px);
    }

    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  @keyframes glow {
    0% {
      box-shadow: 0 0 10px rgba(236,157,163,0.3);
    }

    50% {
      box-shadow: 0 0 25px rgba(236,157,163,0.6);
    }

    100% {
      box-shadow: 0 0 10px rgba(236,157,163,0.3);
    }
  }
  `;

 useEffect(() => {
   fetch("http://localhost:5000/api/products")
     .then((res) => res.json())
     .then((data) => {
       const shuffled = [...data].sort(() => Math.random() - 0.5);
       setFeaturedProducts(shuffled.slice(0, 4));
     })
     .catch((err) => console.error(err));
 }, []);

  const features = [
    {
      icon: "🚚",
      title: "Fast Delivery",
      text: "Quick and safe delivery to your doorstep.",
    },

    {
      icon: "💳",
      title: "Secure Payment",
      text: "100% secure and trusted payment methods.",
    },

    {
      icon: "🔥",
      title: "Best Offers",
      text: "Daily exciting discounts and fashion deals.",
    },
  ];

  return (
    <div style={styles.container}>
      <style>{animationStyles}</style>

      {/* BACKGROUND BLURS */}
      <div style={styles.blur1}></div>
      <div style={styles.blur2}></div>

      {/* HERO SECTION */}
      <div style={styles.hero}>
        <div style={styles.heroContent}>
          <span style={styles.badge}>🔥 Summer Sale 2026</span>

          <h1 style={styles.heroHeading}>
            Discover Fashion That
            <br />
            Defines You
          </h1>

          <p style={styles.heroText}>
            Explore premium collections, trending styles, and exclusive deals
            with up to 60% OFF.
          </p>

          <div style={styles.heroButtons}>
            <button style={styles.primaryBtn}>Shop Now</button>

            <button style={styles.secondaryBtn}>Explore Collection</button>
          </div>

          <div style={styles.stats}>
            <div>
              <h3>50K+</h3>
              <p>Customers</p>
            </div>

            <div>
              <h3>10K+</h3>
              <p>Products</p>
            </div>

            <div>
              <h3>4.9★</h3>
              <p>Ratings</p>
            </div>
          </div>
        </div>

        <div style={styles.heroImageContainer}>
          <img
            src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=900"
            alt="Fashion Banner"
            style={styles.heroImage}
          />
        </div>
      </div>

      {/* PRODUCTS */}
      <div style={styles.productsSection}>
        <h1 style={styles.sectionTitle}>Featured Products</h1>
        <div style={styles.productsContainer}>
          {featuredProducts.map((item) => (
            <ProductCard key={item._id} item={item} />
          ))}
        </div>
      </div>

      {/* FEATURES */}
      <div style={styles.featuresSection}>
        <h1 style={styles.sectionTitle}>Why Choose Us</h1>

        <div style={styles.features}>
          {features.map((item, index) => (
            <div
              key={index}
              style={{
                ...styles.featureCard,
                ...(hovered === index ? styles.featureHover : {}),
              }}
              onMouseEnter={() => setHovered(index)}
              onMouseLeave={() => setHovered(null)}
            >
              <div style={styles.icon}>{item.icon}</div>

              <h2 style={styles.cardTitle}>{item.title}</h2>

              <p style={styles.cardText}>{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    minHeight: "100vh",
    background: "linear-gradient(to right, #F7D6D9, #F5ECE7)",
    padding: "40px 20px",
    fontFamily: "Arial",
    position: "relative",
    overflow: "hidden",
  },

  blur1: {
    position: "absolute",
    width: "300px",
    height: "300px",
    background: "#f8b4bc",
    borderRadius: "50%",
    filter: "blur(120px)",
    top: "50px",
    left: "50px",
    zIndex: 0,
  },

  blur2: {
    position: "absolute",
    width: "250px",
    height: "250px",
    background: "#ffd6dc",
    borderRadius: "50%",
    filter: "blur(120px)",
    bottom: "100px",
    right: "50px",
    zIndex: 0,
  },

  hero: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    minHeight: "85vh",
    maxWidth: "1400px",
    margin: "0 auto",
    padding: "40px 20px",
    gap: "60px",
    flexWrap: "wrap",
  },

  heroContent: {
    flex: 1,
    minWidth: "320px",
  },

  badge: {
    display: "inline-block",
    padding: "10px 18px",
    borderRadius: "50px",
    background: "#FFE5E8",
    color: "#E85A70",
    fontWeight: "600",
    marginBottom: "25px",
  },

  heroHeading: {
    fontSize: "clamp(3rem, 7vw, 5rem)",
    lineHeight: "1.1",
    color: "#111827",
    fontWeight: "800",
    marginBottom: "20px",
  },

  heroText: {
    fontSize: "20px",
    color: "#6B7280",
    maxWidth: "600px",
    lineHeight: "1.8",
  },

  heroButtons: {
    display: "flex",
    gap: "15px",
    marginTop: "35px",
    flexWrap: "wrap",
  },

  primaryBtn: {
    padding: "16px 34px",
    background: "#111827",
    color: "#fff",
    border: "none",
    borderRadius: "12px",
    cursor: "pointer",
    fontWeight: "700",
    fontSize: "16px",
  },

  secondaryBtn: {
    padding: "16px 34px",
    background: "#fff",
    color: "#111827",
    border: "2px solid #E5E7EB",
    borderRadius: "12px",
    cursor: "pointer",
    fontWeight: "700",
    fontSize: "16px",
  },

  heroImageContainer: {
    flex: 1,
    minWidth: "320px",
    display: "flex",
    justifyContent: "center",
  },

  heroImage: {
    width: "100%",
    maxWidth: "650px",
    height: "650px",
    objectFit: "cover",
    borderRadius: "30px",
    boxShadow: "0 25px 60px rgba(0,0,0,0.12)",
  },

  stats: {
    display: "flex",
    gap: "50px",
    marginTop: "50px",
    flexWrap: "wrap",
  },

  title: {
    fontSize: "75px",
    color: "#ec9da3",
    marginBottom: "25px",
    fontWeight: "bold",
    animation: "float 3s ease-in-out infinite",
  },

  subtitle: {
    fontSize: "22px",
    color: "#555",
    maxWidth: "750px",
    margin: "0 auto",
    lineHeight: "1.8",
  },

  button: {
    marginTop: "40px",
    padding: "16px 45px",
    border: "none",
    borderRadius: "14px",
    background: "#ec9da3",
    color: "white",
    fontSize: "18px",
    cursor: "pointer",
    fontWeight: "bold",
    transition: "0.4s ease",
    boxShadow: "0 5px 15px rgba(236,157,163,0.4)",
    animation: "glow 2s infinite",
  },

  productsSection: {
    marginTop: "70px",
    position: "relative",
    zIndex: 2,
  },

  sectionTitle: {
    textAlign: "center",
    fontSize: "50px",
    color: "#ec9da3",
    marginBottom: "50px",
  },

  productsContainer: {
  display: "grid",
  gridTemplateColumns: "repeat(4, 1fr)",
  gap: "25px",
  maxWidth: "1400px",
  margin: "0 auto",
},

  productCard: {
    width: "290px",
    background: "rgba(255,255,255,0.7)",
    backdropFilter: "blur(10px)",
    borderRadius: "24px",
    overflow: "hidden",
    transition: "all 0.5s ease",
    cursor: "pointer",
    boxShadow: "0 8px 25px rgba(0,0,0,0.08)",
    animation: "fadeIn 1s ease",
  },

  productHover: {
    transform: "translateY(-15px) scale(1.04)",
    boxShadow: "0 18px 35px rgba(236,157,163,0.35)",
    background: "#fff7f8",
  },

  imageWrapper: {
    overflow: "hidden",
  },

  productImage: {
    width: "100%",
    height: "330px",
    objectFit: "cover",
    transition: "0.5s",
  },

  productInfo: {
    padding: "22px",
    textAlign: "center",
  },

  price: {
    color: "#ec9da3",
    fontSize: "24px",
    fontWeight: "bold",
    margin: "12px 0",
  },

  cartBtn: {
    marginTop: "10px",
    padding: "12px 28px",
    border: "none",
    borderRadius: "10px",
    background: "#ec9da3",
    color: "white",
    cursor: "pointer",
    fontWeight: "bold",
    transition: "0.3s",
  },

  featuresSection: {
    marginTop: "100px",
    position: "relative",
    zIndex: 2,
  },

  features: {
    display: "flex",
    justifyContent: "center",
    gap: "30px",
    flexWrap: "wrap",
  },

  featureCard: {
    background: "rgba(255,255,255,0.7)",
    backdropFilter: "blur(10px)",
    padding: "35px 25px",
    borderRadius: "22px",
    width: "300px",
    textAlign: "center",
    transition: "all 0.4s ease",
    boxShadow: "0 5px 20px rgba(0,0,0,0.08)",
    cursor: "pointer",
  },

  featureHover: {
    transform: "translateY(-12px) scale(1.05)",
    background: "linear-gradient(to right, #ffe3e6, #fff0f3)",
    boxShadow: "0 15px 30px rgba(236,157,163,0.3)",
  },

  icon: {
    fontSize: "55px",
    marginBottom: "18px",
  },

  cardTitle: {
    color: "#ec9da3",
    marginBottom: "12px",
  },

  cardText: {
    color: "#666",
    lineHeight: "1.7",
    fontSize: "16px",
  },
};

export default Home;
