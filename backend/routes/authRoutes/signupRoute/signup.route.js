const express = require("express");
const {
  signupController,
} = require("../../../controllers/authControllers/signupController/signup.controller");
const router = express.Router();

router.post("/signup", signupController);

module.exports = router;
