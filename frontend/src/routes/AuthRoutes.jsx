import { lazy, Suspense } from "react";
import AuthLayout from "../components/layout/AuthLayout";
import Loader from "../components/Loader.jsx";

const LoginPage = lazy(() => import("../pages/auth/Login.jsx"));
const RegisterPage = lazy(() => import("../pages/auth/Register.jsx"));

export const AuthRoutes = {
    path: "/auth",
    element: <AuthLayout />,
    children: [
        {
            path: "login",
            element: (
                <Suspense fallback={<Loader />}>
                    <LoginPage />
                </Suspense>
            )
        },
        {
            path: "register",
            element: (
                <Suspense fallback={<Loader />}>
                    <RegisterPage />
                </Suspense>
            )
        }
    ]
}