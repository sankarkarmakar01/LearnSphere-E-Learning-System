const express = require("express");
const {
  getAllUsers,
} = require("../../../controllers/userController/getAllUsers/getAllUsers.controller");
const router = express.Router();

router.get("/", getAllUsers);

module.exports = router;
