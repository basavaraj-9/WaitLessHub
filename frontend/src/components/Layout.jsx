import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { useTheme } from '../context/ThemeContext.jsx';
import { useTranslation } from 'react-i18next';

export const Layout = ({ children }) => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();
  const { t, i18n } = useTranslation();

  const navItems = [
    { to: '/', label: 'Dashboard', roles: ['user', 'staff', 'admin'] },
    { to: '/book-token', label: 'Book Token', roles: ['user'] },
    { to: '/queue-status', label: 'Queue Status', roles: ['user', 'staff', 'admin'] },
    { to: '/doctor-availability', label: 'Doctors', roles: ['user', 'staff', 'admin'] },
    { to: '/appointments', label: 'Appointments', roles: ['user', 'staff', 'admin'] },
    { to: '/display', label: 'Smart Display', roles: ['staff', 'admin'] }
  ];

  const adminNav = [
    { to: '/admin', label: 'Admin Dashboard' },
    { to: '/admin/doctors', label: 'Doctor Mgmt' },
    { to: '/admin/analytics', label: 'Analytics' }
  ];

  const isActive = (path) => location.pathname === path;

  const toggleLanguage = () => {
    const newLang = i18n.language === 'en' ? 'hi' : 'en';
    i18n.changeLanguage(newLang);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-slate-50">
      <header className="border-b border-slate-800/60 bg-slate-950/70 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-500 to-emerald-400 shadow-lg shadow-primary-500/40">
              <span className="text-sm font-bold text-white">W</span>
            </div>
            <div>
              <p className="text-sm font-semibold tracking-tight text-slate-50">
                WaitLessHub
              </p>
              <p className="hidden text-[11px] text-slate-400 sm:block">
                Smart Digital Queue &amp; Appointment Hub
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <button onClick={toggleLanguage} className="text-xs font-medium text-slate-300 hover:text-primary-400">
              {i18n.language === 'en' ? 'हिंदी' : 'English'}
            </button>
            <button onClick={toggleTheme} className="text-xs font-medium text-slate-300 hover:text-primary-400">
              {theme === 'light' ? '🌙' : '☀️'}
            </button>
            {user && (
              <span className="text-xs sm:text-sm text-slate-300">
                {user.name}{' '}
                <span className="ml-1 rounded-full bg-slate-800/80 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-slate-200">
                  {user.role}
                </span>
              </span>
            )}
            {user ? (
              <button
                onClick={() => {
                  logout();
                  navigate('/login');
                }}
                className="text-xs font-medium text-slate-300 hover:text-primary-400"
              >
                Logout
              </button>
            ) : (
              <Link
                to="/login"
                className="text-xs font-medium text-slate-300 hover:text-primary-400"
              >
                Login
              </Link>
            )}
          </div>
        </div>
        {user && (
          <nav className="border-t border-slate-800/60 bg-slate-950/70 backdrop-blur">
            <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
              <div className="flex flex-wrap gap-2">
                {navItems
                  .filter((item) => item.roles.includes(user.role))
                  .map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      className={`rounded-full px-3 py-1.5 text-xs font-medium transition ${
                        isActive(item.to)
                          ? 'bg-primary-500 text-white shadow shadow-primary-500/40'
                          : 'text-slate-300 hover:bg-slate-800/70'
                      }`}
                    >
                      {item.label}
                    </Link>
                  ))}
              </div>
              {user.role === 'admin' && (
                <div className="flex flex-wrap gap-2">
                  {adminNav.map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      className={`rounded-full px-3 py-1.5 text-xs font-medium transition ${
                        isActive(item.to)
                          ? 'bg-emerald-500 text-white shadow shadow-emerald-500/40'
                          : 'text-emerald-300 hover:bg-emerald-900/40'
                      }`}
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </nav>
        )}
      </header>
      <main className="mx-auto max-w-6xl px-4 py-8">
        <div className="rounded-3xl border border-slate-800/70 bg-gradient-to-br from-slate-950/80 via-slate-950/70 to-slate-900/80 p-4 shadow-[0_40px_80px_rgba(15,23,42,0.9)] sm:p-6 lg:p-8">
          {children}
        </div>
      </main>
    </div>
  );
};

