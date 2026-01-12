import { Toaster } from "@/components/ui/sonner";
import { Outlet } from 'react-router-dom';

function AuthLayout() {
  return (
    <div>
      <Toaster richColors position="top-center" />
      <Outlet />
    </div>
  );
}

export default AuthLayout;