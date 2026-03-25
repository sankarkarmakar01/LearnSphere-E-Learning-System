const express = require("express");
const {
  createBlog,
} = require("../../../controllers/blogControllers/createBlog/createBlog.controller");
const router = express.Router();

router.post("/", createBlog);

module.exports = router;
