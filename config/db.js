const mongoose = require("mongoose");

const connectDB = async () => {

  try {

    console.log("Connecting MongoDB...");

    // await mongoose.connect(process.env.MONGO_URI);
    await mongoose.connect(process.env.MONGO_URI);

    console.log("Database Name:", mongoose.connection.name);

    console.log("MongoDB Connected 🚀");

  } catch (error) {

    console.log("MongoDB Error ❌");

    console.log(error.message);

    process.exit(1);

  }

};

module.exports = connectDB;