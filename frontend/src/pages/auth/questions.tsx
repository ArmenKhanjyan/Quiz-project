import { useEffect, useState } from "react"
import { Link, useNavigate, useParams } from "react-router-dom"
import { Axios } from "../../helper/axios"
import type { IQuiz } from "../../types"
import { useForm } from "react-hook-form"

export const Questions = () => {
    const { id } = useParams()
    const { handleSubmit, register } = useForm()
    const [question, setQuestions] = useState<IQuiz | null>(null)
    const navigate = useNavigate()

    useEffect(() => {
        Axios.get<{ quiz: IQuiz }>(`/quiz/${id}`).then((res) => setQuestions(res.data.quiz))
    }, [])
    
    const handleCheckbox = (data:any) => {
        
       const arr = []

       for(let key in data) {
          if(data[key]) {
              const[qId,aId] = key.split("_")
             arr.push({ question_id:+qId, answers_id:[+aId] })
          }
         
          
       }
       Axios.post(`/attempts/${id}/submit`,arr)
       .then((res) => {
        const attemptsID = res.data.attempt_id
        navigate(`/results/${attemptsID}`)
       })
       .catch((err) => console.log(err))
    }
  
 return (
  <div className="min-h-screen flex flex-col items-center justify-center text-white relative overflow-hidden p-10">
    
    {/* 🌌 Soft animated background */}
    <div className="absolute inset-0 bg-[linear-gradient(270deg,_#4b4266,_#5a4f80,_#4c6b8f,_#4b4266)] bg-[length:400%_400%] animate-movingGradient"></div>

    {/* 🌟 Subtle floating orbs */}
    <div className="absolute top-10 left-10 w-60 h-60 bg-pink-600/20 rounded-full blur-3xl animate-orbSlow"></div>
    <div className="absolute top-40 right-16 w-48 h-48 bg-blue-600/20 rounded-full blur-2xl animate-orbFast"></div>
    <div className="absolute bottom-16 left-1/3 w-64 h-64 bg-green-600/20 rounded-full blur-3xl animate-orbMedium"></div>

    {/* ✨ Content card */}
    <div className="relative bg-white/5 backdrop-blur-xl border border-white/10 p-10 rounded-3xl shadow-2xl max-w-3xl w-full transition-all duration-700 hover:scale-105 hover:shadow-purple-400/30">
      <h2 className="text-4xl font-extrabold mb-10 text-center bg-gradient-to-r from-purple-300 via-pink-400 to-blue-300 text-transparent bg-clip-text animate-gradient">
        ✨ Questions ✨
      </h2>

      <form onSubmit={handleSubmit(handleCheckbox)} className="space-y-10">
        {question?.questions &&
          question.questions.map((quest) => (
            <div
              key={quest.id}
              className="p-6 rounded-2xl bg-gradient-to-r from-purple-700/20 via-pink-700/10 to-blue-700/20 shadow-lg border border-white/10 hover:shadow-purple-400/20 transition-all duration-500"
            >
              <p className="text-xl font-semibold mb-4 text-white/80 drop-shadow-lg">
                {quest.text}
              </p>

              <div className="space-y-3">
                {quest?.answers &&
                  quest.answers.map((answ) => (
                    <label
                      key={answ.id}
                      className="flex items-center gap-3 cursor-pointer group"
                    >
                      <input
                        type="checkbox"
                        {...register(`${quest.id}_${answ.id}`)}
                        className="w-5 h-5 accent-pink-400 group-hover:scale-110 transition-transform duration-300"
                        value={answ.id}
                      />
                      <span className="text-white/70 group-hover:text-pink-300 transition-colors duration-300">
                        {answ.text}
                      </span>
                    </label>
                  ))}
              </div>
            </div>
          ))}

        <div className="flex justify-center mt-8">
          <button
            type="submit"
            className="bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 py-3 px-10 rounded-full font-bold text-white shadow-xl hover:shadow-purple-400/40 transition-all duration-500 hover:scale-105 animate-glowButton"
          >
            💾 Save Answers
          </button>
        </div>
      </form>
    </div>

    <Link
      to="/quiz"
      className="mt-10 relative z-10 inline-block bg-gradient-to-r from-purple-600 to-pink-600 hover:scale-105 transform transition-all duration-300 text-white font-bold py-2 px-6 rounded-full shadow-xl hover:shadow-purple-300/40"
    >
      ⬅ Go Back
    </Link>

    {/* 🌈 Animations */}
    <style>
      {`
        @keyframes movingGradient {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .animate-movingGradient {
          animation: movingGradient 12s ease infinite;
        }

        @keyframes gradient {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        .animate-gradient {
          background-size: 200% 200%;
          animation: gradient 6s ease infinite;
        }

        @keyframes orbSlow {
          0%, 100% { transform: translateY(0px); opacity: 0.3; }
          50% { transform: translateY(15px); opacity: 0.5; }
        }
        .animate-orbSlow {
          animation: orbSlow 8s ease-in-out infinite;
        }

        @keyframes orbFast {
          0%, 100% { transform: translateY(0px); opacity: 0.3; }
          50% { transform: translateY(-20px); opacity: 0.5; }
        }
        .animate-orbFast {
          animation: orbFast 6s ease-in-out infinite;
        }

        @keyframes orbMedium {
          0%, 100% { transform: translateX(0px); opacity: 0.3; }
          50% { transform: translateX(15px); opacity: 0.5; }
        }
        .animate-orbMedium {
          animation: orbMedium 7s ease-in-out infinite;
        }

        @keyframes glowButton {
          0% { box-shadow: 0 0 8px rgba(200,200,255,0.5); }
          50% { box-shadow: 0 0 20px rgba(255,200,255,0.7); }
          100% { box-shadow: 0 0 8px rgba(200,200,255,0.5); }
        }
        .animate-glowButton {
          animation: glowButton 2s ease-in-out infinite;
        }
      `}
    </style>
  </div>
);
}