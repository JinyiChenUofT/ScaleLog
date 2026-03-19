import { Outlet, Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Plus } from 'lucide-react';

export default function Layout() {
  const loc = useLocation();

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100">
      <header className="bg-gray-900 border-b border-gray-800 px-4 py-3 flex items-center justify-between sticky top-0 z-10">
        <Link to="/dashboard" className="flex items-center gap-2 font-bold text-lg text-brand-400">
          <span className="text-2xl">🦎</span>
          <span>ScaleLog</span>
        </Link>
        <nav className="flex items-center gap-2">
          <Link
            to="/dashboard"
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
              loc.pathname === '/dashboard' ? 'bg-brand-700 text-white' : 'text-gray-400 hover:text-white hover:bg-gray-800'
            }`}
          >
            <LayoutDashboard size={15} />
            Dashboard
          </Link>
          <Link
            to="/animal/new"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium bg-brand-600 text-white hover:bg-brand-500 transition-colors"
          >
            <Plus size={15} />
            Add Animal
          </Link>
        </nav>
      </header>
      <main className="max-w-5xl mx-auto px-4 py-6">
        <Outlet />
      </main>
    </div>
  );
}
