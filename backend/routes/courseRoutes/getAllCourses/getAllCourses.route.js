const express = require("express");
const {
  getAllCourses,
} = require("../../../controllers/courseControllers/getAllCourses/getAllCourses.controller");
const router = express.Router();

router.get("/courses", getAllCourses);

module.exports = router;
