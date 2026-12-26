import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import { Film, Bus, Train, Plane, Menu, X, ChevronDown, Ticket, LayoutDashboard } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const primaryLinks = [
  { to: '/cinema', label: 'Cinema', icon: Film },
  { to: '/bus', label: 'Bus', icon: Bus },
  { to: '/cities', label: 'Cities' },
  { to: '/contact', label: 'Contact' },
];

const moreLinks = [
  { to: '/train', label: 'Train ticketing', icon: Train },
  { to: '/plane', label: 'Air ticketing', icon: Plane },
  { to: '/about', label: 'About' },
  { to: '/help', label: 'Help' },
];

const footer = [
  {
    title: 'Book',
    links: [
      ['Cinema', '/cinema'],
      ['Bus routes', '/bus'],
      ['Cities', '/cities'],
      ['Train ticketing', '/train'],
      ['Air ticketing', '/plane'],
    ],
  },
  {
    title: 'Company',
    links: [
      ['About CineSeat', '/about'],
      ['Careers', '/careers'],
      ['Contact', '/contact'],
    ],
  },
  {
    title: 'Support',
    links: [
      ['Help center', '/help'],
      ['My bookings', '/bookings'],
      ['Privacy', '/privacy'],
      ['Terms', '/terms'],
    ],
  },
  {
    title: 'Account',
    links: [
      ['Log in', '/login'],
      ['Create account', '/register'],
      ['Admin panel', '/admin'],
    ],
  },
];

function itemClass({ isActive }) {
  return `px-3 py-2 rounded-xl text-sm font-semibold whitespace-nowrap ${
    isActive ? 'bg-white/10 text-secondary' : 'text-gray-300 hover:text-white hover:bg-white/5'
  }`;
}

const Layout = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [userOpen, setUserOpen] = useState(false);
  const barRef = useRef(null);

  useEffect(() => {
    const close = (event) => {
      if (barRef.current && !barRef.current.contains(event.target)) {
        setMoreOpen(false);
        setUserOpen(false);
      }
    };
    document.addEventListener('mousedown', close);
    return () => document.removeEventListener('mousedown', close);
  }, []);

  const closeMenus = () => {
    setMenuOpen(false);
    setMoreOpen(false);
    setUserOpen(false);
  };

  return (
    <div className="min-h-screen bg-dark text-white flex flex-col">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#121212]/95 backdrop-blur">
        <div ref={barRef} className="max-w-7xl mx-auto h-16 px-4 flex items-center gap-3">
          <Link to="/" onClick={closeMenus} className="flex items-center gap-2 shrink-0">
            <span className="w-9 h-9 rounded-xl bg-primary grid place-items-center border border-secondary/30">
              <Film className="w-4 h-4 text-secondary" />
            </span>
            <span className="font-black tracking-tight text-lg">CINE<span className="text-secondary">SEAT</span></span>
          </Link>

          <nav className="hidden xl:flex items-center gap-1 ml-4">
            {primaryLinks.map((link) => (
              <NavLink key={link.to} to={link.to} className={itemClass}>{link.label}</NavLink>
            ))}
            <div className="relative">
              <button
                type="button"
                className="px-3 py-2 rounded-xl text-sm font-semibold text-gray-300 hover:text-white hover:bg-white/5 inline-flex items-center gap-1"
                onClick={() => { setMoreOpen((open) => !open); setUserOpen(false); }}
              >
                More <ChevronDown className="w-4 h-4" />
              </button>
              {moreOpen && (
                <div className="absolute left-0 top-full mt-2 w-56 rounded-2xl border border-white/10 bg-[#1b1b1b] shadow-2xl p-2">
                  {moreLinks.map((link) => (
                    <Link key={link.to} to={link.to} onClick={closeMenus} className="block px-3 py-2.5 rounded-xl text-sm hover:bg-white/5">
                      {link.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </nav>

          <div className="ml-auto flex items-center gap-2">
            {user ? (
              <div className="relative">
                <button
                  type="button"
                  onClick={() => { setUserOpen((open) => !open); setMoreOpen(false); }}
                  className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 pl-1.5 pr-3 py-1"
                >
                  <span className="w-7 h-7 rounded-full bg-secondary text-dark text-xs font-black grid place-items-center">
                    {user.name?.slice(0, 1) || 'U'}
                  </span>
                  <span className="hidden sm:block max-w-[8rem] truncate text-sm font-semibold">{user.name}</span>
                  <ChevronDown className="w-4 h-4 text-gray-400" />
                </button>
                {userOpen && (
                  <div className="absolute right-0 top-full mt-2 w-56 rounded-2xl border border-white/10 bg-[#1b1b1b] shadow-2xl p-2">
                    <Link to="/bookings" onClick={closeMenus} className="flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm hover:bg-white/5">
                      <Ticket className="w-4 h-4 text-secondary" /> My bookings
                    </Link>
                    {user.role === 'admin' && (
                      <Link to="/admin" onClick={closeMenus} className="flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm hover:bg-white/5">
                        <LayoutDashboard className="w-4 h-4 text-secondary" /> Admin panel
                      </Link>
                    )}
                    <button
                      type="button"
                      onClick={() => { logout(); closeMenus(); navigate('/'); }}
                      className="w-full text-left px-3 py-2.5 rounded-xl text-sm text-red-300 hover:bg-white/5"
                    >
                      Log out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <>
                <Link to="/login" className="hidden sm:inline px-3 py-2 text-sm font-semibold text-gray-300 hover:text-white">Log in</Link>
                <Link to="/register" className="bg-primary hover:bg-primary-light text-white text-sm font-bold px-4 py-2 rounded-full">Get started</Link>
              </>
            )}
            <button
              type="button"
              className="xl:hidden w-10 h-10 grid place-items-center rounded-xl border border-white/10"
              onClick={() => setMenuOpen((open) => !open)}
              aria-label="Open menu"
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="xl:hidden border-t border-white/10 bg-[#121212] px-4 py-3 grid gap-1">
            {[...primaryLinks, ...moreLinks].map((link) => (
              <Link key={link.to} to={link.to} onClick={closeMenus} className="px-3 py-3 rounded-xl font-semibold hover:bg-white/5">
                {link.label}
              </Link>
            ))}
          </div>
        )}
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="border-t border-white/10 bg-black">
        <div className="max-w-7xl mx-auto px-4 py-14 grid gap-10 md:grid-cols-2 xl:grid-cols-5">
          <div className="xl:col-span-1">
            <div className="font-black text-2xl">CINE<span className="text-secondary">SEAT</span></div>
            <p className="text-sm text-gray-400 mt-3 leading-relaxed">Cinema seats and intercity buses across Pakistan. Train and air ticketing are next.</p>
          </div>
          {footer.map((column) => (
            <div key={column.title}>
              <h2 className="text-xs font-black uppercase tracking-[0.2em] text-secondary mb-4">{column.title}</h2>
              <ul className="space-y-3 text-sm text-gray-300">
                {column.links.map(([label, to]) => (
                  <li key={to}><Link to={to} className="hover:text-white">{label}</Link></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="border-t border-white/5 px-4 py-5 text-center text-xs text-gray-500">
          © 2026 CineSeat. Gulberg III, Lahore.
        </div>
      </footer>
    </div>
  );
};

export default Layout;
