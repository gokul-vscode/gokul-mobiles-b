const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({

  user: {

    name: {
      type: String,
      required: true,
    },

    email: {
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

    pincode: {
      type: String,
      required: true,
    },

  },

  products: [
    {
      id: String,
      name: String,
      image: String,
      price: Number,
      quantity: Number,
    }
  ],

  totalAmount: {
    type: Number,
    required: true,
  },

  createdAt: {
    type: Date,
    default: Date.now,
  },

});

module.exports = mongoose.model(
  "Order",
  orderSchema
);