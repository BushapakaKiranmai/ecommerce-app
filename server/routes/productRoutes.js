// routes/productRoutes.js

const express = require("express");

const router = express.Router();

const {
  getProducts,
  addProduct,
  updateProduct,
  deleteProduct,
  deleteAllProducts,
  deleteProductsByCategory,
} = require("../controllers/productController");

// GET ALL PRODUCTS
router.get("/", getProducts);

// ADD ONE OR MANY PRODUCTS
router.post("/add", addProduct);

// UPDATE ONE PRODUCT
router.put("/:id", updateProduct);

// UPDATE MANY PRODUCTS
router.put("/", updateProduct);

// DELETE ALL PRODUCTS
router.delete("/delete/all", deleteAllProducts);

// DELETE PRODUCTS BY CATEGORY
router.delete("/category/:category", deleteProductsByCategory);

// DELETE ONE PRODUCT
router.delete("/:id", deleteProduct);

// DELETE MANY PRODUCTS
router.delete("/", deleteProduct);

module.exports = router;
