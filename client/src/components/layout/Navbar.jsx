import { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';

const navLink = ({ isActive }) =>
  `font-body text-label-md transition-colors duration-200 ${
    isActive
      ? 'text-secondary font-bold border-b-2 border-secondary pb-1'
      : 'text-on-surface-variant hover:text-secondary'
  }`;

export default function Navbar() {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Sticky header elevation on scroll, with listener teardown on unmount.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 glass-header transition-all duration-300 ${
        scrolled ? 'shadow-md' : 'shadow-sm'
      }`}
    >
      <nav className="flex justify-between items-center w-full px-gutter max-w-container-max mx-auto h-20">
        <div className="flex items-center gap-xl">
          <Link to="/" className="text-headline-md font-heading font-bold text-primary">
            PropSpace • LMUI260839
          </Link>
          <div className="hidden md:flex gap-lg">
            <NavLink to="/?listingType=Rent" className={navLink}>Rent</NavLink>
            <NavLink to="/?listingType=Sale" className={navLink}>Buy</NavLink>
            {isAuthenticated && (
              <NavLink to="/dashboard/new" className={navLink}>Sell</NavLink>
            )}
          </div>
        </div>

        <div className="hidden md:flex items-center gap-md">
          {isAuthenticated ? (
            <>
              <Link
                to="/dashboard"
                className="text-on-surface-variant font-body text-label-md hover:text-secondary transition-colors px-md py-sm"
              >
                Dashboard
              </Link>
              <Link to="/settings" className="flex items-center gap-sm group">
                <div className="w-9 h-9 rounded-full overflow-hidden bg-primary-container flex items-center justify-center text-on-primary">
                  {user?.avatarUrl ? (
                    <img src={user.avatarUrl} alt={user.username} className="w-full h-full object-cover" />
                  ) : (
                    <span className="material-symbols-outlined text-[20px]">person</span>
                  )}
                </div>
              </Link>
              <button
                onClick={handleLogout}
                className="bg-secondary text-on-secondary px-lg py-sm rounded-lg font-body text-label-md hover:scale-105 active:scale-95 transition-all shadow-md"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/auth"
                className="text-on-surface-variant font-body text-label-md hover:text-secondary transition-colors px-md py-sm"
              >
                Login
              </Link>
              <Link
                to="/auth?mode=signup"
                className="bg-secondary text-on-secondary px-lg py-sm rounded-lg font-body text-label-md hover:scale-105 active:scale-95 transition-all shadow-md"
              >
                Sign Up
              </Link>
            </>
          )}
        </div>

        <button className="md:hidden p-2 text-primary" onClick={() => setMobileOpen(true)}>
          <span className="material-symbols-outlined">menu</span>
        </button>
      </nav>

      {mobileOpen && (
        <div className="fixed inset-0 bg-primary/95 z-[60] flex flex-col items-center justify-center gap-xl md:hidden">
          <button className="absolute top-8 right-8 text-on-primary" onClick={() => setMobileOpen(false)}>
            <span className="material-symbols-outlined text-4xl">close</span>
          </button>
          <Link to="/?listingType=Rent" onClick={() => setMobileOpen(false)} className="text-on-primary font-heading text-headline-lg">Rent</Link>
          <Link to="/?listingType=Sale" onClick={() => setMobileOpen(false)} className="text-on-primary font-heading text-headline-lg opacity-80">Buy</Link>
          <div className="flex flex-col gap-md mt-xl w-full px-xl">
            {isAuthenticated ? (
              <>
                <Link to="/dashboard" onClick={() => setMobileOpen(false)} className="w-full py-md text-center bg-secondary text-on-secondary rounded-xl font-heading text-headline-md">Dashboard</Link>
                <button onClick={() => { setMobileOpen(false); handleLogout(); }} className="w-full py-md border border-on-primary/30 text-on-primary rounded-xl font-heading text-headline-md">Logout</button>
              </>
            ) : (
              <>
                <Link to="/auth?mode=signup" onClick={() => setMobileOpen(false)} className="w-full py-md text-center bg-secondary text-on-secondary rounded-xl font-heading text-headline-md">Sign Up</Link>
                <Link to="/auth" onClick={() => setMobileOpen(false)} className="w-full py-md text-center border border-on-primary/30 text-on-primary rounded-xl font-heading text-headline-md">Login</Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
