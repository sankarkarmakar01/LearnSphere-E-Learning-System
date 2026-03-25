const express = require("express");
const {
  getAllQuizzes,
} = require("../../../controllers/quizControllers/getAllQuizzes/getAllQuizzes.controller");
const router = express.Router();

router.get("/", getAllQuizzes);

module.exports = router;
