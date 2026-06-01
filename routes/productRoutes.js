const express = require("express");

const router = express.Router();

const {
  getProducts,
  getSingleProduct,
} = require("../controllers/productController");

/* GET ALL PRODUCTS */

router.get("/", getProducts);

/* GET SINGLE PRODUCT */

router.get("/:id", getSingleProduct);

module.exports = router;