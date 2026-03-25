const Quiz = require("../../../models/quizModel/Quiz.model");

exports.createQuiz = async (req, res) => {
  const quiz = new Quiz({
    instructor: req.body.instructor,
    question: req.body.question,
    options: {
      a: req.body.a,
      b: req.body.b,
      c: req.body.c,
      d: req.body.d,
    },
    correctAnswer: req.body.correctAnswer,
  });
  try {
    const newQuiz = await quiz.save();
    res.status(201).json(newQuiz);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};
