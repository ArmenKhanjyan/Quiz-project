import { useEffect, useState } from "react"
import { Link, Outlet } from "react-router-dom"
import { Axios } from "../../helper/axios"
import type { IQuiz } from "../../types"




export const Quiz = () => {
  const [quizes, setQuizes] = useState<IQuiz[]>([])
  useEffect(() => {
    Axios.get<{ quizes: IQuiz[] }>("/quiz").then((res) => setQuizes(res.data.quizes))
  }, [])

  return (
    <div className="min-h-screen relative bg-gradient-to-br from-gray-900 via-indigo-900 to-black flex flex-col items-center justify-start p-10 overflow-hidden">

  {/* Glowing background orbs */}
  <div className="absolute top-20 left-10 w-72 h-72 bg-purple-600/20 rounded-full blur-3xl animate-pulse-slow"></div>
  <div className="absolute bottom-24 right-20 w-96 h-96 bg-pink-500/20 rounded-full blur-3xl animate-ping-slow"></div>

  {/* Title */}
  <h1 className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-purple-500 to-blue-400 mb-14 drop-shadow-[0_0_15px_rgba(255,0,255,0.5)] animate-gradient">
    ⚡ Your Quizzes⚡
  </h1>

  {/* Create / Delete Section */}
  <div className="flex gap-6 mb-10">
    <Link
      to="/createQuiz"
      className="inline-block bg-gradient-to-r from-pink-600 via-purple-700 to-indigo-600 py-2 px-5 rounded-full font-bold text-white shadow-lg hover:shadow-pink-400/40 hover:scale-105 transform transition-all duration-500 animate-glow"
    >
      ➕ Start Creating
    </Link>

    <Link
      to="/deleteQuiz"
      className="inline-block bg-red-600 hover:bg-red-700 py-2 px-5 rounded-full font-bold text-white shadow-lg hover:shadow-red-400/40 hover:scale-105 transform transition-all duration-500 animate-glow"
    >
      🗑 Delete Quiz
    </Link>
  </div>

  {/* Quiz List */}
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 w-full max-w-6xl">
    {quizes.map((item) => (
      <div
        key={item.id}
        className="relative bg-gradient-to-br from-gray-800 via-indigo-800 to-gray-900 rounded-3xl shadow-2xl border border-white/10 p-6 transform transition duration-500 hover:scale-105 hover:shadow-pink-400/40 group overflow-hidden"
      >
        {/* Light glow on hover */}
        <div className="absolute inset-0 bg-gradient-to-br from-pink-600/10 via-purple-700/10 to-blue-800/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700 blur-xl"></div>

        {/* Content */}
        <div className="relative z-10">
          <h3 className="text-xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-pink-300 to-purple-400 mb-2">
            {item.name}
          </h3>
          <p className="text-gray-300 mb-4">{item.description}</p>
          <Link
            to={`/questions/${item.id}`}
            className="inline-block bg-gradient-to-r from-pink-500 to-purple-600 hover:scale-105 transform transition-all duration-300 text-white font-bold py-1.5 px-4 rounded-full shadow-lg hover:shadow-pink-400/50"
          >
            🚀 Go Questions
          </Link>
        </div>

        {/* Animated glow blob */}
        <div className="absolute -bottom-16 left-1/2 transform -translate-x-1/2 w-36 h-36 bg-pink-400/30 rounded-full blur-3xl group-hover:translate-y-8 transition-transform duration-700"></div>
      </div>
    ))}
  </div>

  <Link
    to="/profile"
    className="mt-10 relative z-10 inline-block bg-gradient-to-r from-purple-600 to-pink-600 hover:scale-105 transform transition-all duration-300 text-white font-bold py-2 px-6 rounded-full shadow-xl hover:shadow-purple-300/40"
  >
    ⬅ Go Back Profile
  </Link>

  <Outlet />

  {/* Animation Styles */}
  <style>
    {`
      @keyframes gradient {
        0%, 100% { background-position: 0% 50%; }
        50% { background-position: 100% 50%; }
      }
      .animate-gradient {
        background-size: 200% 200%;
        animation: gradient 6s ease infinite;
      }
      .animate-ping-slow {
        animation: ping 5s cubic-bezier(0, 0, 0.2, 1) infinite;
      }
      .animate-pulse-slow {
        animation: pulse 6s ease-in-out infinite;
      }
      @keyframes glow {
        0% { box-shadow: 0 0 8px rgba(255, 100, 200, 0.5); }
        50% { box-shadow: 0 0 20px rgba(255, 150, 255, 0.8); }
        100% { box-shadow: 0 0 8px rgba(255, 100, 200, 0.5); }
      }
      .animate-glow {
        animation: glow 2.5s ease-in-out infinite;
      }
    `}
  </style>
</div>
  );
};