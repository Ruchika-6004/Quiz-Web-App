import { useLocation, useNavigate } from "react-router-dom";

function Result() {
  const { state } = useLocation();
  const navigate = useNavigate();

  if (!state || !state.result) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-900 text-white p-6">
        <div className="bg-gray-800 p-6 rounded-lg shadow-md text-center">
          <h2 className="text-xl font-semibold mb-4">No results found</h2>
          <p className="text-gray-400">Please take the quiz first.</p>
          <button
            onClick={() => navigate("/")}
            className="mt-4 px-4 py-2 bg-indigo-600 rounded-lg hover:bg-indigo-700 transition"
          >
            Go to Start
          </button>
        </div>
      </div>
    );
  }

  const { score, results } = state.result;
  const total = results?.length || 0;
  const attempted = results.filter((q) => q.user_answer).length;
  const percent = total > 0 ? Math.round((score / total) * 100) : 0;
  const passThreshold = 60;
  const passed = percent >= passThreshold;

  return (
    <div className="p-6 flex flex-col items-center min-h-screen bg-gray-900 text-white">
      {/* Score Summary */}
      <h1 className="text-3xl font-bold mb-2">
        Your Score: {score} / {total}
      </h1>
      <p className="text-gray-400 mb-2">
        Attempted: {attempted} / {total}
      </p>
      <p className="text-gray-400 mb-6">Percentage: {percent}%</p>

      {/* Pass/Fail Badge */}
      <div
        className={`px-4 py-2 mb-6 rounded-full font-semibold ${
          passed ? "bg-emerald-600" : "bg-rose-600"
        }`}
      >
        {passed ? "Passed" : "Failed"}
      </div>

      {/* Detailed Results */}
      <div className="w-full max-w-xl space-y-3">
        {results.map((q, index) => (
          <div
            key={index}
            className={`p-4 rounded-lg ${
              q.isCorrect ? "bg-emerald-700" : "bg-rose-700"
            }`}
          >
            <p className="font-semibold">{q.question}</p>
            <p>
              Your Answer:{" "}
              <span
                className={q.isCorrect ? "text-emerald-300" : "text-rose-300"}
              >
                {q.user_answer || "No Answer"}
              </span>
            </p>
            {!q.isCorrect && (
              <p>
                Correct Answer:{" "}
                <span className="text-emerald-300">{q.correct_answer}</span>
              </p>
            )}
          </div>
        ))}
      </div>

      {/* Actions */}
      <div className="mt-8">
        <button
          onClick={() => navigate("/")}
          className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-lg hover:scale-105 transition"
        >
          Restart Quiz
        </button>
      </div>
    </div>
  );
}

export default Result;
