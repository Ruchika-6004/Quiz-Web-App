import { useNavigate } from "react-router-dom";

function QuizStart() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900 text-white p-6">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-5xl font-extrabold bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent mb-4 drop-shadow-lg">
          Welcome To Quiz Platform 
        </h1>
        <p className="text-gray-400 text-lg">
          Test your knowledge and challenge yourself!
        </p>
      </div>

      {/* Start Button */}
      <button
        onClick={() => navigate("/quiz")}
        className="py-3 px-10 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 
                   shadow-lg hover:scale-110 active:scale-95 
                   transition-transform duration-200 font-semibold text-lg"
      >
        Start Quiz
      </button>

      {/* Footer Note */}
      <p className="mt-8 text-gray-500 text-sm">
        You’ll have limited time to complete the quiz. Good luck!
      </p>
    </div>
  );
}

export default QuizStart;
