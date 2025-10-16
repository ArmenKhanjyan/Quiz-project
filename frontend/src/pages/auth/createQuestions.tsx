import { Link, useParams } from "react-router-dom"
import type { IAnswers, IQuestions } from "../../types";
import React, { useState } from "react";
import { Axios } from "../../helper/axios";



type Question = Omit<IQuestions, 'id'>;

export const CreateQuestion = () => {
  const { id } = useParams();



  const [question, setQuestion] = useState<Question>({
    text: "",
    answers: [],
    correct: 0
  });

  const addAnswer = () => {
    const newAnswer: IAnswers = {
      id: Date.now(),
      text: "",
      correct: 0
    }
    setQuestion({ ...question, answers: [...question.answers, newAnswer] })
  }

  const handleAnswerCount = (e: React.ChangeEvent<HTMLInputElement>, id: number) => {
    const updatedAnswers = question.answers.map(ans =>
      ans.id === id ? { ...ans, text: e.target.value } : ans
    )
    setQuestion({ ...question, answers: updatedAnswers })
  }

  const handleCorrectAnswers = (id: number) => {
    const updatedAnswers = question.answers.map(ans =>
      ans.id === id ? { ...ans, correct: 1 } : { ...ans, correct: 0 }
    )
    setQuestion({ ...question, answers: updatedAnswers })
  }

  const handleSave = () => {
    Axios.post(`/quiz/${id}/question`, question)
      .then(() => {
        setQuestion({
          text: "",
          answers: [],
          correct: 0
        })
      })

  }


  return (
    <div className="min-h-screen flex flex-col items-center justify-start text-white relative overflow-hidden p-10 bg-black">

      {/* Moving colorful gradient background */}
      <div className="absolute inset-0 bg-[linear-gradient(270deg,_#ff5f6d,_#ffc371,_#42e695,_#3bb2b8)] bg-[length:400%_400%] animate-movingGradient opacity-40"></div>

      {/* Floating orbs */}
      <div className="absolute top-10 left-20 w-72 h-72 bg-pink-400/30 rounded-full blur-3xl animate-pulse-slow"></div>
      <div className="absolute bottom-20 right-24 w-96 h-96 bg-blue-400/20 rounded-full blur-3xl animate-ping-slow"></div>
      <div className="absolute top-1/2 left-1/3 w-60 h-60 bg-purple-400/20 rounded-full blur-3xl animate-pulse-slower"></div>

      {/* Card */}
      <div className="relative bg-white/10 backdrop-blur-xl border border-white/20 p-10 rounded-3xl shadow-2xl w-full max-w-2xl transition-all duration-500 hover:scale-105">
        <h2 className="text-3xl font-extrabold mb-6 text-center bg-gradient-to-r from-pink-400 via-purple-400 to-blue-400 text-transparent bg-clip-text animate-gradient">
          ✨ Create Question ✨
        </h2>
 
        <div className="flex flex-col space-y-4">
          <input
            placeholder="Enter question text"
            value={question.text}
            onChange={(e) => setQuestion({ ...question, text: e.target.value })}
            className="px-4 py-3 rounded-xl bg-white/50 placeholder-gray-200 text-gray-900 focus:ring-2 focus:ring-pink-400 border border-white/20 outline-none transition-all duration-300"
          />


          <div className="flex gap-4">
            <button
              onClick={addAnswer}
              type="button"
              className="px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-pink-600 hover:to-purple-600 rounded-xl font-semibold shadow-md hover:shadow-pink-400/40 transition-all duration-300"
            >
              Add Option
            </button>
            <button
              onClick={handleSave}
              type="button"
              className="px-4 py-2 bg-gradient-to-r from-green-400 to-blue-400 hover:from-blue-500 hover:to-green-500 rounded-xl font-semibold shadow-md hover:shadow-green-400/40 transition-all duration-300"
            >
              Save Question
            </button>
          </div>

          <div className="flex flex-col gap-3 mt-4">
            {question.answers.map(item => (
              <div key={item.id} className="flex items-center gap-3">
                <input
                  type="radio"
                  name="correctAnswer"
                  onChange={() => handleCorrectAnswers(item.id)}
                  className="w-5 h-5 accent-pink-400"
                />
                <input
                  value={item.text}
                  placeholder="Enter answer text"
                  onChange={(e) => handleAnswerCount(e, item.id)}
                  className="flex-1 px-3 py-2 rounded-xl bg-white/50 text-gray-900 placeholder-gray-400 border border-white/20 focus:ring-2 focus:ring-purple-400 outline-none transition-all duration-300"
                />
              </div>
            ))}
          </div>
        </div>
        <Link
        to="/quiz"
      >  go quiz page</Link>   
      </div>

      {/* Animations */}
      <style>
        {`
          @keyframes movingGradient {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
          }
          .animate-movingGradient {
            animation: movingGradient 15s ease infinite;
          }
          .animate-gradient {
            background-size: 200% 200%;
            animation: movingGradient 8s ease infinite;
          }
          .animate-ping-slow {
            animation: ping 6s cubic-bezier(0,0,0.2,1) infinite;
          }
          .animate-pulse-slow {
            animation: pulse 5s ease-in-out infinite;
          }
          .animate-pulse-slower {
            animation: pulse 7s ease-in-out infinite;
          }
        `}

      </style>

    </div>
  );
};