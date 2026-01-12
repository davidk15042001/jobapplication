import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { AuthRoutes } from './routes/AuthRoutes.jsx';
import { ApplicationRoutes } from './routes/ApplicationRoutes.jsx';
import { AdminRoutes } from './routes/AdminRoutes.jsx';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext.jsx';
import './index.css';

const router = createBrowserRouter([
  AuthRoutes,
  ApplicationRoutes,
  AdminRoutes
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  </StrictMode>,
)
