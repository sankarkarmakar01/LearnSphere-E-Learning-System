const express = require("express");
const {
  loginController,
} = require("../../../controllers/authControllers/loginController/login.controller");
const router = express.Router();

router.post("/login", loginController);

module.exports = router;
