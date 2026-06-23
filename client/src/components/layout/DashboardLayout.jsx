import { NavLink, Outlet, useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';

const items = [
  { to: '/dashboard', icon: 'home_work', label: 'My Listings', end: true },
  { to: '/dashboard/new', icon: 'add_circle', label: 'New Listing' },
  { to: '/settings', icon: 'settings', label: 'Settings' },
];

function sideLink({ isActive }) {
  return `flex items-center gap-md py-md px-md rounded-lg transition-all group ${
    isActive
      ? 'text-on-secondary-container bg-secondary-container font-bold'
      : 'text-on-surface-variant hover:bg-surface-container-high'
  }`;
}

export default function DashboardLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="flex min-h-screen">
      {/* Side navigation */}
      <aside className="hidden md:flex flex-col h-screen sticky top-0 w-64 border-r border-outline-variant bg-surface-container-low py-lg px-md z-50">
        <div className="mb-xl px-sm">
          <Link to="/" className="font-heading text-headline-md font-bold text-primary">PropSpace</Link>
        </div>
        <div className="flex items-center gap-md mb-xl p-sm rounded-xl bg-surface-container-high/50">
          <div className="w-10 h-10 rounded-full bg-primary-container overflow-hidden flex items-center justify-center text-on-primary">
            {user?.avatarUrl ? (
              <img src={user.avatarUrl} alt={user.username} className="w-full h-full object-cover" />
            ) : (
              <span className="material-symbols-outlined text-[20px]">person</span>
            )}
          </div>
          <div className="flex flex-col overflow-hidden">
            <span className="font-body text-label-md text-primary font-bold truncate">{user?.username}</span>
            <span className="text-caption font-body text-on-surface-variant">Agent Dashboard</span>
          </div>
        </div>
        <nav className="flex-1 space-y-sm">
          {items.map((it) => (
            <NavLink key={it.to} to={it.to} end={it.end} className={sideLink}>
              <span className="material-symbols-outlined">{it.icon}</span>
              <span className="font-body text-label-md">{it.label}</span>
            </NavLink>
          ))}
        </nav>
        <div className="pt-xl mt-auto">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-md py-md px-md text-on-surface-variant hover:bg-error/10 hover:text-error transition-all rounded-lg"
          >
            <span className="material-symbols-outlined">logout</span>
            <span className="font-body text-label-md">Logout</span>
          </button>
        </div>
      </aside>

      {/* Main content area */}
      <div className="flex-1 flex flex-col min-w-0 bg-background">
        <Outlet />
      </div>

      {/* Mobile bottom nav */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 glass-card border-t border-outline-variant/30 flex justify-around py-md px-md z-50">
        {items.map((it) => (
          <NavLink
            key={it.to}
            to={it.to}
            end={it.end}
            className={({ isActive }) =>
              `flex flex-col items-center gap-xs ${isActive ? 'text-secondary font-bold' : 'text-on-surface-variant'}`
            }
          >
            <span className="material-symbols-outlined">{it.icon}</span>
            <span className="text-[10px]">{it.label}</span>
          </NavLink>
        ))}
      </nav>
    </div>
  );
}
