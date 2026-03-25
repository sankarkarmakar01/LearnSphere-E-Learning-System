const express = require("express");
const {
  getUserById,
} = require("../../../controllers/userController/getUserById/getUserById.controller");
const router = express.Router();

router.get("/:id", getUserById);

module.exports = router;
