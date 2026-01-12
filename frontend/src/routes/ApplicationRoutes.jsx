import { lazy, Suspense } from "react";
import DefaultLayout from "../components/layout/DefaultLayout.jsx";
import Loader from "../components/Loader.jsx";

const ApplicationPage = lazy(() => import("../pages/Application.jsx"));

export const ApplicationRoutes = {
    path: "/",
    element: <DefaultLayout />,
    children: [
        {
            path: "",
            element: (
                <Suspense fallback={<Loader />}>
                    <ApplicationPage />
                </Suspense>
            )
        }
    ]
}