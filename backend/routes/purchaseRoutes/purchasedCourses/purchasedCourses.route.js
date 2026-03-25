const express = require("express");
const {
  purchasedCoursesController,
} = require("../../../controllers/purchaseControllers/purchasedCourses/purchasedCourses.controller");
const router = express.Router();

router.get("/purchased-courses", purchasedCoursesController);

module.exports = router;
