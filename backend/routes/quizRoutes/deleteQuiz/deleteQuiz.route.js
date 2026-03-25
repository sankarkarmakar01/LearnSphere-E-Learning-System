const express = require("express");
const {
  deleteQuiz,
} = require("../../../controllers/quizControllers/deleteQuiz/deleteQuiz.controller");
const router = express.Router();

router.delete("/:id", deleteQuiz);

module.exports = router;
