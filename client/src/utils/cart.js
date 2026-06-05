 const addToCart = (product, navigate) => {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  const existingProduct = cart.find((item) => item._id === product._id);

  if (existingProduct) {
    existingProduct.quantity += 1;
  } else {
    cart.push({
      ...product,
      quantity: 1,
    });
  }

  localStorage.setItem("cart", JSON.stringify(cart));

  
};
const addToWishlist = (product) => {
  let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

  const existingProduct = wishlist.find((item) => item._id === product._id);

  if (existingProduct) {
    existingProduct.quantity += 1;
  } else {
    wishlist.push({
      ...product,
      quantity: 1,
    });
  }

  localStorage.setItem("wishlist", JSON.stringify(wishlist));
};
export {addToCart,addToWishlist};
