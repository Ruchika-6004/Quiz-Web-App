export function calculateScore(questions, userAnswers) {
  let score = 0;
  const results = questions.map((q) => {
    const userAnswer = userAnswers[q.id];
    const isCorrect = userAnswer === q.correct_answer;
    if (isCorrect) score++;
    return {
      id: q.id,
      question: q.question,
      correct_answer: q.correct_answer,
      user_answer: userAnswer,
      isCorrect,
    };
  });

  return { score, results };
}
