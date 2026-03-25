const express = require("express");
const {
  getAllBlogs,
} = require("../../../controllers/blogControllers/getAllBlogs/getAllBlogs.controller");
const router = express.Router();

router.get("/", getAllBlogs);

module.exports = router;
