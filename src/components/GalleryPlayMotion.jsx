import React, { useEffect, useRef, useState, useMemo } from 'react';
import { motion, AnimatePresence, useInView, useScroll, useTransform } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowUpRight, UserPlus, Radio } from 'lucide-react';
import { cn } from '../utils/cn';
import KurukshetraLogo from './KurukshetraLogo';

const GP_EASE = [0.22, 1, 0.36, 1];

/**
 * 1. GALLERY PLAY SHIMMER PRELOADER
 */
export function GalleryPlayPreloader({ isLoading, onComplete }) {
  useEffect(() => {
    if (!isLoading) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const timer = setTimeout(() => {
      onComplete?.();
    }, prefersReduced ? 200 : 1750);

    return () => clearTimeout(timer);
  }, [isLoading, onComplete]);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          key="gp-preloader"
          initial={{ y: '0%' }}
          exit={{
            y: '100vh',
            transition: { duration: 0.72, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[250] flex flex-col items-center justify-center bg-[#09090B] px-6 select-none overflow-hidden"
          aria-label="Loading FLAME Kurukshetra"
        >
          <div className="pointer-events-none absolute inset-0 gp-arch-grid opacity-45" aria-hidden="true" />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute h-72 w-72 sm:h-96 sm:w-96 rounded-full opacity-35 blur-[95px]"
            style={{
              background:
                'radial-gradient(circle, #FE5A00 0%, #FAAD36 45%, transparent 72%)',
            }}
          />

          <div className="relative z-10 flex flex-col items-center text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, ease: GP_EASE }}
              className="mb-5"
            >
              <KurukshetraLogo className="h-16 w-16 sm:h-20 sm:w-20" />
            </motion.div>

            <div className="flex flex-col items-center leading-none">
              <span className="gp-shimmer-text font-gp-display text-5xl sm:text-7xl lg:text-8xl tracking-[-0.04em]">
                FLAME
              </span>
              <span className="gp-shimmer-text text-3xl sm:text-5xl lg:text-6xl italic font-light tracking-[-0.02em] -mt-1 sm:-mt-2">
                Kurukshetra
              </span>
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              transition={{ delay: 0.25, duration: 0.5 }}
              className="mt-6 font-gp-mono text-[10px] sm:text-xs text-white/60"
            >
              19TH EDITION • 22–26 JAN 2027
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/**
 * 2. GALLERY PLAY ARCHITECTURAL GRID + TRACK ARCS BACKDROP
 */
export function ArchitecturalBackdrop({ glowPosition = 'center' }) {
  const glowPosClass =
    glowPosition === 'top'
      ? 'top-0 left-1/2 -translate-x-1/2'
      : glowPosition === 'right'
        ? 'top-1/2 -right-24 -translate-y-1/2'
        : 'top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2';

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div className="absolute inset-0 gp-arch-grid opacity-55" />
      <svg
        viewBox="0 0 1440 900"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 w-full h-full opacity-[0.14]"
      >
        <circle cx="140" cy="80" r="540" stroke="#FFFFFF" strokeWidth="1" />
        <circle cx="140" cy="80" r="820" stroke="#FFFFFF" strokeWidth="1" />
        <circle cx="1320" cy="860" r="620" stroke="#FE5A00" strokeWidth="1" />
      </svg>
      <div
        className={cn(
          'absolute h-[300px] w-[300px] sm:h-[460px] sm:w-[460px] rounded-full opacity-20 blur-[110px]',
          glowPosClass
        )}
        style={{
          background:
            'radial-gradient(circle, #FE5A00 0%, #FAAD36 45%, transparent 72%)',
        }}
      />
    </div>
  );
}

/**
 * 3. PINNED SMOOTH-SCROLL TEXT-SWAP STAGE (Desktop & Mobile)
 * The viewport stays fixed in place while scrolling smoothly fades out the
 * current headline & content and fades in the next chapter in the exact same spot.
 */
export function PinnedNarrativeStage({ countdown }) {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  // Chapter 1: 0.00 -> 0.34 (Countdown)
  const op1 = useTransform(scrollYProgress, [0, 0.24, 0.34], [1, 1, 0]);
  const y1 = useTransform(scrollYProgress, [0, 0.24, 0.34], [0, 0, -28]);
  const pe1 = useTransform(scrollYProgress, (v) => (v < 0.33 ? 'auto' : 'none'));

  // Chapter 2: 0.32 -> 0.68 (Credibility Stats)
  const op2 = useTransform(scrollYProgress, [0.28, 0.38, 0.62, 0.72], [0, 1, 1, 0]);
  const y2 = useTransform(scrollYProgress, [0.28, 0.38, 0.62, 0.72], [28, 0, 0, -28]);
  const pe2 = useTransform(scrollYProgress, (v) => (v >= 0.33 && v < 0.68 ? 'auto' : 'none'));

  // Chapter 3: 0.68 -> 1.00 (5 Days One Championship)
  const op3 = useTransform(scrollYProgress, [0.66, 0.78, 1], [0, 1, 1]);
  const y3 = useTransform(scrollYProgress, [0.66, 0.78, 1], [28, 0, 0]);
  const pe3 = useTransform(scrollYProgress, (v) => (v >= 0.68 ? 'auto' : 'none'));

  // Progress bar scale
  const progressScale = useTransform(scrollYProgress, [0, 1], [0.08, 1]);

  return (
    <section
      ref={containerRef}
      className="relative w-full h-[260vh] sm:h-[290vh] bg-[#09090B] border-t border-white/10"
    >
      <div className="sticky top-0 h-[100svh] w-full flex flex-col justify-center overflow-hidden px-4 sm:px-[5%]">
        <ArchitecturalBackdrop glowPosition="top" />

        {/* Subtle Progress Track at Bottom of Pinned Viewport */}
        <div className="absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 z-20 flex items-center gap-3">
          <span className="font-gp-mono text-[10px] text-white/50">SCROLL TO EXPLORE</span>
          <div className="w-24 sm:w-36 h-[2px] bg-white/15 overflow-hidden rounded-full">
            <motion.div
              style={{ scaleX: progressScale, transformOrigin: 'left' }}
              className="h-full w-full bg-[var(--color-primary-flame)]"
            />
          </div>
        </div>

        {/* Overlapping Pinned Stage Container */}
        <div className="relative z-10 max-w-6xl mx-auto w-full min-h-[420px] sm:min-h-[480px] flex items-center justify-center">
          {/* STAGE 01: COUNTDOWN */}
          <motion.div
            style={{ opacity: op1, y: y1, pointerEvents: pe1 }}
            className="absolute inset-0 flex flex-col items-center justify-center text-center"
          >
            <span className="font-gp-mono text-[10px] sm:text-xs text-[var(--color-primary-flame)] mb-3">
              01 / 03 • OFFICIAL COUNTDOWN • 22ND–26TH JANUARY 2027
            </span>
            <h2 className="font-gp-display text-[2.25rem] min-[390px]:text-[2.7rem] sm:text-[4.6rem] lg:text-[6.2rem] text-white leading-[0.88] tracking-[-0.03em] max-w-5xl">
              GLORY THAT SPEAKS{' '}
              <span className="text-[var(--color-primary-flame)]">LOUDER</span> THAN WORDS.
            </h2>

            <div className="mt-8 sm:mt-12 grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-5 w-full max-w-3xl">
              {[
                { value: String(countdown.days).padStart(2, '0'), label: 'DAYS', accent: '#FE5A00' },
                { value: String(countdown.hours).padStart(2, '0'), label: 'HOURS', accent: '#FAAD36' },
                { value: String(countdown.minutes).padStart(2, '0'), label: 'MINUTES', accent: '#FFFFFF' },
                { value: String(countdown.seconds).padStart(2, '0'), label: 'SECONDS', accent: '#FE5A00' },
              ].map((unit) => (
                <div
                  key={unit.label}
                  className="rounded-[6px] border border-white/15 bg-[#121216]/90 backdrop-blur-md py-4 px-3 sm:p-6 flex flex-col items-center justify-center"
                  style={{ borderTop: `2px solid ${unit.accent}` }}
                >
                  <span className="font-gp-display text-3xl sm:text-5xl text-white tabular-nums leading-none">
                    {unit.value}
                  </span>
                  <span
                    className="mt-1.5 font-gp-mono text-[9px] sm:text-xs"
                    style={{ color: unit.accent }}
                  >
                    {unit.label}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* STAGE 02: SCALE & CREDIBILITY */}
          <motion.div
            style={{ opacity: op2, y: y2, pointerEvents: pe2 }}
            className="absolute inset-0 flex flex-col items-center justify-center text-center"
          >
            <span className="font-gp-mono text-[10px] sm:text-xs text-[var(--color-primary-flame)] mb-3">
              02 / 03 • SCALE OF THE BATTLEGROUND
            </span>
            <h2 className="font-gp-display text-[2.15rem] min-[390px]:text-[2.5rem] sm:text-[4.2rem] lg:text-[5.5rem] text-white leading-[0.88] tracking-[-0.03em] max-w-5xl">
              INDIA&apos;S PREMIER{' '}
              <span className="text-[var(--color-primary-flame)]">COLLEGIATE</span> CONCLAVE.
            </h2>

            <div className="mt-7 sm:mt-11 grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-5 w-full">
              {[
                {
                  number: '50+',
                  label: 'Universities',
                  sub: 'National contingents competing for overall glory',
                  accent: '#FE5A00',
                },
                {
                  number: '8.5K+',
                  label: 'Athletes',
                  sub: 'Players, artists, and strategists on campus',
                  accent: '#FAAD36',
                },
                {
                  number: '35+',
                  label: 'Disciplines',
                  sub: 'Sports, Cultural & Management arenas',
                  accent: '#FFFFFF',
                },
                {
                  number: '₹10L+',
                  label: 'Prize Pool',
                  sub: 'Cash awards, trophies & seed grants',
                  accent: '#FE5A00',
                },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-[6px] border border-white/12 bg-[#121216]/90 p-3.5 sm:p-6 text-left flex flex-col justify-between"
                  style={{ borderTop: `2px solid ${stat.accent}` }}
                >
                  <div>
                    <div
                      className="font-gp-display text-3xl sm:text-5xl leading-none"
                      style={{ color: stat.accent }}
                    >
                      {stat.number}
                    </div>
                    <div className="mt-2 text-xs sm:text-sm font-semibold uppercase tracking-wide text-white">
                      {stat.label}
                    </div>
                  </div>
                  <p className="mt-1.5 text-[11px] sm:text-xs text-white/60 font-light leading-snug hidden sm:block">
                    {stat.sub}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* STAGE 03: FIVE DAYS ONE CHAMPIONSHIP */}
          <motion.div
            style={{ opacity: op3, y: y3, pointerEvents: pe3 }}
            className="absolute inset-0 flex flex-col items-center justify-center text-center"
          >
            <span className="font-gp-mono text-[10px] sm:text-xs text-[var(--color-primary-flame)] mb-3">
              03 / 03 • FLAME UNIVERSITY • 70-ACRE CAMPUS
            </span>
            <h2 className="font-gp-display text-[2.3rem] min-[390px]:text-[2.8rem] sm:text-[4.8rem] lg:text-[6.2rem] text-white leading-[0.88] tracking-[-0.03em] max-w-4xl">
              FIVE DAYS.{' '}
              <span className="text-[var(--color-primary-flame)]">ONE</span> CHAMPIONSHIP.
            </h2>
            <p className="mt-4 sm:mt-6 text-sm sm:text-lg text-white/75 font-light max-w-xl leading-relaxed">
              Follow real-time fixtures on our Live Scores Hub or lock in your university&apos;s contingent slot before registrations close.
            </p>
            <div className="mt-7 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 w-full sm:w-auto">
              <Link to="/register" className="gp-btn gp-btn-flame w-full sm:w-auto">
                <UserPlus className="w-4 h-4 shrink-0" />
                <span>Register Your Contingent</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" />
              </Link>
              <Link to="/live-events" className="gp-btn gp-btn-outline w-full sm:w-auto">
                <Radio className="w-4 h-4 text-[var(--color-primary-flame)] shrink-0" />
                <span>Open Live Scores Hub</span>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/**
 * 4. CONTINUOUS 3-ROW STACKED EVENTS SHOWCASE (ALL 35+ EVENTS, ZERO OVERLAP)
 * - NEVER pauses on hover; moving mouse over the tracks smoothly speeds them up!
 * - Zero tags below, zero "Cycle Next Set" button — ALL events live right in the 3 rows.
 * - Drag-safe click guard prevents accidental opens while gliding/scrolling.
 */
function StackedMarqueeRow({ items, direction = 1, speedMultiplierRef, onSelectEvent }) {
  const trackRef = useRef(null);
  const offsetRef = useRef(0);
  const pointerDownPos = useRef(null);

  // Duplicate list for seamless infinite loop
  const doubled = useMemo(() => [...items, ...items], [items]);

  useEffect(() => {
    let raf;
    let last = performance.now();

    const tick = (now) => {
      const dt = Math.min(48, now - last) / 1000;
      last = now;

      const el = trackRef.current;
      if (el) {
        const halfWidth = el.scrollWidth / 2;
        if (halfWidth > 0) {
          const basePxPerSec = 36;
          const mult = speedMultiplierRef.current || 1;
          offsetRef.current += direction * basePxPerSec * mult * dt;

          // Wrap seamlessly between -halfWidth and 0
          if (offsetRef.current <= -halfWidth) {
            offsetRef.current += halfWidth;
          } else if (offsetRef.current > 0) {
            offsetRef.current -= halfWidth;
          }

          el.style.transform = `translate3d(${offsetRef.current}px, 0, 0)`;
        }
      }
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [direction, speedMultiplierRef, items.length]);

  return (
    <div className="w-full overflow-hidden py-1.5">
      <div ref={trackRef} className="flex w-max gap-3 sm:gap-4 will-change-transform">
        {doubled.map((ev, idx) => (
          <div
            key={`${ev.id}-${idx}`}
            onPointerDown={(e) => {
              pointerDownPos.current = { x: e.clientX, y: e.clientY };
            }}
            onPointerUp={(e) => {
              if (!pointerDownPos.current) return;
              const dx = Math.abs(e.clientX - pointerDownPos.current.x);
              const dy = Math.abs(e.clientY - pointerDownPos.current.y);
              pointerDownPos.current = null;
              // Intentional click only (prevents accidental opens while gliding/dragging)
              if (dx < 5 && dy < 5) {
                onSelectEvent(ev.id);
              }
            }}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onSelectEvent(ev.id);
              }
            }}
            className="group relative w-[185px] sm:w-[240px] lg:w-[270px] h-[135px] sm:h-[168px] lg:h-[185px] shrink-0 overflow-hidden rounded-[6px] border border-white/15 bg-[#121216] hover:border-[var(--color-primary-flame)] transition-colors duration-300 cursor-pointer select-none"
          >
            <img
              src={ev.image}
              alt={ev.name}
              loading="lazy"
              draggable={false}
              className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(180deg, rgba(9,9,11,0.15) 0%, rgba(9,9,11,0.45) 50%, rgba(9,9,11,0.92) 100%)',
              }}
            />
            <div className="absolute top-2.5 left-2.5">
              <span className="inline-block rounded-[3px] bg-[#09090B]/80 backdrop-blur-sm border border-white/15 px-2 py-0.5 font-gp-mono text-[9px] text-[var(--color-primary-flame)]">
                {ev.category}
              </span>
            </div>
            <div className="absolute inset-x-0 bottom-0 p-3 sm:p-3.5 flex items-end justify-between gap-2">
              <h3 className="font-gp-display text-sm sm:text-base lg:text-lg text-white group-hover:text-[var(--color-primary-flame)] transition-colors leading-[1.05] line-clamp-2">
                {ev.name}
              </h3>
              <ArrowUpRight className="w-3.5 h-3.5 text-[var(--color-primary-flame)] shrink-0 opacity-75 group-hover:opacity-100" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function EventsStackedShowcase({ events = [] }) {
  const navigate = useNavigate();
  const [selectedCat, setSelectedCat] = useState('all');
  const speedMultiplierRef = useRef(1);

  const filtered = useMemo(() => {
    if (selectedCat === 'all') return events;
    return events.filter((e) => e.category === selectedCat);
  }, [events, selectedCat]);

  // Split all events evenly across 3 non-overlapping stacked tracks
  const [row1, row2, row3] = useMemo(() => {
    if (filtered.length <= 6) {
      return [filtered, filtered, []];
    }
    const r1 = [];
    const r2 = [];
    const r3 = [];
    filtered.forEach((ev, idx) => {
      if (idx % 3 === 0) r1.push(ev);
      else if (idx % 3 === 1) r2.push(ev);
      else r3.push(ev);
    });
    return [r1, r2, r3];
  }, [filtered]);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / Math.max(rect.width, 1);
    // Smoothly speeds up from 1.7x in the center to 2.9x near the edges — NEVER stops!
    const edgeFactor = Math.abs(relX - 0.5) * 2;
    speedMultiplierRef.current = 1.7 + edgeFactor * 1.25;
  };

  const handleMouseLeave = () => {
    speedMultiplierRef.current = 1;
  };

  const handleSelectEvent = (id) => {
    navigate(`/events?event=${id}`);
  };

  return (
    <div className="relative w-full">
      {/* Category Filter Pills (Clean wrapping, zero bottom tags) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-[5%] mb-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {[
            { id: 'all', label: `All Disciplines (${events.length})` },
            { id: 'sports', label: 'Sports' },
            { id: 'cultural', label: 'Cultural' },
            { id: 'management', label: 'Management' },
          ].map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCat(cat.id)}
              className={cn(
                'rounded-[4px] px-3.5 py-2 text-[11px] sm:text-xs font-gp-mono transition-all duration-200 border',
                selectedCat === cat.id
                  ? 'bg-[var(--color-primary-flame)] border-[var(--color-primary-flame)] text-white'
                  : 'bg-white/[0.03] border-white/15 text-white/70 hover:text-white hover:border-white/40'
              )}
            >
              {cat.label}
            </button>
          ))}
        </div>
        <span className="hidden md:inline font-gp-mono text-[10px] text-white/45">
          HOVER TO ACCELERATE • CLICK ANY CARD FOR RNRs
        </span>
      </div>

      {/* 3 Stacked Continuous Counter-Scrolling Non-Overlapping Rows */}
      <div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="w-full space-y-2.5 sm:space-y-3.5"
      >
        {row1.length > 0 && (
          <StackedMarqueeRow
            items={row1}
            direction={-1}
            speedMultiplierRef={speedMultiplierRef}
            onSelectEvent={handleSelectEvent}
          />
        )}
        {row2.length > 0 && (
          <StackedMarqueeRow
            items={row2}
            direction={1}
            speedMultiplierRef={speedMultiplierRef}
            onSelectEvent={handleSelectEvent}
          />
        )}
        {row3.length > 0 && (
          <StackedMarqueeRow
            items={row3}
            direction={-1}
            speedMultiplierRef={speedMultiplierRef}
            onSelectEvent={handleSelectEvent}
          />
        )}
      </div>
    </div>
  );
}

/**
 * 5. ABOUT FLAME UNIVERSITY — 3-PANEL COLLAGE
 * - Desktop: Gallery Play smooth hover-expanding 3-panel collage
 * - Mobile: 3 clean, normal, static clickable cards (no expand/contract jitter!)
 */
export function ExpandableThreeCollage({ panels = [] }) {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="w-full">
      {/* Desktop: Side-by-Side Flex Expansion */}
      <div className="hidden lg:flex gap-3 h-[560px] w-full">
        {panels.map((panel, idx) => {
          const isExpanded = activeIndex === idx;
          return (
            <Link
              key={panel.id}
              to={panel.to || '/events'}
              onMouseEnter={() => setActiveIndex(idx)}
              style={{
                flex: isExpanded ? 2.1 : 1,
                transition: 'flex 0.55s cubic-bezier(0.22, 1, 0.36, 1)',
              }}
              className="relative h-full overflow-hidden rounded-[14px] bg-[#09090B] border border-black/15"
            >
              <img
                src={panel.image}
                alt={panel.title}
                loading="lazy"
                className="h-full w-full object-cover object-center transition-transform duration-700"
                style={{ transform: isExpanded ? 'scale(1.04)' : 'scale(1)' }}
              />
              <div
                className="absolute inset-0 transition-all duration-500"
                style={{
                  backdropFilter: isExpanded ? 'blur(0px)' : 'blur(16px)',
                  WebkitBackdropFilter: isExpanded ? 'blur(0px)' : 'blur(16px)',
                  background: isExpanded
                    ? 'linear-gradient(180deg, rgba(9,9,11,0.14) 0%, rgba(9,9,11,0.45) 55%, rgba(9,9,11,0.92) 100%)'
                    : 'linear-gradient(180deg, rgba(9,9,11,0.45) 0%, rgba(9,9,11,0.72) 100%)',
                }}
              />
              <div className="absolute top-6 left-6 right-6 flex items-center justify-between">
                <span className="font-gp-mono text-xs text-[var(--color-primary-flame)]">
                  0{idx + 1} / {panel.tag}
                </span>
                <span className="font-gp-mono text-[10px] text-white/60">
                  {isExpanded ? 'EXPLORE ARENA →' : 'HOVER'}
                </span>
              </div>
              <div
                className={cn(
                  'absolute inset-x-7 transition-all duration-500 flex flex-col',
                  isExpanded
                    ? 'bottom-8 justify-end text-left'
                    : 'inset-y-0 justify-center text-center'
                )}
              >
                <h3 className="font-gp-display text-2xl xl:text-4xl text-white leading-[0.94]">
                  {panel.title}
                </h3>
                <div
                  className={cn(
                    'overflow-hidden transition-all duration-500',
                    isExpanded ? 'max-h-64 opacity-100 mt-4' : 'max-h-0 opacity-0 mt-0'
                  )}
                >
                  <p className="text-sm sm:text-base text-white/85 font-light leading-relaxed max-w-lg">
                    {panel.desc}
                  </p>
                  <ul className="mt-4 space-y-1.5 text-xs sm:text-sm text-white/80">
                    {panel.bullets.map((b) => (
                      <li key={b} className="flex items-center gap-2.5">
                        <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-primary-flame)] shrink-0" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Link>
          );
        })}
      </div>

      {/* Mobile & Tablet: Clean Static Clickable Cards (Zero Expand/Contract Mess) */}
      <div className="grid grid-cols-1 sm:grid-cols-3 lg:hidden gap-4 w-full">
        {panels.map((panel, idx) => (
          <Link
            key={panel.id}
            to={panel.to || '/events'}
            className="group overflow-hidden rounded-[10px] bg-[#09090B] text-white border border-black/15 shadow-lg flex flex-col"
          >
            <div className="relative h-48 w-full overflow-hidden">
              <img
                src={panel.image}
                alt={panel.title}
                loading="lazy"
                className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(9,9,11,0.12) 0%, rgba(9,9,11,0.88) 100%)',
                }}
              />
              <div className="absolute top-3 left-3">
                <span className="rounded-[3px] bg-[#09090B]/85 px-2.5 py-1 font-gp-mono text-[10px] text-[var(--color-primary-flame)]">
                  0{idx + 1} / {panel.tag}
                </span>
              </div>
              <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between gap-2">
                <h3 className="font-gp-display text-2xl text-white leading-none">
                  {panel.title}
                </h3>
                <ArrowUpRight className="w-4 h-4 text-[var(--color-primary-flame)] shrink-0" />
              </div>
            </div>
            <div className="p-4 flex-1 flex flex-col justify-between gap-3">
              <p className="text-xs text-white/75 font-light leading-relaxed">
                {panel.desc}
              </p>
              <ul className="space-y-1 text-[11px] text-white/80">
                {panel.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-primary-flame)] shrink-0 mt-1.5" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

/**
 * 6. HIGHLIGHTS FROM LAST EDITION
 * - Desktop: Gallery Play editorial statement + cursor-reactive tilted photo trail
 * - Mobile: Clean horizontal swipe gallery scroll
 */
export function EditorialHighlightsTrail({ photos = [] }) {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, amount: 'some' });
  const [trails, setTrails] = useState([]);
  const [activePhotoIdx, setActivePhotoIdx] = useState(0);
  const lastSpawn = useRef(0);
  const photoCounter = useRef(0);

  const handleMouseMove = (e) => {
    if (photos.length === 0) return;
    const now = performance.now();
    if (now - lastSpawn.current < 160) return;
    lastSpawn.current = now;

    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const photo = photos[photoCounter.current % photos.length];
    photoCounter.current += 1;

    const id = now + Math.random();
    const rotate = (Math.random() - 0.5) * 18;

    setTrails((prev) => [...prev.slice(-6), { id, x, y, rotate, photo }]);
    setTimeout(() => {
      setTrails((prev) => prev.filter((t) => t.id !== id));
    }, 1150);
  };

  const statement =
    'Highlights from the last edition — where floodlit arenas, amphitheater nights, and inter-university rivalries collided into five unforgettable days of pure campus culture.';
  const words = statement.split(' ');

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      className="relative w-full bg-[#09090B] border-b border-white/10 py-16 sm:py-28 px-4 sm:px-[5%] flex flex-col justify-between overflow-hidden"
    >
      <ArchitecturalBackdrop glowPosition="center" />

      {/* Desktop: Interactive Floating Tilted Image Trail */}
      <div className="pointer-events-none absolute inset-0 z-[5] hidden md:block overflow-hidden">
        <AnimatePresence>
          {trails.map((item) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.72, rotate: item.rotate }}
              animate={{ opacity: 0.88, scale: 1, rotate: item.rotate }}
              exit={{ opacity: 0, scale: 0.85 }}
              transition={{ duration: 0.45, ease: GP_EASE }}
              style={{
                left: item.x - 105,
                top: item.y - 125,
              }}
              className="absolute w-[210px] h-[250px] overflow-hidden rounded-[6px] border border-white/25 shadow-[0_24px_60px_rgba(0,0,0,0.8)]"
            >
              <img
                src={item.photo.image}
                alt={item.photo.title}
                className="h-full w-full object-cover"
              />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Top Eyebrow */}
      <div className="relative z-10 max-w-6xl mx-auto w-full flex items-center justify-between text-[10px] sm:text-[11px] font-gp-mono text-white/55">
        <span className="text-[var(--color-primary-flame)]">HIGHLIGHTS FROM LAST EDITION</span>
        <span className="hidden md:inline">MOVE CURSOR TO REVEAL MOMENTS</span>
        <span className="md:hidden">SWIPE GALLERY →</span>
      </div>

      {/* MOBILE: Clean Horizontal Swipe Gallery */}
      <div className="relative z-10 md:hidden mt-6">
        <h2 className="font-gp-display text-3xl text-white leading-[0.92] mb-5">
          RELIVE <span className="text-[var(--color-primary-flame)]">EDITION 18</span>
        </h2>

        <div className="flex gap-3.5 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-2 -mx-4 px-4">
          {photos.map((item, idx) => (
            <Link
              key={item.id}
              to="/album"
              className="snap-start shrink-0 w-[260px] overflow-hidden rounded-[8px] border border-white/15 bg-[#121216]"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  loading={idx < 3 ? 'eager' : 'lazy'}
                  className="h-full w-full object-cover"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(180deg, transparent 40%, rgba(9,9,11,0.88) 100%)',
                  }}
                />
                <div className="absolute bottom-3 left-3 right-3">
                  <span className="font-gp-mono text-[9px] text-[var(--color-primary-flame)] block">
                    EDITION 18 • 0{idx + 1}
                  </span>
                  <span className="text-sm font-medium text-white leading-tight block mt-0.5">
                    {item.title}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-6 flex flex-col gap-2.5">
          <Link to="/album" className="gp-btn gp-btn-primary w-full">
            <span>Explore Full Album</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
          <Link to="/register" className="gp-btn gp-btn-outline w-full">
            <span>Register Contingent</span>
          </Link>
        </div>
      </div>

      {/* DESKTOP: Editorial Split-Word Statement + Floating Trail */}
      <div className="relative z-10 hidden md:flex max-w-4xl mx-auto my-14 text-center flex-col items-center">
        <p className="font-gp-editorial text-3xl lg:text-[2.65rem] text-white leading-[1.24] tracking-[-0.02em]">
          {words.map((word, idx) => (
            <motion.span
              key={`${word}-${idx}`}
              initial={{ opacity: 0.22 }}
              animate={inView ? { opacity: 1 } : { opacity: 0.22 }}
              transition={{ duration: 0.45, delay: Math.min(idx * 0.035, 1.1) }}
              className="inline-block mr-[0.26em]"
            >
              {word}
            </motion.span>
          ))}
        </p>

        <div className="mt-10 flex items-center justify-center gap-4">
          <Link to="/album" className="gp-btn gp-btn-primary min-w-[210px]">
            <span>Explore Full Album</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
          <Link to="/register" className="gp-btn gp-btn-outline min-w-[210px]">
            <span>Register Contingent</span>
          </Link>
        </div>
      </div>

      {/* Desktop Bottom Thumbnail Strip */}
      <div className="relative z-10 hidden md:block max-w-6xl mx-auto w-full">
        <div className="flex gap-2.5 justify-center">
          {photos.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActivePhotoIdx(idx)}
              className={cn(
                'relative shrink-0 w-20 h-14 overflow-hidden rounded-[4px] border transition-all duration-300',
                activePhotoIdx === idx
                  ? 'border-[var(--color-primary-flame)] scale-105 opacity-100'
                  : 'border-white/15 opacity-60 hover:opacity-100'
              )}
              aria-label={item.title}
            >
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
