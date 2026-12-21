import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, Search, ArrowRight } from 'lucide-react';

const nav = [
  { to: '/', label: 'Beranda', end: true, desc: 'Ringkasan workspace tenang' },
  { to: '/demo', label: 'Papan Kanban', desc: 'Pindah kartu & centang sub-task' },
  { to: '/fitur', label: 'Fitur & Pintasan', desc: 'Dokumen, Sprint & Shortcut' },
  { to: '/harga', label: 'Harga', desc: 'Gratis Selamanya & Paket Tim' },
  { to: '/tentang', label: 'Manifesto', desc: 'Filosofi & FAQ' },
];

export default function Layout() {
  const [open, setOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [query, setQuery] = useState('');
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((p) => !p);
      } else if (e.key === 'Escape') {
        setPaletteOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const filtered = nav.filter(
    (n) =>
      n.label.toLowerCase().includes(query.toLowerCase()) ||
      n.desc.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="min-h-dvh flex flex-col bg-white text-[#1C1917]">
      <header className="sticky top-0 z-40 border-b border-[#E7E5E4] bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6">
          <Link to="/" className="flex items-center gap-2.5 group">
            <motion.span
              whileHover={{ scale: 1.06 }}
              className="flex h-7 w-7 items-center justify-center rounded border border-[#E7E5E4] bg-[#F5F5F4]"
            >
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                <rect x="1.5" y="1.5" width="4.5" height="11" stroke="#1C1917" strokeWidth="1.5" />
                <rect x="8" y="1.5" width="4.5" height="5" fill="#EA580C" />
                <rect x="8" y="8" width="4.5" height="4.5" stroke="#1C1917" strokeWidth="1.5" />
              </svg>
            </motion.span>
            <span className="text-base font-bold tracking-tight">RuangKerja</span>
          </Link>

          <nav className="hidden md:flex items-center gap-1" aria-label="Navigasi Utama">
            {nav.map((item) => {
              const active =
                item.end ? location.pathname === item.to : location.pathname.startsWith(item.to);
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className={`relative px-3 py-1.5 rounded text-sm font-medium transition-colors ${
                    active ? 'text-[#EA580C]' : 'text-[#78716C] hover:text-[#1C1917]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="rk-nav-pill"
                      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                      className="absolute inset-0 rounded bg-[#F5F5F4]"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </NavLink>
              );
            })}
          </nav>

          <div className="hidden md:flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              className="kbd-cap inline-flex items-center gap-1.5 rounded border border-[#E7E5E4] bg-[#F5F5F4] px-2.5 py-1 font-mono text-[11px] text-[#78716C] hover:text-[#1C1917] active:translate-y-px transition-all"
              title="Buka Command Palette (⌘K)"
            >
              <Search className="h-3 w-3" />
              ⌘K
            </button>
            <Link
              to="/demo"
              className="rounded border border-[#1C1917] bg-[#1C1917] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#292524] active:scale-[0.98] transition-all"
            >
              Buka Workspace
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="md:hidden flex h-11 w-11 items-center justify-center rounded border border-[#E7E5E4] text-[#1C1917]"
            aria-label={open ? 'Tutup menu' : 'Buka menu'}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="md:hidden overflow-hidden border-t border-[#E7E5E4] bg-white px-4 py-3 space-y-1"
            >
              {nav.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `flex min-h-[44px] items-center rounded px-3 py-2 text-sm font-medium ${
                      isActive ? 'bg-[#F5F5F4] text-[#EA580C]' : 'text-[#78716C]'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <AnimatePresence>
        {paletteOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPaletteOpen(false)}
            className="fixed inset-0 z-50 flex items-start justify-center bg-[#1C1917]/30 px-4 pt-24 backdrop-blur-[2px]"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: -8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: -8 }}
              transition={{ duration: 0.16 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md overflow-hidden rounded-lg border border-[#E7E5E4] bg-white shadow-xl"
            >
              <div className="flex items-center gap-2 border-b border-[#E7E5E4] px-4 py-3">
                <Search className="h-4 w-4 text-[#78716C]" />
                <input
                  autoFocus
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Lompat ke halaman..."
                  className="w-full text-sm text-[#1C1917] placeholder:text-[#78716C] focus:outline-none"
                />
                <kbd className="rounded border border-[#E7E5E4] bg-[#F5F5F4] px-1.5 py-0.5 font-mono text-[10px] text-[#78716C]">
                  ESC
                </kbd>
              </div>
              <div className="p-2 space-y-1">
                {filtered.map((n) => (
                  <button
                    key={n.to}
                    type="button"
                    onClick={() => {
                      navigate(n.to);
                      setPaletteOpen(false);
                      setQuery('');
                    }}
                    className="flex w-full items-center justify-between rounded px-3 py-2.5 text-left hover:bg-[#F5F5F4] transition-colors"
                  >
                    <div>
                      <div className="text-sm font-semibold text-[#1C1917]">{n.label}</div>
                      <div className="text-xs text-[#78716C]">{n.desc}</div>
                    </div>
                    <ArrowRight className="h-3.5 w-3.5 text-[#EA580C]" />
                  </button>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="flex-1">
        <motion.div
          key={location.pathname}
          initial={{ y: 6 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.18, ease: 'easeOut' }}
        >
          <Outlet />
        </motion.div>
      </main>

      <footer className="border-t border-[#E7E5E4] bg-[#F5F5F4]">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-7 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <span className="font-mono text-xs text-[#78716C]">RuangKerja • Calm Workspace Architecture</span>
          <div className="flex flex-wrap gap-5 text-xs text-[#78716C]">
            <Link to="/demo" className="hover:text-[#1C1917]">Kanban</Link>
            <Link to="/fitur" className="hover:text-[#1C1917]">Pintasan</Link>
            <Link to="/harga" className="hover:text-[#1C1917]">Harga</Link>
            <Link to="/tentang" className="hover:text-[#1C1917]">Manifesto</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
