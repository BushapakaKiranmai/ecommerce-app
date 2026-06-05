const User = require("../models/User");

const bcrypt = require("bcryptjs");

const generateToken = require("../utils/generateToken");

// ================= REGISTER USER =================
const registerUser = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    // VALIDATION
    if (!username || !email || !password) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }

    if (username.length < 6) {
      return res.status(400).json({
        message: "Username must be at least 6 characters",
      });
    }

    if (!email.includes("@")) {
      return res.status(400).json({
        message: "Invalid email",
      });
    }

    if (password.length < 6) {
      return res.status(400).json({
        message: "Password must be at least 6 characters",
      });
    }

    // CHECK USER EXISTS
    const userExists = await User.findOne({
      $or: [{ email }, { username }],
    });

    if (userExists) {
      return res.status(400).json({
        message: "Email or username already exists",
      });
    }

    // HASH PASSWORD
    const salt = await bcrypt.genSalt(10);

    const hashedPassword = await bcrypt.hash(password, salt);

    // CREATE USER
    const user = await User.create({
      username,

      email,

      password: hashedPassword,
    });

    // GENERATE TOKEN
    const token = generateToken(user);

    res.status(201).json({
      message: "Register successful",

      token,

      user: {
        id: user._id,

        username: user.username,

        email: user.email,

        role: user.role,
      },
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// ================= LOGIN USER =================
const loginUser = async (req, res) => {
  try {
    const { identifier, password } = req.body;

    // VALIDATION
    if (!identifier || !password) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }

    // FIND USER
    const user = await User.findOne({
      $or: [{ email: identifier }, { username: identifier }],
    });

    // USER NOT FOUND
    if (!user) {
      return res.status(400).json({
        message: "Invalid credentials",
      });
    }

    // CHECK PASSWORD
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({
        message: "Invalid credentials",
      });
    }

    // GENERATE TOKEN
    const token = generateToken(user);

    res.status(200).json({
      message: "Login successful",

      token,

      user: {
        id: user._id,

        username: user.username,

        email: user.email,

        role: user.role,
      },
    });
  } catch (error) {
    res.status(500).json({
      message: "Server Error",
    });
  }
};

// ================= GOOGLE LOGIN =================
const googleLogin = async (req, res) => {
  try {
    const { username, email, photo } = req.body;

    // CHECK USER EXISTS
    let user = await User.findOne({
      email,
    });

    // CREATE USER IF NOT EXISTS
    if (!user) {
      user = await User.create({
        username,

        email,

        password: "google-auth-user",

        photo,

        role: "user",
      });
    }

    // GENERATE TOKEN
    const token = generateToken(user);

    res.status(200).json({
      message: "Google login successful",

      token,

      user,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// ================= GET ALL USERS =================
const getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password");

    res.status(200).json({
      totalUsers: users.length,

      users,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// ================= DELETE ALL USERS =================
const deleteAllUsers = async (req, res) => {
  try {
    await User.deleteMany({});

    res.status(200).json({
      message: "All users deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// ================= DELETE USER BY ID =================
const deleteUserById = async (req, res) => {
  try {
    // GET ID
    const { id } = req.params;

    // FIND USER & DELETE
    const deletedUser = await User.findByIdAndDelete(id);

    // USER NOT FOUND
    if (!deletedUser) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    res.status(200).json({
      message: "User deleted successfully",

      deletedUser: {
        id: deletedUser._id,

        username: deletedUser.username,

        email: deletedUser.email,
      },
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  registerUser,

  loginUser,

  googleLogin,

  getAllUsers,

  deleteAllUsers,

  deleteUserById,
};
