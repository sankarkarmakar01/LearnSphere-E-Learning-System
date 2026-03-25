const express = require("express");
const {
  getBlogById,
} = require("../../../controllers/blogControllers/getBlogById/getBlogById.controller");
const router = express.Router();

router.get("/:id", getBlogById);

module.exports = router;
