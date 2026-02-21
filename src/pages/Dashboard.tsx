import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

interface Quiz {
  _id: string;
  title: string;
}

const Dashboard = () => {
  const [quizzes, setQuizzes] = useState<Quiz[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchQuizzes = async () => {
      const res = await API.get("/quizzes");
      setQuizzes(res.data);
    };

    fetchQuizzes();
  }, []);

  return (
  <div className="min-h-screen bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-600 p-8">
    
    <h2 className="text-4xl font-bold text-white text-center mb-8">
      Quiz Dashboard 🚀
    </h2>

    <div className="flex justify-center mb-8">
      <button
        onClick={() => navigate("/create")}
        className="bg-white text-indigo-600 font-semibold px-6 py-3 rounded-lg shadow-lg hover:scale-105 transition duration-300"
      >
        ➕ Create Quiz
      </button>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {quizzes.map((quiz) => (
        <div
          key={quiz._id}
          className="bg-white p-6 rounded-2xl shadow-xl hover:shadow-2xl transition duration-300"
        >
          <h3 className="text-xl font-semibold text-gray-800 mb-4">
            {quiz.title}
          </h3>

          <button
            onClick={() => navigate(`/quiz/${quiz._id}`)}
            className="w-full bg-gradient-to-r from-indigo-500 to-purple-500 text-white py-2 rounded-lg hover:scale-105 transition duration-300"
          >
            Start Quiz 🎯
          </button>
        </div>
      ))}
    </div>

  </div>
);
};

export default Dashboard;
