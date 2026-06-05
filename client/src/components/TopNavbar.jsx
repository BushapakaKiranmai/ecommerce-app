import React, { useState } from "react";

import { Search, Heart, ShoppingBag, ArrowLeft } from "lucide-react";

import { useNavigate, useLocation } from "react-router-dom";

const TopNavbar = () => {
  const navigate = useNavigate();
  const [showSearch, setShowSearch] = useState(false);

  const [search, setSearch] = useState("");

  const location = useLocation();
  const handleSearch = (e) => {
    if (e.key === "Enter") {
      navigate(`/search?query=${search}`);

      setShowSearch(false);
    }
  };

  // DYNAMIC PAGE TITLE
  const getPageTitle = () => {
    switch (location.pathname) {
      case "/men":
        return "Men";

      case "/women":
        return "Women";

      case "/kid":
        return "Kids";

      case "/beauty":
        return "Beauty";

      case "/genz":
        return "GenZ";

      case "/wishlist":
        return "Wishlist";

      case "/bag":
        return "Bag";

      default:
        return "ShopEase";
    }
  };

  // BAG COUNT
  const cart = JSON.parse(localStorage.getItem("cart")) || [];

  // WISHLIST COUNT
  const wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

 return (
   <>
     {/* TOP NAVBAR */}
     <div style={styles.container}>
       {/* LEFT SECTION */}
       <div style={styles.left}>
         <button style={styles.backBtn} onClick={() => navigate(-1)}>
           <ArrowLeft size={24} />
         </button>

         <div>
           <h2 style={styles.logo}>{getPageTitle()}</h2>

           <p style={styles.subtitle}>ShopEase Fashion</p>
         </div>
       </div>

       {/* RIGHT ICONS */}
       <div style={styles.right}>
         {/* SEARCH */}
         {showSearch ? (
           <div style={styles.searchOverlay}>
             {/* BACK BUTTON */}
             <button
               style={styles.searchBackBtn}
               onClick={() => setShowSearch(false)}
             >
               <ArrowLeft size={24} />
             </button>

             {/* SEARCH BOX */}
             <div style={styles.searchBox}>
               <Search size={20} color="#ff3f6c" />

               <input
                 type="text"
                 placeholder="Search for brands & products"
                 value={search}
                 onChange={(e) => setSearch(e.target.value)}
                 onKeyDown={handleSearch}
                 autoFocus
                 style={styles.searchInput}
               />
             </div>
           </div>
         ) : (
           <>
             {/* SEARCH ICON */}
             <button style={styles.iconBtn} onClick={() => setShowSearch(true)}>
               <Search size={22} />
             </button>

             {/* WISHLIST */}
             <button
               style={styles.iconBtn}
               onClick={() => navigate("/wishlist")}
             >
               <div style={styles.iconWrapper}>
                 <Heart size={22} />

                 {wishlist.length > 0 && (
                   <span style={styles.badge}>{wishlist.length}</span>
                 )}
               </div>
             </button>

             {/* BAG */}
             <button style={styles.iconBtn} onClick={() => navigate("/bag")}>
               <div style={styles.iconWrapper}>
                 <ShoppingBag size={22} />

                 {cart.length > 0 && (
                   <span style={styles.badge}>{cart.length}</span>
                 )}
               </div>
             </button>
           </>
         )}
       </div>
     </div>

     {/* MOBILE SEARCH BAR */}
   </>
 );
};

const styles = {
  container: {
    height: "68px",

    background: "white",

    display: "flex",

    alignItems: "center",

    justifyContent: "space-between",

    padding: "0 16px",

    position: "sticky",

    top: 0,

    zIndex: 1000,

    boxShadow: "0 2px 12px rgba(0,0,0,0.06)",

    borderBottom: "1px solid #f3f3f3",
  },

  left: {
    display: "flex",

    alignItems: "center",

    gap: "14px",
  },

  backBtn: {
    border: "none",

    background: "#f7f7f7",

    width: "40px",

    height: "40px",

    borderRadius: "50%",

    display: "flex",

    alignItems: "center",

    justifyContent: "center",

    cursor: "pointer",

    color: "#333",
  },

  logo: {
    margin: 0,

    fontSize: "22px",

    fontWeight: "700",

    color: "#ec9da3",

    lineHeight: 1.1,
  },

  subtitle: {
    margin: 0,

    fontSize: "11px",

    color: "#777",

    marginTop: "2px",
  },

  right: {
    display: "flex",

    alignItems: "center",

    gap: "14px",
  },

  iconBtn: {
    border: "none",

    background: "transparent",

    cursor: "pointer",

    padding: 0,
  },

  iconWrapper: {
    position: "relative",

    display: "flex",

    alignItems: "center",

    justifyContent: "center",

    color: "#333",
  },

  badge: {
    position: "absolute",

    top: "-7px",

    right: "-9px",

    background: "#ff3f6c",

    color: "white",

    minWidth: "18px",

    height: "18px",

    borderRadius: "50%",

    fontSize: "10px",

    display: "flex",

    alignItems: "center",

    justifyContent: "center",

    fontWeight: "bold",

    padding: "0 4px",
  },

  searchOverlay: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100%",
    height: "68px",
    background: "white",
    display: "flex",
    alignItems: "center",
    padding: "0 14px",
    zIndex: 2000,
    boxShadow: "0 2px 10px rgba(0,0,0,0.08)",
  },

  searchBox: {
    flex: 1,
    height: "46px",
    background: "#f5f5f6",
    borderRadius: "8px",
    display: "flex",
    alignItems: "center",
    gap: "10px",
    padding: "0 14px",
  },

  searchInput: {
    border: "none",
    outline: "none",
    background: "transparent",
    width: "100%",
    fontSize: "16px",
    color: "#333",
  },
  searchBackBtn: {
    border: "none",
    background: "transparent",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
    color: "#333",
    marginRight: "12px",
  },
};

export default TopNavbar;
