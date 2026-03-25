const express = require("express");
const {
  deleteCourse,
} = require("../../../controllers/courseControllers/deleteCourse/deleteCourse.controller");
const router = express.Router();

router.delete("/delete-course/:id", deleteCourse);

module.exports = router;
