const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema(
  {
    // USER DETAILS
    user: {
      type: mongoose.Schema.Types.ObjectId,

      ref: "User",

      required: true,
    },

    // ORDER ITEMS
    orderItems: [
      {
        productId: {
          type: mongoose.Schema.Types.ObjectId,

          ref: "Product",

          required: true,
        },

        name: {
          type: String,

          required: true,
        },

        image: {
          type: String,

          required: true,
        },

        price: {
          type: Number,

          required: true,
        },

        quantity: {
          type: Number,

          required: true,

          default: 1,
        },
      },
    ],

    // SHIPPING ADDRESS
    shippingAddress: {
      fullName: {
        type: String,

        required: true,
      },

      phone: {
        type: String,

        required: true,
      },

      address: {
        type: String,

        required: true,
      },

      city: {
        type: String,

        required: true,
      },

      postalCode: {
        type: String,

        required: true,
      },

      country: {
        type: String,

        required: true,
      },
    },

    // PAYMENT METHOD
    paymentMethod: {
      type: String,

      required: true,

      default: "Cash On Delivery",
    },

    // PAYMENT STATUS
    isPaid: {
      type: Boolean,

      default: false,
    },

    paidAt: {
      type: Date,
    },

    // ORDER STATUS
    orderStatus: {
      type: String,

      enum: ["Pending", "Processing", "Shipped", "Delivered", "Cancelled"],

      default: "Pending",
    },

    // TOTAL PRICE
    totalPrice: {
      type: Number,

      required: true,

      default: 0,
    },

    // DELIVERY DATE
    deliveredAt: {
      type: Date,
    },
  },

  {
    timestamps: true,
  },
);

module.exports = mongoose.model("Order", orderSchema);
