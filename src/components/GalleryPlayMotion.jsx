import React, { useEffect, useRef, useState, useMemo } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Pause, Play, ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '../utils/cn';
import KurukshetraLogo from './KurukshetraLogo';

const GP_EASE = [0.22, 1, 0.36, 1];

/**
 * 1. GALLERY PLAY SHIMMER PRELOADER
 * Full-screen dark curtain with shimmer-masked FLAME Kurukshetra wordmark + logo,
 * then slides smoothly downward (translateY(100vh)) to reveal the fullscreen hero.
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
    }, prefersReduced ? 200 : 1850);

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
            transition: { duration: 0.78, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[250] flex flex-col items-center justify-center bg-[#09090B] px-6 select-none overflow-hidden"
          aria-label="Loading FLAME Kurukshetra"
        >
          {/* Subtle architectural hairline grid */}
          <div className="pointer-events-none absolute inset-0 gp-arch-grid opacity-45" aria-hidden="true" />

          {/* Warm flame radial aura */}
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
              transition={{ duration: 0.55, ease: GP_EASE }}
              className="mb-5"
            >
              <KurukshetraLogo className="h-16 w-16 sm:h-20 sm:w-20" />
            </motion.div>

            {/* Gallery Play signature shimmer-swept stacked wordmark */}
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
          'absolute h-[320px] w-[320px] sm:h-[480px] sm:w-[480px] rounded-full opacity-20 blur-[110px]',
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
 * 3. BLUR-ON-SCROLL MONUMENTAL HEADING (Gallery Play .blur-on-scroll)
 */
export function BlurRevealLine({ children, delay = 0, className = '' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 'some' });

  return (
    <div ref={ref} className={className}>
      <motion.div
        initial={{ opacity: 0.15, filter: 'blur(12px)', y: 26 }}
        animate={
          inView
            ? { opacity: 1, filter: 'blur(0px)', y: 0 }
            : { opacity: 0.15, filter: 'blur(12px)', y: 26 }
        }
        transition={{ duration: 0.78, delay, ease: GP_EASE }}
      >
        {children}
      </motion.div>
    </div>
  );
}

/**
 * 4. GALLERY PLAY 3D ROTATING EVENTS CAROUSEL (All 35+ Events)
 * Genuine 3D perspective cylinder with staggered vertical editorial rhythm,
 * smooth continuous Y-axis rotation, category filtering, drag/button spin,
 * and click-through straight to each event's RNR & registration view.
 */
