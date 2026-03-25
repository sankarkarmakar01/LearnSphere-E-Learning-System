const express = require("express");
const {
  updateUser,
} = require("../../../controllers/userController/updateUser/updateUser.controller");
const router = express.Router();

router.put("/:id", updateUser);

module.exports = router;
