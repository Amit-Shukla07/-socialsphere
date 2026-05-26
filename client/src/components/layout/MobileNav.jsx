import { NavLink } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';
import { useNotifications } from '../../hooks/useNotifications.js';

const linkClass = ({ isActive }) =>
  `flex flex-1 flex-col items-center gap-1 py-2 text-xs ${
    isActive ? 'text-brand-600 dark:text-brand-300' : 'text-slate-500'
  }`;

export default function MobileNav() {
  const { user, isAdmin } = useAuth();
  const { unreadCount } = useNotifications();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 border-t border-slate-200 bg-white/95 backdrop-blur md:hidden dark:border-slate-800 dark:bg-slate-950/95">
      <div className="mx-auto flex max-w-lg">
        <NavLink to="/" end className={linkClass}>
          Feed
        </NavLink>
        <NavLink to="/search" className={linkClass}>
          Search
        </NavLink>
        <NavLink to="/notifications" className={linkClass}>
          Alerts
          {unreadCount > 0 && <span className="text-[10px] text-rose-500">{unreadCount}</span>}
        </NavLink>
        <NavLink to={`/profile/${user?.id}`} className={linkClass}>
          Profile
        </NavLink>
        {isAdmin && (
          <NavLink to="/admin" className={linkClass}>
            Admin
          </NavLink>
        )}
      </div>
    </nav>
  );
}
