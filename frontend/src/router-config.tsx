import { createBrowserRouter } from "react-router-dom";

import { Signup } from "./pages/general/signup";
import { Login } from "./pages/general/login";
import { Profile } from "./pages/auth/profile";
import { Quiz } from "./pages/auth/quiz";
import { Questions } from "./pages/auth/questions";
import { Results } from "./pages/auth/result";
import { CreateQuiz } from "./pages/auth/createQuiz";
import { CreateQuestion } from "./pages/auth/createQuestions";
import { DeleteQuiz } from "./pages/auth/deleteQuiz";


export const router = createBrowserRouter([
    {path:"",element:<Signup/>},
    {path:"login",element:<Login/>},
    {path:"profile",element:<Profile/>},
    {path:"quiz",element:<Quiz/>},
    {path:"questions/:id",element:<Questions/>},
    {path:"results/:id",element:<Results/>},
    {path:"createQuiz",element:<CreateQuiz/>},
    {path:"createQuestions/:id",element:<CreateQuestion/>},
    {path:"deleteQuiz",element:<DeleteQuiz/>}
])