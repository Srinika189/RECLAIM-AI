import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, PlusCircle, X } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { unreadNotificationCount } = useApp();

  const navItems = [
    { to: '/', label: 'Home', end: true },
    { to: '/browse', label: 'Browse' },
    { to: '/my-matches', label: 'My Matches' },
    {
      to: '/notifications',
      label:
        unreadNotificationCount > 0
          ? `Notifications (${unreadNotificationCount})`
          : 'Notifications',
    },
  ];

  return (
    <header className="sticky top-0 z-30 border-b border-border-hairline bg-paper/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-4 py-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="font-display text-xl font-semibold tracking-tight text-ink whitespace-nowrap shrink-0"
        >
          ReClaim AI
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 md:flex"
        >
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `text-sm font-medium whitespace-nowrap shrink-0 tabular-nums transition-colors duration-150 ${
                  isActive
                    ? 'text-emerald-accent underline decoration-emerald-accent decoration-2 underline-offset-8'
                    : 'text-ink-muted hover:text-ink'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/report"
            className="hidden items-center gap-2 rounded-lg bg-emerald-accent px-4 py-2 text-sm font-medium text-white transition-colors duration-150 hover:bg-emerald-hover whitespace-nowrap shrink-0 sm:inline-flex"
          >
            <PlusCircle className="h-4 w-4" aria-hidden="true" />
            <span>Report Item</span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border-hairline bg-surface text-ink transition-colors hover:bg-stone-panel md:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-border-hairline bg-paper px-4 py-3 md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {[...navItems, { to: '/report', label: 'Report Item' }].map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `rounded-lg px-3 py-2.5 text-sm font-medium tabular-nums transition-colors ${
                    isActive
                      ? 'bg-emerald-soft text-emerald-accent'
                      : 'text-ink-muted hover:bg-stone-panel hover:text-ink'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
