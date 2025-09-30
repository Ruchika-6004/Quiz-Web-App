import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Quiz() {
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [currentIndex, setCurrentIndex] = useState(0);
  const [timeLeft, setTimeLeft] = useState(120);
  const [loading, setLoading] = useState(true);
  const [timeUp, setTimeUp] = useState(false);

  const navigate = useNavigate();

  // Fetch questions from backend
  useEffect(() => {
    axios
      .get("https://quiz-web-app-6hxy.onrender.com/api/quiz/questions")
      .then((res) => {
        setQuestions(res.data.questions);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching questions:", err);
        setLoading(false);
      });
  }, []);

  // Timer countdown
  useEffect(() => {
    if (timeLeft <= 0) {
      setTimeUp(true);
      return;
    }
    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 2000);

    return () => clearInterval(timer);
  }, [timeLeft]);

  // Auto submit when time is up
  useEffect(() => {
    if (timeUp) {
      handleSubmit();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timeUp]);

  const handleAnswer = (qid, option) => {
    setAnswers({ ...answers, [qid]: option });
  };

  const handleSubmit = async () => {
    try {
      const res = await axios.post(
        "https://quiz-web-app-6hxy.onrender.com/api/quiz/submit",
        {
          answers,
        }
      );
      navigate("/result", { state: { result: res.data } });
    } catch (err) {
      console.error("Error submitting quiz:", err);
    }
  };

  // Loader
  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-900 text-white">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-indigo-500"></div>
      </div>
    );
  }

  // No questions case
  if (!questions.length) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-900 text-white">
        <h2 className="text-2xl">No questions found </h2>
      </div>
    );
  }

  const question = questions[currentIndex];

  return (
    <div className="p-6 flex flex-col items-center min-h-screen bg-gray-900 text-white">
      {/* Timer + Progress */}
      <div className="flex justify-between w-full max-w-xl mb-6">
        <span>Time Left: {timeLeft}s</span>
        <span>
          Question {currentIndex + 1} / {questions.length}
        </span>
      </div>

      {/* Progress Bar */}
      <div className="w-full max-w-xl bg-gray-700 rounded-full h-2 mb-6">
        <div
          className="bg-indigo-500 h-2 rounded-full"
          style={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }}
        ></div>
      </div>

      {/* Question Box */}
      <div className="w-full max-w-xl bg-gray-800 p-6 rounded-lg shadow-md">
        <h2 className="text-xl font-bold mb-4">{question.question}</h2>
        <div className="space-y-3">
          {question.options.map((opt, i) => (
            <label
              key={i}
              className={`block p-3 rounded-lg cursor-pointer border ${
                answers[question.id] === opt
                  ? "bg-indigo-600 border-indigo-400"
                  : "bg-gray-700 border-gray-600 hover:bg-gray-600"
              }`}
            >
              <input
                type="radio"
                name={`q-${question.id}`}
                value={opt}
                checked={answers[question.id] === opt}
                onChange={() => handleAnswer(question.id, opt)}
                className="hidden"
              />
              {opt}
            </label>
          ))}
        </div>
      </div>

      {/* Navigation Buttons */}
      <div className="flex gap-4 mt-6">
        <button
          onClick={() => setCurrentIndex((prev) => Math.max(prev - 1, 0))}
          disabled={currentIndex === 0}
          className="px-6 py-3 bg-gray-700 rounded-lg hover:bg-gray-600 disabled:opacity-50"
        >
          Prev
        </button>

        {currentIndex < questions.length - 1 ? (
          <button
            onClick={() => setCurrentIndex((prev) => prev + 1)}
            className="px-6 py-3 bg-indigo-600 rounded-lg hover:bg-indigo-700"
          >
            Next
          </button>
        ) : (
          <button
            onClick={handleSubmit}
            className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-lg hover:scale-105 transition"
          >
            Submit
          </button>
        )}
      </div>
    </div>
  );
}

export default Quiz;
