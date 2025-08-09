
import LayoutDefault from "../layout/layoutDefault";
import Home from "../pages/Home";
import Login from "../pages/Login";
import Register from "../pages/Register";
import PrivateRoutes from "../components/PrivateRoutes";
import Answer from "../pages/Answer";
import Result from "../pages/Result";
import Quiz from "../pages/Quizz";
import Topic from "../pages/Topic";
import Logout from "../pages/Logout";

export const routes = [
    {
        path: "/",
        element: <LayoutDefault/>,
        children: [
            {
                path: "/",
                element: <Home/>
            },
            {
                path: "login",
                element: <Login/>
            },
            {
                path: "register",
                element: <Register/>
            },
            {
                path: "logout",
                element: <Logout/>
            },
            {
                element: <PrivateRoutes/>,
                children: [
                   {
                    path: "topic",
                    element: <Topic/>
                   },
                   {
                    path: "answer",
                    element: <Answer/>
                   },
                   {
                    path: "result/:id",
                    element: <Result/>
                   },
                   {
                    path: "quiz/:id",
                    element: <Quiz/>
                   }
                ]
            }
        ]
    }
]