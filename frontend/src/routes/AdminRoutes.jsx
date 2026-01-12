import { lazy, Suspense } from "react";
import Loader from "../components/Loader.jsx";
import DefaultLayout from "../components/layout/DefaultLayout.jsx";
import AdminRoute from "./AdminRoute.jsx";

const AdminPromptPage = lazy(() => import("../pages/AdminPrompt.jsx"));

export const AdminRoutes = {
    path: "/admin",
    element: <DefaultLayout />,
    children: [
        {
            path: "prompt",
            element: (
                <Suspense fallback={<Loader />}>
                    <AdminRoute>
                        <AdminPromptPage />
                    </AdminRoute>
                </Suspense>
            )
        }
    ]
}