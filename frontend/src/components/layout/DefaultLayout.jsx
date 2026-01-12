import { Toaster } from "@/components/ui/sonner";
import { Outlet } from 'react-router-dom';
import Header from '../Header';

function DefaultLayout() {
  return (
    <div className='min-h-screen flex flex-col'>
      <Toaster richColors position="top-center" />
      <Header />
      <Outlet />
    </div>
  );
}

export default DefaultLayout;