import { Link, NavLink, Outlet, Navigate, useNavigate } from 'react-router-dom';
import { isAuthed, logout } from '../auth';

const links = [
  ['/webadmin/dashboard', 'Dashboard'],
  ['/webadmin/products', 'Products'],
  ['/webadmin/enquiries', 'Enquiries'],
  ['/webadmin/settings', 'Settings'],
];

export default function AdminLayout() {
  const navigate = useNavigate();
  if (!isAuthed()) return <Navigate to="/webadmin/login" replace />;

  return (
    <div className="min-h-screen bg-[#0a1210] text-white flex">
      <aside className="hidden w-56 shrink-0 border-r border-white/10 bg-[#0d1a16] p-4 md:block">
        <p className="mb-6 font-display text-lg text-gold">Saffron Admin</p>
        <nav className="flex flex-col gap-1 text-sm">
          {links.map(([to, l]) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `rounded-lg px-3 py-2 ${isActive ? 'bg-gold/20 text-gold' : 'text-white/70 hover:bg-white/5'}`
              }
            >
              {l}
            </NavLink>
          ))}
        </nav>
        <button
          type="button"
          className="mt-8 w-full rounded-lg border border-white/15 px-3 py-2 text-sm text-white/60 hover:bg-white/5"
          onClick={() => {
            logout();
            navigate('/webadmin/login');
          }}
        >
          Log out
        </button>
        <Link to="/" className="mt-3 block text-center text-xs text-gold/80 hover:underline">
          ← View website
        </Link>
      </aside>
      <div className="flex-1">
        <header className="flex items-center justify-between border-b border-white/10 px-4 py-3 md:px-8">
          <p className="font-semibold text-gold-soft md:hidden">Saffron Admin</p>
          <nav className="flex gap-2 overflow-x-auto text-sm md:hidden">
            {links.map(([to, l]) => (
              <NavLink key={to} to={to} className="whitespace-nowrap rounded-lg px-2 py-1 text-white/70">
                {l}
              </NavLink>
            ))}
          </nav>
          <button
            type="button"
            className="text-sm text-white/50 hover:text-white md:ml-auto"
            onClick={() => {
              logout();
              navigate('/webadmin/login');
            }}
          >
            Log out
          </button>
        </header>
        <div className="p-4 md:p-8">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
