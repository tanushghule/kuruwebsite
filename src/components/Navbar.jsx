import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { cn } from '../utils/cn';
import KurukshetraLogo from './KurukshetraLogo';

const MENU_ITEMS = [
  { label: 'Home', to: '/', num: '01' },
  { label: 'Events & RNRs', to: '/events', num: '02' },
  { label: 'Live Scores', to: '/live-events', num: '03', isLive: true },
  { label: 'Festival Hub (OC)', to: '/committee', num: '04' },
  { label: 'Stories & News', to: '/blog', num: '05' },
  { label: 'FAQ', to: '/faq', num: '06' },
  { label: 'Contact', to: '/contact', num: '07' },
  { label: 'Register', to: '/register', num: '08', isAccent: true },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [hoveredIdx, setHoveredIdx] = useState(null);
  const location = useLocation();
  const menuContainerRef = useRef(null);

  // Close menu on route change
  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname, location.search]);

  // Close on Escape or click outside
  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    const onClickOutside = (e) => {
      if (menuContainerRef.current && !menuContainerRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, [menuOpen]);

  const isActive = (path) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <header
      ref={menuContainerRef}
      className="fixed top-0 left-0 right-0 z-[120] pointer-events-none"
    >
      {/* Top Minimal Floating Bar (Gallery Play style) */}
      <div className="w-full px-[5%] py-4 sm:py-5 flex items-center justify-between">
        {/* Left: Stacked Two-Line Kurukshetra Brand Mark */}
        <Link
          to="/"
          onClick={() => setMenuOpen(false)}
          className="pointer-events-auto group inline-flex items-center gap-2.5 sm:gap-3 bg-[#09090B]/65 hover:bg-[#09090B]/90 backdrop-blur-md border border-white/10 px-3 py-1.5 rounded-[4px] transition-all duration-300"
        >
          <KurukshetraLogo className="h-8 w-8 sm:h-10 sm:w-10 transition-transform duration-300 group-hover:scale-105" />
          <div className="flex flex-col leading-none">
            <span className="font-gp-display text-sm sm:text-base font-bold tracking-tight text-white">
              FLAME
            </span>
            <span className="text-xs sm:text-sm italic font-light tracking-wide text-[var(--color-primary-flame)] -mt-0.5">
              Kurukshetra
            </span>
          </div>
        </Link>

        {/* Right: Minimal Menu Trigger */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-label="Toggle navigation menu"
          className="pointer-events-auto inline-flex items-center gap-2.5 bg-[#09090B]/70 hover:bg-[#09090B] backdrop-blur-md border border-white/15 hover:border-[var(--color-primary-flame)] px-4 sm:px-5 py-2.5 rounded-[4px] text-xs sm:text-sm font-medium tracking-wider uppercase text-white transition-all duration-300"
        >
          <span
            className={cn(
              'h-2 w-2 rounded-full transition-colors duration-300',
              menuOpen ? 'bg-[var(--color-accent-yellow)]' : 'bg-[var(--color-primary-flame)]'
            )}
          />
          <span>{menuOpen ? 'Close' : 'Menu'}</span>
        </button>
      </div>

      {/* Right-Aligned Floating Staggered Menu Stack (Gallery Play Signature Interaction) */}
      <AnimatePresence>
        {menuOpen && (
          <>
            {/* Subtle Backdrop Scrim */}
            <motion.div
              key="gp-menu-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.28 }}
              onClick={() => setMenuOpen(false)}
              className="pointer-events-auto fixed inset-0 z-[-1] bg-[#09090B]/70 backdrop-blur-md"
            />

            {/* Floating Right-Aligned Vertical Stack */}
            <motion.nav
              key="gp-menu-panel"
              initial={{ opacity: 0, y: -18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              aria-label="Primary Navigation"
              className="pointer-events-auto fixed right-[5%] top-[74px] sm:top-[88px] w-[min(90vw,360px)] overflow-hidden rounded-[6px] border border-white/15 bg-[#0E0E12]/95 backdrop-blur-2xl p-5 sm:p-7 shadow-[0_30px_90px_rgba(0,0,0,0.85)]"
            >
              {/* Ambient Flame Thermal Radial Glow inside Menu */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-14 -top-10 h-56 w-56 rounded-full opacity-40 blur-[70px] transition-transform duration-500"
                style={{
                  background:
                    'radial-gradient(circle, #FE5A00 0%, #FAAD36 45%, transparent 72%)',
                  transform:
                    hoveredIdx !== null
                      ? `translateY(${hoveredIdx * 34}px)`
                      : 'translateY(0px)',
                }}
              />

              <div className="relative z-10 flex flex-col">
                <div className="font-gp-mono text-[10px] text-white/45 mb-3 pb-2.5 border-b border-white/10 flex items-center justify-between">
                  <span>NAVIGATION</span>
                  <span className="text-[var(--color-primary-flame)]">19TH EDITION • 2027</span>
                </div>

                <ul className="flex flex-col gap-1">
                  {MENU_ITEMS.map((item, idx) => {
                    const active = isActive(item.to);
                    return (
                      <motion.li
                        key={item.to}
                        initial={{ opacity: 0, y: -16 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{
                          duration: 0.35,
                          delay: idx * 0.04,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                      >
                        <Link
                          to={item.to}
                          onMouseEnter={() => setHoveredIdx(idx)}
                          onMouseLeave={() => setHoveredIdx(null)}
                          onClick={() => setMenuOpen(false)}
                          className={cn(
                            'group flex items-center justify-between py-2.5 px-2.5 rounded-[4px] transition-all duration-300',
                            active
                              ? 'bg-white/[0.08] text-[var(--color-primary-flame)]'
                              : item.isAccent
                                ? 'text-[var(--color-primary-flame)] hover:bg-[var(--color-primary-flame)] hover:text-white mt-1.5 border border-[var(--color-primary-flame)]/45'
                                : 'text-white/90 hover:text-white hover:bg-white/[0.05]'
                          )}
                        >
                          <span className="flex items-center gap-3">
                            <span className="font-gp-mono text-[10px] opacity-45">
                              {item.num}
                            </span>
                            <span className="text-lg sm:text-xl font-medium tracking-tight transition-transform duration-300 group-hover:translate-x-1.5">
                              {item.label}
                            </span>
                            {item.isLive && (
                              <span className="inline-flex items-center gap-1 rounded-full bg-[var(--color-primary-flame)]/20 border border-[var(--color-primary-flame)]/50 px-2 py-0.5 font-gp-mono text-[9px] text-[var(--color-primary-flame)]">
                                <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-primary-flame)] animate-ping" />
                                LIVE
                              </span>
                            )}
                          </span>
                          <ArrowUpRight className="w-4 h-4 opacity-50 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                        </Link>
                      </motion.li>
                    );
                  })}
                </ul>

                <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-[11px] font-gp-mono text-white/50">
                  <span>22–26 JAN 2027</span>
                  <span>FLAME UNIVERSITY</span>
                </div>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
