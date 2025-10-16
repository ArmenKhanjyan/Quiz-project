import { useEffect, useState } from "react";
import { Axios } from "../../helper/axios"
import type { IUser } from "../../types";
import { Link, Outlet } from "react-router-dom";

export const Profile = () => {
 
   const [account,setAccount] = useState<IUser>()

  useEffect(() => {
    Axios.get("/auth/user")
      .then(res => setAccount(res.data))
     
  }, []);
 return (
  <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-purple-900 to-black text-white relative overflow-hidden">

    {/* Animated glowing orbs */}
    <div className="absolute top-10 left-10 w-64 h-64 bg-pink-500/20 rounded-full blur-3xl animate-ping-slow"></div>
    <div className="absolute bottom-20 right-20 w-80 h-80 bg-indigo-500/20 rounded-full blur-3xl animate-pulse-slow"></div>
    <div className="absolute top-1/2 left-1/3 w-96 h-96 bg-blue-500/10 rounded-full blur-[120px] animate-glow-slow"></div>

    {/* Profile Card */}
    <div className="relative bg-gradient-to-br from-white/10 via-purple-900/30 to-pink-800/10 backdrop-blur-2xl border border-white/20 p-12 rounded-3xl shadow-[0_0_40px_rgba(255,0,255,0.3)] text-center max-w-md w-full transform transition-all duration-700 hover:scale-105 hover:shadow-[0_0_60px_rgba(255,100,255,0.5)]">

      <h2 className="text-5xl font-extrabold mb-8 bg-gradient-to-r from-pink-400 via-purple-500 to-blue-400 text-transparent bg-clip-text animate-gradient">
        🌟 Profile 🌟
      </h2>

      {account && (
        <p className="text-lg mb-10 text-gray-200 leading-relaxed drop-shadow-md">
          👋 Hello <span className="font-semibold text-pink-400">{account.name} {account.surname}</span>,
          <br />
          Are you ready to start your test?
        </p>
      )}

      <div className="flex justify-center gap-8">
        <Link
          to="/quiz"
          className="px-8 py-3 bg-gradient-to-r from-green-400 to-emerald-600 rounded-xl font-bold text-white shadow-[0_0_25px_rgba(0,255,100,0.6)] hover:shadow-[0_0_40px_rgba(0,255,150,0.9)] transition-all duration-500 hover:scale-110"
        >
          ✅ Yes, I’m Ready
        </Link>
        <Link
          to="/login"
          className="px-8 py-3 bg-gradient-to-r from-red-500 to-pink-600 rounded-xl font-bold text-white shadow-[0_0_25px_rgba(255,0,100,0.6)] hover:shadow-[0_0_40px_rgba(255,100,150,0.9)] transition-all duration-500 hover:scale-110"
        >
          ❌ Go Back
        </Link>
      </div>
    </div>

    <Outlet />

    {/* Custom Animations */}
    <style>
      {`
        @keyframes gradient {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        .animate-gradient {
          background-size: 200% 200%;
          animation: gradient 5s ease infinite;
        }
        .animate-ping-slow {
          animation: ping 5s cubic-bezier(0, 0, 0.2, 1) infinite;
        }
        .animate-pulse-slow {
          animation: pulse 6s ease-in-out infinite;
        }
        @keyframes glow {
          0% { opacity: 0.5; }
          50% { opacity: 1; }
          100% { opacity: 0.5; }
        }
        .animate-glow-slow {
          animation: glow 6s ease-in-out infinite;
        }
      `}
    </style>
  </div>
);
}