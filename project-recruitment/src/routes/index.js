import LayoutAdmin from "../components/Layout/LayoutAdmin";
import LayoutDefault from "../components/Layout/LayoutDefault";
import PrivateRoutes from "../components/PrivateRoutes";
import Company from "../pages/Company";
import CompanyDetails from "../pages/Company/CompanyDetail";
import CVManage from "../pages/CVManage";
import CVDetails from "../pages/CVManage/CVDetails";
import DashBoard from "../pages/Dashboard";
import Home from "../pages/Home";
import InfoCompany from "../pages/InfoCompany";
import JobDetail from "../pages/JobDetails";
import JobManage from "../pages/JobManage";
import CreateJob from "../pages/JobManage/createJob";
import JobDetailsAdmin from "../pages/JobManage/JobDetailAdmin";
import Login from "../pages/Login";
import Logout from "../pages/Logout";
import Register from "../pages/Register";
import Search from "../pages/Search";
import { Navigate } from "react-router-dom";


export const routes = [
    //Public 
    {
        path: "/",
        element: <LayoutDefault />,
        children: [
            {
                index: true,
                element: <Home />
            },
            {
                path: "login",
                element: <Login />
            },
            {
                path: "register",
                element: <Register />
            },
            {
                path: "logout",
                element: <Logout />
            },
            {
                path: "search",
                element: <Search />
            },
            {
                path: "jobs/:id",
                element: <JobDetail />
            },
            {
                path: "company",
                element: <Company />
            },
            {
                path: "company/:id",
                element: <CompanyDetails />
            },
            {
                path: "*",
                element: <Navigate to="/" />
            }
        ],
    },
    // End Public

    // Private
    {
        element: <PrivateRoutes />,
        children: [
            {
                element: <LayoutAdmin />,
                children: [
                    {
                        path: "admin",
                        element: <DashBoard />
                    },
                    {
                        path: "info-company",
                        element: <InfoCompany />
                    },
                    {
                        path: "job-manage",
                        element: <JobManage />
                    },
                    {
                        path: "create-job",
                        element: <CreateJob />
                    },
                    {
                        path: "detail-job/:id",
                        element: <JobDetailsAdmin />
                    },
                    {
                        path: "cv-manage",
                        element: <CVManage />
                    },
                    {
                        path: "detail-cv/:id",
                        element: <CVDetails />
                    }
                ]
            }
        ]
    }
    // End Private
]