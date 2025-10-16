import { useEffect, useState } from "react"
import { Axios } from "../../helper/axios"
import { Link, useParams } from "react-router-dom"
import type { IRes } from "../../types"

export const Results = () => {
  const { id } = useParams()
  const [res, setRes] = useState<IRes>()

  useEffect(() => {
    Axios.get<{ found: IRes }>(`/attempts/${id}`)
      .then((response) => setRes(response.data.found))
      .catch((err) => console.log(err))
  }, [])

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-black text-white p-10 relative overflow-hidden">

      {/* Twinkling colorful light orbs (like Christmas lights) */}
      <div className="absolute top-10 left-10 w-60 h-60 bg-pink-500/40 rounded-full blur-3xl animate-twinkle delay-[0s]"></div>
      <div className="absolute bottom-20 right-10 w-72 h-72 bg-blue-500/30 rounded-full blur-3xl animate-twinkle delay-[1s]"></div>
      <div className="absolute top-1/3 right-1/4 w-64 h-64 bg-green-500/30 rounded-full blur-3xl animate-twinkle delay-[2s]"></div>
      <div className="absolute bottom-10 left-1/3 w-80 h-80 bg-yellow-500/30 rounded-full blur-3xl animate-twinkle delay-[3s]"></div>
      {/* Results card */}
      <div className="relative bg-white/10 backdrop-blur-2xl border border-white/20 p-12 rounded-3xl shadow-[0_0_40px_rgba(255,255,255,0.2)] max-w-md w-full text-center transition-all duration-700 hover:scale-105 hover:shadow-[0_0_60px_rgba(255,255,255,0.4)]">
        <h2 className="text-5xl font-extrabold mb-8 bg-gradient-to-r from-pink-400 via-purple-400 to-blue-400 text-transparent bg-clip-text animate-rainbow">
          🎉 Quiz Results 🎉
        </h2>

        <p className="text-xl mb-4 text-gray-200 drop-shadow-md animate-fade-in">
          Your score is:
        </p>

        <h3 className="text-6xl font-bold text-white animate-glow-text drop-shadow-lg">
          {`${res?.AllScore}/${res?.TrueScore || 0}`}
        </h3>
               <div>
                      <Link
          to="/profile"
          className="mt-10 inline-block bg-gradient-to-r from-pink-500 via-purple-600 to-blue-500 hover:scale-110 transform transition-all duration-500 text-white font-bold py-3 px-8 rounded-full shadow-[0_0_25px_rgba(255,100,255,0.6)] hover:shadow-[0_0_45px_rgba(255,150,255,0.9)] animate-glow-btn"
        >
          🔙 Back to Profile
        </Link>
       </div>
      </div>
      {/* Animation styles */}
      <style>
        {`
        /* Christmas-like twinkle animation */
        @keyframes twinkle {
          0%, 100% { opacity: 0.2; transform: scale(0.9); }
          50% { opacity: 1; transform: scale(1.1); }
        }
        .animate-twinkle {
          animation: twinkle 4s ease-in-out infinite;
        }

        /* Rainbow gradient text */
        @keyframes rainbow {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .animate-rainbow {
          background-size: 200% 200%;
          animation: rainbow 6s linear infinite;
        }

        /* Glow text effect */
        @keyframes glow-text {
          0% { text-shadow: 0 0 10px #ff0077, 0 0 20px #ff66cc, 0 0 30px #ff99ff; color: #fff; }
          50% { text-shadow: 0 0 25px #00ffff, 0 0 45px #66ffff, 0 0 60px #99ffff; color: #fefefe; }
          100% { text-shadow: 0 0 10px #ff0077, 0 0 20px #ff66cc, 0 0 30px #ff99ff; color: #fff; }
        }
        .animate-glow-text {
          animation: glow-text 3s ease-in-out infinite;
        }

        /* Subtle fade for text */
        @keyframes fade-in {
          0% { opacity: 0; transform: translateY(10px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 2s ease-in-out;
        }

        /* Button glow pulse */
        @keyframes glow-btn {
          0%, 100% { box-shadow: 0 0 15px rgba(255,100,255,0.4); }
          50% { box-shadow: 0 0 35px rgba(255,150,255,0.8); }
        }
        .animate-glow-btn {
          animation: glow-btn 3s ease-in-out infinite;
        }

        /* Delay utility for staggered twinkle */
        .delay-[0s] { animation-delay: 0s; }
        .delay-[1s] { animation-delay: 1s; }
        .delay-[2s] { animation-delay: 2s; }
        .delay-[3s] { animation-delay: 3s; }
      `}
      </style>
    </div>
  );
}