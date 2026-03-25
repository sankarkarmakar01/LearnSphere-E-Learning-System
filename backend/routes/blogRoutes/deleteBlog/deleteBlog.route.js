const express = require("express");
const {
  deleteBlog,
} = require("../../../controllers/blogControllers/deleteBlog/deleteBlog.controller");
const router = express.Router();

router.delete("/:id", deleteBlog);

module.exports = router;
