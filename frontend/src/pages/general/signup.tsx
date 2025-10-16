import { useForm, type SubmitHandler } from "react-hook-form"
import type { IUser } from "../../types"
import { Axios } from "../../helper/axios"
import { Link, useNavigate } from "react-router-dom"

export const Signup = () => {

    const { handleSubmit, register, formState: { errors }, reset } = useForm<IUser>()
    const navigate = useNavigate()

    const handleSignup: SubmitHandler<IUser> = async(data) => {
      await Axios.post("/auth/signup",data)
       .then(() => navigate("/login"))
      reset()
    }
   return (
    <div className="chameleon-bg min-h-screen flex items-center justify-center p-6">
      <div className="max-w-md w-full bg-white/60 backdrop-blur-md rounded-2xl p-8 shadow-xl glow border border-white/30 transition-transform transform hover:scale-[1.02]">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-6">Signup</h2>

        <form onSubmit={handleSubmit(handleSignup)} className="space-y-5">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
              Name
            </label>
            <input
              id="name"
              type="text"
              placeholder="Enter your name"
              {...register("name", { required: "Please fill your name" })}
              className={`w-full px-4 py-2 rounded-lg border focus:outline-none focus:ring-2 focus:ring-indigo-400 transition ${
                errors.name ? "border-red-400" : "border-gray-200"
              }`}
            />
            {errors.name && <p className="text-xs text-red-600 mt-1">{errors.name.message}</p>}
          </div>

          <div>
            <label htmlFor="surname" className="block text-sm font-medium text-gray-700 mb-1">
              Surname
            </label>
            <input
              id="surname"
              type="text"
              placeholder="Enter your surname"
              {...register("surname", { required: "Please fill your surname" })}
              className={`w-full px-4 py-2 rounded-lg border focus:outline-none focus:ring-2 focus:ring-indigo-400 transition ${
                errors.surname ? "border-red-400" : "border-gray-200"
              }`}
            />
            {errors.surname && (
              <p className="text-xs text-red-600 mt-1">{errors.surname.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="login" className="block text-sm font-medium text-gray-700 mb-1">
              Login
            </label>
            <input
              id="login"
              type="text"
              placeholder="Enter your login"
              {...register("login", { required: "Please fill your login" })}
              className={`w-full px-4 py-2 rounded-lg border focus:outline-none focus:ring-2 focus:ring-indigo-400 transition ${
                errors.login ? "border-red-400" : "border-gray-200"
              }`}
            />
            {errors.login && <p className="text-xs text-red-600 mt-1">{errors.login.message}</p>}
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
              Password
            </label>
            <input
              id="password"
              type="password"
              autoComplete="new-password"
              placeholder="Enter your password"
              {...register("password", { required: "Please fill your password" })}
              className={`w-full px-4 py-2 rounded-lg border focus:outline-none focus:ring-2 focus:ring-indigo-400 transition ${
                errors.password ? "border-red-400" : "border-gray-200"
              }`}
            />
            {errors.password && (
              <p className="text-xs text-red-600 mt-1">{errors.password.message}</p>
            )}
          </div>

          <button
            type="submit"
            className="w-full py-2 rounded-lg font-semibold text-white bg-gradient-to-r from-indigo-600 via-emerald-500 to-pink-500 hover:scale-105 transform transition-all"
          >
            Save
          </button>
          <Link to="/login" className=" p-1 rounded-lg font-semibold text-white bg-gradient-to-r from-pink-600 via-red-500 to-green-500 hover:scale-105 transform transition-all">
            go log in
          </Link>
        </form>
      </div>
    </div>
  )
}