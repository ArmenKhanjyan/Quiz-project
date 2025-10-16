import { useForm } from "react-hook-form"
import { Axios } from "../../helper/axios"
import { useNavigate } from "react-router-dom"


export const CreateQuiz = () => {
    const { handleSubmit, register, reset } = useForm()
    const navigate = useNavigate()
    

    const handleQuiz = (data:any) => { 
        Axios.post("/quiz",data)
         .then((res) => {
           const id = (res.data.id)
           navigate(`/createQuestions/${id}`)
         })
         .catch((err) => console.log(err))
        reset()
    }
    
return (
  <div className="min-h-screen flex flex-col items-center justify-center text-white relative overflow-hidden font-sans">
    {/* 🌌 Animated dark background gradient */}
    <div className="absolute inset-0 bg-[linear-gradient(270deg,_#1a1033,_#2a2a5a,_#3b1a4a,_#1a1033)] bg-[length:400%_400%] animate-bgMove"></div>

    {/* 🌑 Subtle glowing orbs */}
    <div className="absolute top-10 left-10 w-64 h-64 bg-indigo-900/15 rounded-full blur-3xl animate-orbSlow"></div>
    <div className="absolute bottom-10 right-10 w-80 h-80 bg-purple-900/15 rounded-full blur-3xl animate-orbFast"></div>

    {/* 📄 Form card with enhanced glassmorphism */}
    <div className="relative bg-black/10 backdrop-blur-2xl border border-white/10 p-8 rounded-3xl shadow-2xl w-full max-w-lg text-center transition-all duration-500 hover:shadow-purple-900/20">
      <h2 className="text-4xl font-bold mb-8 bg-gradient-to-r from-indigo-400 via-purple-400 to-gray-300 text-transparent bg-clip-text animate-textGlow">
        🌙 Create Your Quiz
      </h2>

      <form onSubmit={handleSubmit(handleQuiz)} className="flex flex-col gap-5">
        <div className="relative">
          <input
            type="text"
            placeholder="Quiz Name"
            id="name"
            {...register("name")}
            className="w-full px-5 py-3 rounded-lg bg-black/20 border border-white/10 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all duration-300"
          />
          <span className="absolute inset-y-0 right-4 flex items-center text-white/40">
            📝
          </span>
        </div>

        <div className="relative">
          <input
            type="text"
            placeholder="Quiz Description"
            id="description"
            {...register("description")}
            className="w-full px-5 py-3 rounded-lg bg-black/20 border border-white/10 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all duration-300"
          />
          <span className="absolute inset-y-0 right-4 flex items-center text-white/40">
            📜
          </span>
        </div>

        <button
          type="submit"
          className="relative bg-gradient-to-r from-indigo-700 via-purple-700 to-gray-700 py-3 px-8 rounded-full font-semibold text-white shadow-lg hover:scale-105 hover:shadow-xl transition-all duration-300 animate-btnGlow overflow-hidden"
        >
          <span className="relative z-10">💾 Save Quiz</span>
          <span className="absolute inset-0 bg-gradient-to-r from-indigo-800 via-purple-800 to-gray-800 opacity-0 hover:opacity-100 transition-opacity duration-300"></span>
        </button>
      </form>
    </div>

    {/* ✨ Animation styles */}
    <style>
      {`
        @keyframes bgMove {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .animate-bgMove {
          animation: bgMove 18s ease infinite;
        }

        @keyframes orbSlow {
          0%, 100% { transform: translateY(0) scale(1); opacity: 0.2; }
          50% { transform: translateY(8px) scale(1.03); opacity: 0.4; }
        }
        .animate-orbSlow {
          animation: orbSlow 12s ease-in-out infinite;
        }

        @keyframes orbFast {
          0%, 100% { transform: translateY(0) scale(1); opacity: 0.15; }
          50% { transform: translateY(-8px) scale(1.03); opacity: 0.3; }
        }
        .animate-orbFast {
          animation: orbFast 9s ease-in-out infinite;
        }

        @keyframes textGlow {
          0%, 100% { text-shadow: 0 0 8px rgba(150, 150, 255, 0.4); }
          50% { text-shadow: 0 0 18px rgba(150, 150, 255, 0.7); }
        }
        .animate-textGlow {
          animation: textGlow 5s ease-in-out infinite;
        }

        @keyframes btnGlow {
          0%, 100% { box-shadow: 0 0 10px rgba(150, 150, 255, 0.3); }
          50% { box-shadow: 0 0 18px rgba(150, 150, 255, 0.6); }
        }
        .animate-btnGlow {
          animation: btnGlow 3.5s ease-in-out infinite;
        }

        /* Responsive adjustments */
        @media (max-width: 640px) {
          .max-w-lg {
            max-width: 90%;
          }
          .text-4xl {
            font-size: 2rem;
          }
          .p-8 {
            padding: 1.5rem;
          }
        }
      `}
    </style>
  </div>
);
}