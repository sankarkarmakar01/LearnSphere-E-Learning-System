const express = require("express");
const {
  deleteUser,
} = require("../../../controllers/userController/deleteUser/deleteUser.controller");
const router = express.Router();

router.delete("/:id", deleteUser);

module.exports = router;
