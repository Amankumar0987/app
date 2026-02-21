import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../services/api";

interface Question {
  question: string;
  options: string[];
  correctAnswer: number;
}

interface Quiz {
  _id: string;
  title: string;
  questions: Question[];
}

const AttemptQuiz = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const [answers, setAnswers] = useState<number[]>([]);
  const [score, setScore] = useState<number | null>(null);

  useEffect(() => {
    const fetchQuiz = async () => {
      const res = await API.get(`/quizzes/${id}`);
      setQuiz(res.data);
    };

    fetchQuiz();
  }, [id]);

  const handleSelect = (qIndex: number, optionIndex: number) => {
    const newAnswers = [...answers];
    newAnswers[qIndex] = optionIndex;
    setAnswers(newAnswers);
  };

  const handleSubmit = () => {
    if (!quiz) return;

    let calculatedScore = 0;

    quiz.questions.forEach((q, index) => {
      if (answers[index] === q.correctAnswer) {
        calculatedScore++;
      }
    });

    setScore(calculatedScore);
  };

  // ✅ Loading screen outside function
  if (!quiz)
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-indigo-500 to-purple-600 text-white text-2xl">
        Loading...
      </div>
    );

  return (
    <div className="min-h-screen bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 p-6">
      <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-2xl p-8">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">
          {quiz.title} 🧠
        </h2>

        {quiz.questions.map((q, qIndex) => (
          <div key={qIndex} className="mb-6 p-4 bg-gray-50 rounded-lg shadow">
            <h4 className="text-lg font-semibold mb-4 text-gray-700">
              {qIndex + 1}. {q.question}
            </h4>

            {q.options.map((opt, optIndex) => (
              <label
                key={optIndex}
                className="flex items-center mb-2 cursor-pointer hover:bg-indigo-100 p-2 rounded transition"
              >
                <input
                  type="radio"
                  name={`question-${qIndex}`}
                  className="mr-2"
                  onChange={() => handleSelect(qIndex, optIndex)}
                />
                {opt}
              </label>
            ))}
          </div>
        ))}

        <button
          onClick={handleSubmit}
          className="w-full bg-gradient-to-r from-indigo-500 to-purple-500 text-white py-3 rounded-lg font-semibold hover:scale-105 transition duration-300 mb-4"
        >
          Submit Quiz 🚀
        </button>

        {score !== null && (
          <div className="text-center mt-6 p-4 bg-green-100 rounded-lg shadow">
            <h3 className="text-2xl font-bold text-green-700">
              🎉 Your Score: {score} / {quiz.questions.length}
            </h3>
          </div>
        )}

        <button
          onClick={() => navigate("/dashboard")}
          className="w-full mt-4 bg-gray-800 text-white py-2 rounded-lg hover:bg-gray-700 transition"
        >
          ⬅ Back to Dashboard
        </button>
      </div>
    </div>
  );
};

export default AttemptQuiz;