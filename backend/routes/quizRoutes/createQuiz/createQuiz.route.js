const express = require("express");
const {
  createQuiz,
} = require("../../../controllers/quizControllers/createQuiz/createQuiz.controller");
const router = express.Router();

router.post("/", createQuiz);

module.exports = router;
