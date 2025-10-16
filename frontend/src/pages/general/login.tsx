import { useForm, type SubmitHandler } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom"
import type { IUser } from "../../types";
import { Axios } from "../../helper/axios";

export const Login = () => {
    const navigate = useNavigate()
    const { handleSubmit, register, formState: { errors }, reset } = useForm<IUser>()

    const handleLogin: SubmitHandler<IUser> = async (data) => {
        await Axios.post("/auth/login", data)
            .then(() => navigate("/profile"))
        reset()
    }

    return (
        <div className="min-h-screen flex items-center justify-center p-6 bg-gray-100">
            <form
                onSubmit={handleSubmit(handleLogin)}
                className="w-full max-w-md bg-white p-8 rounded-xl shadow-md space-y-5"
                autoComplete="off"
            >
                <h1 className="text-2xl font-bold text-center mb-6">Login</h1>

                <div>
                    {errors.login && <p className="border-red-400">{errors.login.message}</p>}
                    <label className="block text-sm font-medium text-gray-700 mb-1">Login</label>
                    <input
                        id="login"
                        type="text"
                        placeholder="Please fill your login"
                        {...register("login", { required: "Please fill your login" })}
                        className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400`}
                    />
                </div>

                <div>
                    {errors.password && <p className="border-red-400">{errors.password.message}</p>}
                    <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                    <input
                        id="password"
                        type="password"
                        placeholder="Please fill your password"
                        {...register("password", { required: "please fill your Password" })}

                        className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400`}
                    />

                </div>

                <button
                    type="submit"
                    className="w-full py-2 rounded-lg font-semibold text-white bg-gradient-to-r from-indigo-600 via-emerald-500 to-pink-500 hover:scale-105 transform transition-all"
                >
                    Login
                </button>
                <Link to="/" className=" p-1 rounded-lg font-semibold text-white bg-gradient-to-r from-pink-600 via-red-500 to-green-500 hover:scale-105 transform transition-all">
                    back SignUp
                </Link>
            </form>
        </div>
    );
};