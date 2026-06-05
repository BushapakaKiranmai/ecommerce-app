const express = require("express");

const {
  createOrder,
  getMyOrders,
  getOrderById,
  getAllOrders,
  updateOrderStatus,
  deleteOrder,
} = require("../controllers/orderController");

const authMiddleware = require("../middleware/authMiddleware");

const adminMiddleware = require("../middleware/adminMiddleware");

const router = express.Router();

// ================= CREATE ORDER =================
router.post("/", authMiddleware, createOrder);

// ================= GET LOGGED IN USER ORDERS =================
router.get("/my-orders", authMiddleware, getMyOrders);

// ================= GET SINGLE ORDER =================
router.get("/:id", authMiddleware, getOrderById);

// ================= GET ALL ORDERS (ADMIN) =================
router.get("/", authMiddleware, adminMiddleware, getAllOrders);

// ================= UPDATE ORDER STATUS =================
router.put("/:id", authMiddleware, adminMiddleware, updateOrderStatus);

// ================= DELETE ORDER =================
router.delete("/:id", authMiddleware, adminMiddleware, deleteOrder);

module.exports = router;
