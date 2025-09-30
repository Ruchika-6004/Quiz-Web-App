import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import QuizStart from "./components/QuizStart";
import Quiz from "./components/Quiz";
import Result from "./components/Result";

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-900 text-white font-sans">
        <Routes>
          {/* Main Routes */}
          <Route path="/" element={<QuizStart />} />
          <Route path="/quiz" element={<Quiz />} />
          <Route path="/result" element={<Result />} />

          {/* 404 - Not Found */}
          <Route
            path="*"
            element={
              <div className="flex flex-col items-center justify-center min-h-screen text-center px-4">
                <h1 className="text-5xl font-extrabold text-rose-500 mb-4">
                  404
                </h1>
                <p className="text-gray-400 mb-6">
                  Oops! The page you’re looking for doesn’t exist.
                </p>
                <a
                  href="/"
                  className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-lg shadow-lg hover:scale-105 transition"
                >
                  Go Back Home
                </a>
              </div>
            }
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
