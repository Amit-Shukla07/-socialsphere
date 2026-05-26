import { Outlet } from 'react-router-dom';
import Navbar from './Navbar.jsx';
import MobileNav from './MobileNav.jsx';

export default function AppLayout() {
  return (
    <div className="min-h-screen pb-20 md:pb-0">
      <Navbar />
      <main>
        <Outlet />
      </main>
      <MobileNav />
    </div>
  );
}