export function Events3DCarousel({ events = [] }) {
  const [selectedCat, setSelectedCat] = useState('all');
  const [rotationY, setRotationY] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [pageOffset, setPageOffset] = useState(0);
  const dragStartX = useRef(null);
  const dragStartRot = useRef(0);

  const filtered = useMemo(() => {
    if (selectedCat === 'all') return events;
    return events.filter((e) => e.category === selectedCat);
  }, [events, selectedCat]);

  // Show 12 cards on the 3D cylinder at a time (matching Gallery Play's 12-panel ring)
  // with seamless cycling through all 35+ events
  const ringCount = Math.min(12, Math.max(filtered.length, 1));
  const ringEvents = useMemo(() => {
    if (filtered.length === 0) return [];
    const out = [];
    for (let i = 0; i < ringCount; i++) {
      out.push(filtered[(pageOffset + i) % filtered.length]);
    }
    return out;
  }, [filtered, pageOffset, ringCount]);

  // Smooth continuous auto-rotation
  useEffect(() => {
    if (isPaused) return;
    let raf;
    let last = performance.now();
    const tick = (now) => {
      const dt = Math.min(48, now - last);
      last = now;
      setRotationY((prev) => prev - dt * 0.014);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [isPaused]);

  const handlePointerDown = (e) => {
    dragStartX.current = e.clientX;
    dragStartRot.current = rotationY;
    setIsPaused(true);
  };

  const handlePointerMove = (e) => {
    if (dragStartX.current === null) return;
    const dx = e.clientX - dragStartX.current;
    setRotationY(dragStartRot.current + dx * 0.25);
  };

  const handlePointerUp = () => {
    if (dragStartX.current !== null) {
      dragStartX.current = null;
      setIsPaused(false);
    }
  };

  const radius = typeof window !== 'undefined' && window.innerWidth < 640 ? 235 : 430;
  const angleStep = 360 / ringCount;

  return (
    <div className="relative w-full">
      {/* Category & Ring Controls */}
      <div className="max-w-7xl mx-auto px-[5%] mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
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
              onClick={() => {
                setSelectedCat(cat.id);
                setPageOffset(0);
              }}
              className={cn(
                'shrink-0 rounded-[4px] px-4 py-2 text-xs font-gp-mono transition-all duration-200 border',
                selectedCat === cat.id
                  ? 'bg-[var(--color-primary-flame)] border-[var(--color-primary-flame)] text-white'
                  : 'bg-white/[0.03] border-white/15 text-white/70 hover:text-white hover:border-white/40'
              )}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 self-end sm:self-auto">
          {filtered.length > 12 && (
            <button
              type="button"
              onClick={() => setPageOffset((p) => (p + 6) % filtered.length)}
              className="rounded-[4px] border border-white/20 bg-white/[0.04] hover:border-[var(--color-primary-flame)] px-3.5 py-2 text-[11px] font-gp-mono text-white/85 hover:text-white transition"
            >
              Cycle Next Set ({filtered.length} Total)
            </button>
          )}
          <button
            type="button"
            onClick={() => setRotationY((r) => r + angleStep)}
            aria-label="Rotate left"
            className="h-9 w-9 rounded-[4px] border border-white/20 bg-white/[0.04] hover:border-[var(--color-primary-flame)] flex items-center justify-center text-white transition"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setIsPaused((p) => !p)}
            aria-label={isPaused ? 'Resume rotation' : 'Pause rotation'}
            className="h-9 w-9 rounded-[4px] border border-white/20 bg-white/[0.04] hover:border-[var(--color-primary-flame)] flex items-center justify-center text-white transition"
          >
            {isPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
          </button>
          <button
            type="button"
            onClick={() => setRotationY((r) => r - angleStep)}
            aria-label="Rotate right"
            className="h-9 w-9 rounded-[4px] border border-white/20 bg-white/[0.04] hover:border-[var(--color-primary-flame)] flex items-center justify-center text-white transition"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* 3D Perspective Cylinder Stage */}
      <div
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerUp}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => {
          dragStartX.current = null;
          setIsPaused(false);
        }}
        className="gp-3d-scene relative w-full h-[370px] sm:h-[490px] lg:h-[540px] flex items-center justify-center overflow-hidden cursor-grab active:cursor-grabbing select-none"
      >
        <div
          className="gp-3d-ring relative w-[160px] sm:w-[215px] h-[220px] sm:h-[275px]"
          style={{
            transform: `rotateZ(4deg) rotateX(-5deg) rotateY(${rotationY}deg)`,
          }}
        >
          {ringEvents.map((ev, idx) => {
            const angle = idx * angleStep;
            // Staggered vertical helix rhythm like Gallery Play (top / middle / bottom)
            const yOffset = idx % 3 === 0 ? -42 : idx % 3 === 1 ? 44 : 0;

            return (
              <div
                key={`${ev.id}-${idx}`}
                className="absolute inset-0"
                style={{
                  transform: `rotateY(${angle}deg) translateZ(${radius}px) translateY(${yOffset}px)`,
                  backfaceVisibility: 'visible',
                }}
              >
                <Link
                  to={`/events?event=${ev.id}`}
                  draggable={false}
                  className="group relative block w-full h-full overflow-hidden rounded-[6px] border border-white/20 bg-[#121216] shadow-[0_20px_50px_rgba(0,0,0,0.75)] hover:border-[var(--color-primary-flame)] transition-all duration-300"
                >
                  <img
                    src={ev.image}
                    alt={ev.name}
                    loading="lazy"
                    draggable={false}
                    className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-110"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        'linear-gradient(180deg, rgba(9,9,11,0.12) 0%, rgba(9,9,11,0.35) 50%, rgba(9,9,11,0.92) 100%)',
                    }}
                  />
                  <div className="absolute top-2.5 left-2.5">
                    <span className="inline-block rounded-[3px] bg-[#09090B]/80 backdrop-blur-md border border-white/15 px-2 py-0.5 font-gp-mono text-[9px] text-[var(--color-primary-flame)]">
                      {ev.category}
                    </span>
                  </div>
                  <div className="absolute inset-x-0 bottom-0 p-3 sm:p-4">
                    <h3 className="font-gp-display text-sm sm:text-base text-white group-hover:text-[var(--color-primary-flame)] transition-colors leading-tight">
                      {ev.name}
                    </h3>
                    <div className="mt-1 flex items-center justify-between text-[10px] font-gp-mono text-white/60">
                      <span>View RNRs</span>
                      <ArrowUpRight className="w-3 h-3 text-[var(--color-primary-flame)]" />
                    </div>
                  </div>
                </Link>
              </div>
            );
          })}
        </div>
      </div>

      {/* Complete Quick-Access Index Strip of ALL 35+ Events */}
      <div className="max-w-7xl mx-auto px-[5%] mt-4">
        <div className="flex items-center justify-between mb-2.5 text-[11px] font-gp-mono text-white/50">
          <span>ALL {filtered.length} DISCIPLINES — CLICK ANY EVENT FOR RNRs &amp; REGISTRATION</span>
          <span className="hidden sm:inline">DRAG RING TO SPIN</span>
        </div>
        <div className="flex flex-wrap gap-1.5 sm:gap-2">
          {filtered.map((ev) => (
            <Link
              key={ev.id}
              to={`/events?event=${ev.id}`}
              className="rounded-[4px] border border-white/12 bg-white/[0.03] hover:bg-[var(--color-primary-flame)] hover:border-[var(--color-primary-flame)] px-2.5 py-1 text-[11px] sm:text-xs text-white/75 hover:text-white transition-colors"
            >
              {ev.name}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

/**
 * 5. EXPANDABLE 3-PICTURE COLLAGE (Gallery Play "Creative Precision. Cultural Depth." format)
 * Used for About FLAME University: Arjuna Sports Complex, Culturals & Stage, Management Arena.
 */
export function ExpandableThreeCollage({ panels = [] }) {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="w-full">
      {/* Desktop: Side-by-Side Flex Expansion (33/33/33 -> 25/50/25) */}
      <div className="hidden lg:flex gap-3 h-[560px] w-full">
        {panels.map((panel, idx) => {
          const isExpanded = activeIndex === idx;
          return (
            <div
              key={panel.id}
              onMouseEnter={() => setActiveIndex(idx)}
              onClick={() => setActiveIndex(idx)}
              style={{
                flex: isExpanded ? 2.1 : 1,
                transition: 'flex 0.55s cubic-bezier(0.22, 1, 0.36, 1)',
              }}
              className="relative h-full overflow-hidden rounded-[14px] cursor-pointer bg-[#09090B] border border-black/15"
            >
              <img
                src={panel.image}
                alt={panel.title}
                loading="lazy"
                className="h-full w-full object-cover object-center transition-transform duration-700"
                style={{ transform: isExpanded ? 'scale(1.04)' : 'scale(1)' }}
              />

              {/* Blur Overlay: blurs heavily when collapsed, clears completely on expand */}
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

              {/* Top Index Eyebrow */}
              <div className="absolute top-6 left-6 right-6 flex items-center justify-between">
                <span className="font-gp-mono text-xs text-[var(--color-primary-flame)]">
                  0{idx + 1} / {panel.tag}
                </span>
                <span className="font-gp-mono text-[10px] text-white/60">
                  {isExpanded ? 'ACTIVE' : 'EXPLORE'}
                </span>
              </div>

              {/* Centered Title when collapsed, shifts down neatly when expanded */}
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

                {/* Narrative & Bullets fade in smoothly on expand */}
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
            </div>
          );
        })}
      </div>

      {/* Mobile & Tablet: Tap-to-Expand Vertical Collage */}
      <div className="flex lg:hidden flex-col gap-3 w-full">
        {panels.map((panel, idx) => {
          const isExpanded = activeIndex === idx;
          return (
            <button
              key={panel.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={cn(
                'relative w-full overflow-hidden rounded-[12px] text-left bg-[#09090B] transition-all duration-500 border border-black/15',
                isExpanded ? 'h-[360px] sm:h-[400px]' : 'h-[120px]'
              )}
            >
              <img
                src={panel.image}
                alt={panel.title}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover object-center"
              />
              <div
                className="absolute inset-0 transition-all duration-500"
                style={{
                  backdropFilter: isExpanded ? 'blur(0px)' : 'blur(14px)',
                  WebkitBackdropFilter: isExpanded ? 'blur(0px)' : 'blur(14px)',
                  background: isExpanded
                    ? 'linear-gradient(180deg, rgba(9,9,11,0.2) 0%, rgba(9,9,11,0.92) 100%)'
                    : 'rgba(9,9,11,0.62)',
                }}
              />
              <div className="relative z-10 h-full p-5 flex flex-col justify-between">
                <div className="flex items-center justify-between">
                  <span className="font-gp-mono text-[10px] text-[var(--color-primary-flame)]">
                    0{idx + 1} / {panel.tag}
                  </span>
                  <span className="font-gp-mono text-[10px] text-white/70">
                    {isExpanded ? 'EXPANDED' : 'TAP TO EXPAND'}
                  </span>
                </div>
                <div>
                  <h3 className="font-gp-display text-2xl sm:text-3xl text-white leading-none">
                    {panel.title}
                  </h3>
                  {isExpanded && (
                    <div className="mt-3">
                      <p className="text-xs sm:text-sm text-white/85 font-light leading-relaxed">
                        {panel.desc}
                      </p>
                      <ul className="mt-2.5 space-y-1 text-xs text-white/80">
                        {panel.bullets.map((b) => (
                          <li key={b} className="flex items-center gap-2">
                            <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-primary-flame)] shrink-0" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

/**
 * 6. GALLERY PLAY CREATIVE PLATFORM EDITORIAL + FLOATING IMAGE TRAIL
 * Used for Highlights from Last Edition.
 */
export function EditorialHighlightsTrail({ photos = [] }) {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, amount: 'some' });
  const [trails, setTrails] = useState([]);
  const [activePhotoIdx, setActivePhotoIdx] = useState(0);
  const lastSpawn = useRef(0);
  const photoCounter = useRef(0);

  // Subtle auto-cycle on touch/mobile so users see floating photos even without mouse hover
  useEffect(() => {
    const id = setInterval(() => {
      setActivePhotoIdx((p) => (p + 1) % Math.max(photos.length, 1));
    }, 2600);
    return () => clearInterval(id);
  }, [photos.length]);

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
      className="relative min-h-[78vh] sm:min-h-[88vh] w-full bg-[#09090B] border-b border-white/10 py-20 sm:py-28 px-[5%] flex flex-col justify-between overflow-hidden"
    >
      <ArchitecturalBackdrop glowPosition="center" />

      {/* Interactive Floating Tilted Image Trail (Desktop Cursor) */}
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
      <div className="relative z-10 max-w-6xl mx-auto w-full flex items-center justify-between text-[11px] font-gp-mono text-white/55">
        <span className="text-[var(--color-primary-flame)]">HIGHLIGHTS FROM LAST EDITION</span>
        <span className="hidden sm:inline">MOVE CURSOR TO REVEAL MOMENTS</span>
      </div>

      {/* Center Editorial Split-Word Reveal Statement + Ambient Featured Frame */}
      <div className="relative z-10 max-w-4xl mx-auto my-12 sm:my-16 text-center flex flex-col items-center">
        {/* Soft background spotlight card for mobile & resting state */}
        {photos[activePhotoIdx] && (
          <div className="mb-8 relative w-[220px] sm:w-[260px] aspect-[4/3] overflow-hidden rounded-[8px] border border-white/20 shadow-[0_20px_60px_rgba(254,90,0,0.22)] -rotate-2 transition-all duration-700">
            <img
              src={photos[activePhotoIdx].image}
              alt={photos[activePhotoIdx].title}
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent px-3 py-2 text-left">
              <span className="font-gp-mono text-[10px] text-[var(--color-primary-flame)] block">
                EDITION 18 • 0{activePhotoIdx + 1}
              </span>
              <span className="text-xs font-medium text-white">
                {photos[activePhotoIdx].title}
              </span>
            </div>
          </div>
        )}

        <p className="font-gp-editorial text-2xl sm:text-4xl lg:text-[2.65rem] text-white leading-[1.24] tracking-[-0.02em]">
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

        {/* Dual Gallery Play Buttons */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3.5 w-full sm:w-auto">
          <Link to="/album" className="gp-btn gp-btn-primary w-full sm:w-auto min-w-[210px]">
            <span>Explore Full Album</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
          <Link to="/register" className="gp-btn gp-btn-outline w-full sm:w-auto min-w-[210px]">
            <span>Register Contingent</span>
          </Link>
        </div>
      </div>

      {/* Bottom Interactive Thumbnail Selector for All 9 Highlights */}
      <div className="relative z-10 max-w-6xl mx-auto w-full">
        <div className="flex gap-2.5 overflow-x-auto no-scrollbar pb-1 justify-start sm:justify-center">
          {photos.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActivePhotoIdx(idx)}
              className={cn(
                'relative shrink-0 w-16 h-12 sm:w-20 sm:h-14 overflow-hidden rounded-[4px] border transition-all duration-300',
                activePhotoIdx === idx
                  ? 'border-[var(--color-primary-flame)] scale-105 opacity-100'
                  : 'border-white/15 opacity-55 hover:opacity-90'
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
