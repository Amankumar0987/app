import { useState } from "react";
import API from "../services/api";

const CreateQuiz = () => {
  const [title, setTitle] = useState("");
  const [question, setQuestion] = useState("");
  const [options, setOptions] = useState(["", "", "", ""]);
  const [correctAnswer, setCorrectAnswer] = useState(0);

  const handleSubmit = async () => {
    try {
      await API.post(
        "/quizzes",
        {
          title,
          questions: [
            {
              question,
              options,
              correctAnswer,
            },
          ],
        },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      alert("Quiz Created Successfully");
    } catch (error: any) {
  console.log(error.response?.data);
  alert(error.response?.data?.message || "Error");
}
  };

   return (
   <div className="min-h-screen bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-600 flex items-center justify-center p-6">
    
    <div className="bg-white p-8 rounded-2xl shadow-2xl w-full max-w-2xl">
      
      <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">
        Create Quiz ✨
      </h2>

      <input
        placeholder="Quiz Title"
        className="w-full p-3 mb-4 border rounded-lg focus:ring-2 focus:ring-indigo-400 outline-none"
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        placeholder="Question"
        className="w-full p-3 mb-4 border rounded-lg focus:ring-2 focus:ring-indigo-400 outline-none"
        onChange={(e) => setQuestion(e.target.value)}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        {options.map((_, index) => (
          <input
            key={index}
            placeholder={`Option ${index + 1}`}
            className="p-3 border rounded-lg focus:ring-2 focus:ring-indigo-400 outline-none"
            onChange={(e) => {
              const newOptions = [...options];
              newOptions[index] = e.target.value;
              setOptions(newOptions);
            }}
          />
        ))}
      </div>

      <input
        type="number"
        placeholder="Correct Option Index (0-3)"
        className="w-full p-3 mb-6 border rounded-lg focus:ring-2 focus:ring-indigo-400 outline-none"
        onChange={(e) => setCorrectAnswer(Number(e.target.value))}
      />

      <button
        onClick={handleSubmit}
        className="w-full bg-gradient-to-r from-indigo-500 to-purple-500 text-white p-3 rounded-lg font-semibold hover:scale-105 transition duration-300"
      >
        Create Quiz 🚀
      </button>

    </div>
  </div>
 );
};
export default CreateQuiz;