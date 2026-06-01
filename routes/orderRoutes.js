const express = require("express");

const router = express.Router();

const Order = require("../models/Order");

/* CREATE ORDER */

router.post("/create", async (req, res) => {

  try {

    const {

      fullname,
      email,
      phone,
      address,
      city,
      pincode,
      products,
      totalAmount,

    } = req.body;

    /* VALIDATION */

    if (
      !fullname ||
      !email ||
      !phone ||
      !address ||
      !city ||
      !pincode
    ) {

      return res.status(400).json({
        message: "Please fill all fields",
      });

    }

    if (products.length === 0) {

      return res.status(400).json({
        message: "Cart is empty",
      });

    }

    /* CREATE ORDER */

    const order = await Order.create({

      user: {

        name: fullname,
        email,
        phone,
        address,
        city,
        pincode,

      },

      products,

      totalAmount,

    });

    res.status(201).json({

      message: "Order Placed Successfully 🚀",

      order,

    });

  } catch (error) {

    res.status(500).json({
      error: error.message,
    });

  }

});

module.exports = router;