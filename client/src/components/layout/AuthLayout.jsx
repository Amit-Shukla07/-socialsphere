import { Outlet } from 'react-router-dom';
import ThemeToggle from '../common/ThemeToggle.jsx';

export default function AuthLayout() {
  return (
    <div className="relative min-h-screen">
      <div className="absolute right-4 top-4">
        <ThemeToggle />
      </div>
      <div className="mx-auto grid min-h-screen max-w-6xl items-center gap-10 px-4 py-12 lg:grid-cols-2 lg:px-8">
        <section className="hidden lg:block">
          <p className="text-sm font-semibold uppercase tracking-wider text-brand-600">ConnectHub</p>
          <h1 className="mt-4 text-4xl font-bold leading-tight text-slate-900 dark:text-white">
            Build your network with a modern social experience.
          </h1>
          <p className="mt-4 max-w-md text-slate-600 dark:text-slate-400">
            Share updates, follow professionals, and stay engaged with real-time notifications.
          </p>
        </section>
        <section className="surface-card mx-auto w-full max-w-md p-8">
          <Outlet />
        </section>
      </div>
    </div>
  );
}
