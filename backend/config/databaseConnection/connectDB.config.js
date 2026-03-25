const mongoose = require("mongoose");
const dotenv = require("dotenv");
dotenv.config();

const connectDB = () => {
  try {
    mongoose
      .connect(process.env.MONGODB_URI)
      .then(() => console.log(`Database Connected....`))
      .catch((error) =>
        console.log(`Database Not Connected!!! because ${error.message}`)
      );
  } catch (error) {
    console.error(error.message);
  }
};

module.exports = connectDB;
