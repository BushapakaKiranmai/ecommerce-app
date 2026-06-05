const express = require("express");

const {
  registerUser,
  loginUser,
  deleteAllUsers,
  getAllUsers,
  deleteUserById,
  googleLogin,
} = require("../controllers/userController");

const authMiddleware = require("../middleware/authMiddleware");

const adminMiddleware = require("../middleware/adminMiddleware");

const router = express.Router();

// REGISTER
router.post("/register", registerUser);

// LOGIN
router.post("/login", loginUser);

router.post("/google-login", googleLogin);

// PROFILE
router.get("/profile", authMiddleware, (req, res) => {
  res.json({
    message: "Welcome to profile",
    user: req.user,
  });
});

// GET ALL USERS (ADMIN ONLY)
router.get("/", authMiddleware, adminMiddleware, getAllUsers);

// DELETE ALL USERS (ADMIN ONLY)
router.delete("/delete-all", authMiddleware, adminMiddleware, deleteAllUsers);

// DELETE USER BY ID (ADMIN ONLY)
router.delete("/:id", authMiddleware, adminMiddleware, deleteUserById);

module.exports = router;
