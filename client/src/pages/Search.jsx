import React, { useEffect, useState } from "react";

import axios from "axios";

import { useLocation } from "react-router-dom";

import ProductCard from "../components/ProductCard";

const Search = () => {
  const location = useLocation();

  const query = new URLSearchParams(location.search).get("query") || "";

  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/products");

        setProducts(res.data);
      } catch (error) {
        console.log(error);
      }
    };

    fetchProducts();
  }, []);

  // SEARCH FILTER
  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(query.toLowerCase()),
  );

  return (
    <div style={styles.container}>
      <div style={styles.searchHeader}>
        <p style={styles.searchLabel}>Search Results</p>

        <h1 style={styles.searchQuery}>{query}</h1>

        <p style={styles.resultCount}>
          {filteredProducts.length} products found
        </p>
      </div>

      <div style={styles.grid}>
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <ProductCard key={product._id} item={product} />
          ))
        ) : (
          <h2>No products found</h2>
        )}
      </div>
    </div>
  );
};

const styles = {
  container: {
    padding: "40px",
    background: "#f9f3f3",
    minHeight: "100vh",
  },

  heading: {
    marginBottom: "30px",
  },

  grid: {
    display: "grid",

    gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",

    gap: "25px",
  },
  searchHeader: {
    marginBottom: "30px",
  },

  searchLabel: {
    fontSize: "13px",
    color: "#888",
    fontWeight: "500",
    marginBottom: "8px",
    letterSpacing: "0.5px",
    textTransform: "uppercase",
  },

  searchQuery: {
    fontSize: window.innerWidth <= 768 ? "30px" : "42px",

    fontWeight: "700",

    color: "#111",

    margin: 0,

    lineHeight: 1.2,

    wordBreak: "break-word",

    textTransform: "capitalize",
  },

  resultCount: {
    marginTop: "10px",
    color: "#777",
    fontSize: "14px",
  },
};

export default Search;
