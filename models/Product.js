const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({

  name: String,

  brand: String,

  price: Number,

  image: String,

  rating: Number,

  description: String,

});

module.exports = mongoose.model("Product", productSchema);