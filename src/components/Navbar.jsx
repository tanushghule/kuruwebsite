import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  X,
  FileText,
  Trophy,
  Radio,
  Users,
  HelpCircle,
} from 'lucide-react';
import { cn } from '../utils/cn';
import KurukshetraLogo from './KurukshetraLogo';

const MEGA_MENU_GROUPS = [
  {
    num: '01',
    title: 'Events & RNRs',
    icon: Trophy,
    primaryTo: '/events',
    links: [
      { label: 'All Events & Rulebooks (35+)', to: '/events' },
      { label: 'Sports Arena Events', to: '/events?category=sports' },
      { label: 'Cultural Stage Events', to: '/events?category=cultural' },
      { label: 'Management & Conclave', to: '/events?category=management' },
      { label: 'Basketball RNRs', to: '/events?event=basketball' },
      { label: 'Football RNRs', to: '/events?event=football' },
    ],
  },
  {
    num: '02',
    title: 'Live Scores & Hub',
    icon: Radio,
    primaryTo: '/live-events',
    isLive: true,
    links: [
      { label: 'Live Matches Kiosk Hub', to: '/live-events', badge: 'LIVE' },
      { label: 'Upcoming Matches Today', to: '/live-events' },
      { label: 'University Medal Tally', to: '/live-events' },
      { label: 'Scorer & Tournament Admin', to: '/live-events' },
    ],
  },
  {
    num: '03',
    title: 'Festival Hub',
    icon: Users,
    primaryTo: '/committee',
    links: [
      { label: 'Home Overview', to: '/' },
      { label: 'Organizing Committee (OC)', to: '/committee' },
      { label: 'Stories & Chronicles', to: '/blog' },
      { label: 'Edition 18 Highlights Album', to: '/album' },
    ],
  },
  {
    num: '04',
    title: 'Register & Support',
    icon: HelpCircle,
    primaryTo: '/register',
    links: [
      { label: 'Register Your Contingent', to: '/register', accent: true },
      { label: 'Frequently Asked Questions', to: '/faq' },
      { label: 'Contact & Student POCs', to: '/contact' },
      {
        label: 'Download General Brochure',
        href: '/kuru-general-brochure.pdf',
        download: 'FLAME_Kurukshetra_2027_General_Brochure.pdf',
      },
    ],
  },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  // Close on route change
  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname, location.search]);

  // Lock body scroll & support Escape when full-screen menu is open
  useEffect(() => {
    if (typeof document === 'undefined') return;
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  return (
    <>
      {/* Fixed Minimal Floating Header */}
      <header className="fixed top-0 left-0 right-0 z-[160] pointer-events-none">
        <div className="w-full px-4 sm:px-[5%] py-3.5 sm:py-5 flex items-center justify-between">
          {/* Left: Kurukshetra Brand Mark */}
          <Link
            to="/"
            onClick={() => setMenuOpen(false)}
            className="pointer-events-auto group inline-flex items-center gap-2.5 bg-[#09090B]/75 hover:bg-[#09090B] backdrop-blur-md border border-white/12 px-2.5 sm:px-3 py-1.5 rounded-[4px] transition-all duration-300"
          >
            <KurukshetraLogo className="h-8 w-8 sm:h-9 sm:w-9 transition-transform duration-300 group-hover:scale-105" />
            <div className="flex flex-col leading-none">
              <span className="font-gp-display text-sm sm:text-base font-bold tracking-tight text-white">
                FLAME
              </span>
              <span className="text-[11px] sm:text-sm italic font-light tracking-wide text-[var(--color-primary-flame)] -mt-0.5">
                Kurukshetra
              </span>
            </div>
          </Link>

          {/* Right: Full-Screen Menu Toggle */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className={cn(
              'pointer-events-auto inline-flex items-center gap-2.5 backdrop-blur-md border px-4 sm:px-5 py-2.5 rounded-[4px] text-xs sm:text-sm font-medium tracking-wider uppercase transition-all duration-300',
              menuOpen
                ? 'bg-[var(--color-primary-flame)] border-[var(--color-primary-flame)] text-white'
                : 'bg-[#09090B]/75 hover:bg-[#09090B] border-white/15 hover:border-[var(--color-primary-flame)] text-white'
            )}
          >
            {menuOpen ? (
              <>
                <X className="w-4 h-4" />
                <span>Close</span>
              </>
            ) : (
              <>
                <span className="h-2 w-2 rounded-full bg-[var(--color-primary-flame)]" />
                <span>Menu</span>
              </>
            )}
          </button>
        </div>
      </header>

      {/* Decathlon-Style Full-Screen Expandable Mega-Menu Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="fullscreen-megamenu"
            initial={{ opacity: 0, y: -24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[150] bg-[#09090B]/[0.98] backdrop-blur-2xl overflow-y-auto overflow-x-hidden overscroll-contain"
          >
            {/* Subtle Architectural Grid + Flame Thermal Glow */}
            <div className="pointer-events-none fixed inset-0 gp-arch-grid opacity-45" aria-hidden="true" />
            <div
              aria-hidden="true"
              className="pointer-events-none fixed -right-24 top-1/3 h-80 w-80 rounded-full opacity-25 blur-[110px]"
              style={{
                background: 'radial-gradient(circle, #FE5A00 0%, #FAAD36 50%, transparent 72%)',
              }}
            />

            <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-[5%] pt-24 sm:pt-32 pb-16 min-h-screen flex flex-col justify-between">
              <div>
                {/* Top Directory Eyebrow */}
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 sm:pb-8 border-b border-white/12">
                  <div>
                    <span className="font-gp-mono text-[10px] sm:text-xs text-[var(--color-primary-flame)] block mb-2">
                      FULL SITE DIRECTORY • 19TH EDITION
                    </span>
                    <h2 className="font-gp-display text-3xl sm:text-5xl text-white leading-none">
                      EXPLORE <span className="text-[var(--color-primary-flame)]">KURUKSHETRA</span>
                    </h2>
                  </div>
                  <div className="flex items-center gap-3">
                    <Link
                      to="/register"
                      onClick={() => setMenuOpen(false)}
                      className="gp-btn gp-btn-flame text-xs sm:text-sm py-3 px-5 w-full sm:w-auto"
                    >
                      <span>Register Contingent</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>

                {/* 4-Column Full-Screen Mega-Menu Grid (Stacks cleanly on Mobile) */}
                <div className="mt-8 sm:mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10">
                  {MEGA_MENU_GROUPS.map((group, gIdx) => {
                    const IconComp = group.icon;
                    return (
                      <motion.div
                        key={group.num}
                        initial={{ opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.35, delay: gIdx * 0.06 }}
                        className="flex flex-col"
                      >
                        <div className="flex items-center justify-between pb-3 mb-4 border-b border-white/15">
                          <Link
                            to={group.primaryTo}
                            onClick={() => setMenuOpen(false)}
                            className="flex items-center gap-2.5 group"
                          >
                            <span className="font-gp-mono text-[11px] text-[var(--color-primary-flame)]">
                              {group.num}
                            </span>
                            <h3 className="font-gp-display text-xl sm:text-2xl text-white group-hover:text-[var(--color-primary-flame)] transition-colors">
                              {group.title}
                            </h3>
                          </Link>
                          <IconComp className="w-4 h-4 text-[var(--color-primary-flame)] shrink-0" />
                        </div>

                        <ul className="space-y-1.5">
                          {group.links.map((item) => (
                            <li key={item.label}>
                              {item.href ? (
                                <a
                                  href={item.href}
                                  download={item.download}
                                  onClick={() => setMenuOpen(false)}
                                  className="group flex items-center justify-between py-2 px-2.5 -mx-2.5 rounded-[4px] text-sm sm:text-[15px] text-white/75 hover:text-white hover:bg-white/[0.05] transition"
                                >
                                  <span className="flex items-center gap-2">
                                    <FileText className="w-3.5 h-3.5 text-[var(--color-primary-flame)] shrink-0" />
                                    <span>{item.label}</span>
                                  </span>
                                  <ArrowUpRight className="w-3.5 h-3.5 opacity-40 group-hover:opacity-100 text-[var(--color-primary-flame)]" />
                                </a>
                              ) : (
                                <Link
                                  to={item.to}
                                  onClick={() => setMenuOpen(false)}
                                  className={cn(
                                    'group flex items-center justify-between py-2 px-2.5 -mx-2.5 rounded-[4px] text-sm sm:text-[15px] transition',
                                    item.accent
                                      ? 'text-[var(--color-primary-flame)] font-semibold hover:bg-[var(--color-primary-flame)] hover:text-white'
                                      : 'text-white/80 hover:text-white hover:bg-white/[0.05]'
                                  )}
                                >
                                  <span className="flex items-center gap-2">
                                    <span>{item.label}</span>
                                    {item.badge && (
                                      <span className="inline-flex items-center gap-1 rounded-full bg-[var(--color-primary-flame)]/20 border border-[var(--color-primary-flame)]/50 px-2 py-0.5 font-gp-mono text-[9px] text-[var(--color-primary-flame)]">
                                        <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-primary-flame)] animate-ping" />
                                        {item.badge}
                                      </span>
                                    )}
                                  </span>
                                  <ArrowUpRight className="w-3.5 h-3.5 opacity-35 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                                </Link>
                              )}
                            </li>
                          ))}
                        </ul>
                      </motion.div>
                    );
                  })}
                </div>
              </div>

              {/* Bottom Info Strip */}
              <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[11px] font-gp-mono text-white/50">
                <span>FLAME UNIVERSITY • 22ND–26TH JANUARY 2027 • PUNE</span>
                <div className="flex items-center gap-4">
                  <a
                    href="https://www.instagram.com/flamekurukshetra"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition"
                  >
                    Instagram
                  </a>
                  <a
                    href="https://www.linkedin.com/in/flamekurukshetra2027/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition"
                  >
                    LinkedIn
                  </a>
                  <a
                    href="https://www.youtube.com/@KurukshetraFLAME"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition"
                  >
                    YouTube
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
