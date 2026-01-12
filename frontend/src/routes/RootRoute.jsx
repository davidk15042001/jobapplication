import App from "../App.jsx";
import { Navigate } from "react-router-dom";
import { Loader } from "../components/Loader.jsx";

export const RootRoute = {
    path: "/",
    element: <App />,
    children: [
        {
        index: true,
        element: <Navigate to="/application" replace />
        },
        {
            path: "application",
            element: <DefaultLayout />,
            children: [
                {
                    index: true,
                    element: (
                        <Suspense fallback={<Loader />}>
                        <ApplicationPage />
                        </Suspense>
                    )
                }
            ]
        }
    ]
}