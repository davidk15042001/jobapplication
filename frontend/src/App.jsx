import { Toaster } from "@/components/ui/sonner";
import { Outlet } from 'react-router-dom';

function App() {
  return (
    <main className='min-h-screen'>
      <Toaster richColors position="top-center" />
      <Outlet />
    </main>
  );
}

export default App;
