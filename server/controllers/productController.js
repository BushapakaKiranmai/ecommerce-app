// controllers/productController.js

const Product = require("../models/Product");

// GET ALL PRODUCTS
const getProducts = async (req, res) => {
  try {
    const products = await Product.find();

    res.json(products);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// ADD ONE OR MANY PRODUCTS
const addProduct = async (req, res) => {
  try {
    let result;

    // MANY PRODUCTS
    if (Array.isArray(req.body)) {
      result = await Product.insertMany(req.body);
    }

    // SINGLE PRODUCT
    else {
      const product = new Product(req.body);

      result = await product.save();
    }

    res.status(201).json(result);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// UPDATE ONE OR MANY PRODUCTS
const updateProduct = async (req, res) => {
  try {
    // UPDATE MANY
    if (Array.isArray(req.body)) {
      const updatedProducts = [];

      for (const item of req.body) {
        const updated = await Product.findByIdAndUpdate(item._id, item, {
          new: true,
        });

        updatedProducts.push(updated);
      }

      return res.json(updatedProducts);
    }

    // UPDATE SINGLE
    const updatedProduct = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
      },
    );

    res.json(updatedProduct);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// DELETE ONE OR MANY PRODUCTS
const deleteProduct = async (req, res) => {
  try {
    // DELETE MANY
    if (Array.isArray(req.body.ids)) {
      await Product.deleteMany({
        _id: {
          $in: req.body.ids,
        },
      });

      return res.json({
        message: "Products deleted successfully",
      });
    }

    // DELETE SINGLE
    await Product.findByIdAndDelete(req.params.id);

    res.json({
      message: "Product deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// DELETE ALL PRODUCTS
const deleteAllProducts = async (req, res) => {
  try {
    await Product.deleteMany();

    res.json({
      message: "All products deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// DELETE PRODUCTS BY CATEGORY
const deleteProductsByCategory = async (req, res) => {
  try {
    await Product.deleteMany({
      category: req.params.category,
    });

    res.json({
      message: "Category products deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  getProducts,
  addProduct,
  updateProduct,
  deleteProduct,
  deleteAllProducts,
  deleteProductsByCategory,
};
