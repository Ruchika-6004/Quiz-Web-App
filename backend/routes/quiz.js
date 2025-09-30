import express from "express";
import db from "../db.js";
import { calculateScore } from "../controllers/quizController.js";

const router = express.Router();

// Fetch quiz questions
router.get("/questions", (req, res) => {
  db.all("SELECT id, question, options FROM questions", (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });

    const questions = rows.map((q) => ({
      id: q.id,
      question: q.question,
      options: JSON.parse(q.options),
    }));

    res.json({ questions });
  });
});

// Submit answers and calculate score
router.post("/submit", (req, res) => {
  const userAnswers = req.body.answers || {};

  db.all("SELECT * FROM questions", (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });

    const formattedQuestions = rows.map((q) => ({
      id: q.id,
      question: q.question,
      correct_answer: q.correct_answer,
    }));

    const result = calculateScore(formattedQuestions, userAnswers);
    res.json(result);
  });
});

export default router;
