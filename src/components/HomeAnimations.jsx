import React, { useEffect, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { cn } from '../utils/cn';

const CAMBUUR_EASE = [0.33, 1, 0.68, 1];
const CURTAIN_EASE = [0.76, 0, 0.24, 1];

/**
 * Full-screen Kurukshetra Preloader
 * Replaces Cambuur's 0-100% counter with:
 * - Beating Kurukshetra official logo + glowing ember pulse
 * - Animated SVG flame ring draw
 * - SVG stroke-to-fill reveal of "KURUKSHETRA"
 */
export function KurukshetraPreloader({ isLoading, onComplete }) {
  useEffect(() => {
    if (!isLoading) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const duration = prefersReduced ? 250 : 1950;
    const timer = setTimeout(() => {
      onComplete?.();
    }, duration);

    return () => clearTimeout(timer);
  }, [isLoading, onComplete]);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          key="kuru-preloader"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: 0.42, ease: CAMBUUR_EASE },
          }}
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-[#09090B] px-6 select-none overflow-hidden"
          aria-label="Loading FLAME Kurukshetra"
        >
          {/* Subtle ambient radial flame glow */}
          <motion.div
            aria-hidden="true"
            animate={{
              scale: [1, 1.18, 1],
              opacity: [0.22, 0.42, 0.22],
            }}
            transition={{
              duration: 1.6,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="pointer-events-none absolute h-72 w-72 sm:h-96 sm:w-96 rounded-full"
            style={{
              background:
                'radial-gradient(circle, rgba(254,90,0,0.45) 0%, rgba(250,173,54,0.14) 45%, transparent 72%)',
              filter: 'blur(24px)',
            }}
          />

          {/* Center Beating Logo + Flame Progress Ring */}
          <div className="relative flex items-center justify-center w-40 h-40 sm:w-48 sm:h-48">
            {/* Outer subtle pulse wave */}
            <motion.span
              aria-hidden="true"
              animate={{
                scale: [0.92, 1.24, 1.32],
                opacity: [0.45, 0.14, 0],
              }}
              transition={{
                duration: 1.45,
                repeat: Infinity,
                ease: 'easeOut',
              }}
              className="absolute inset-0 rounded-full border border-[#FE5A00]/60"
            />

            {/* Animated SVG Ring Draw */}
            <svg
              className="absolute inset-0 w-full h-full -rotate-90"
              viewBox="0 0 200 200"
              fill="none"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="kuruRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#FE5A00" />
                  <stop offset="55%" stopColor="#FAAD36" />
                  <stop offset="100%" stopColor="#FE5A00" />
                </linearGradient>
              </defs>
              <circle
                cx="100"
                cy="100"
                r="90"
                stroke="rgba(255,255,255,0.08)"
                strokeWidth="2.5"
              />
              <circle
                cx="100"
                cy="100"
                r="90"
                stroke="url(#kuruRingGrad)"
                strokeWidth="3.5"
                strokeLinecap="round"
                className="kuru-ring-draw"
              />
            </svg>

            {/* Official Logo Beating In & Out */}
            <img
              src="/kurukshetralogo_official.png"
              alt="FLAME Kurukshetra"
              className="relative z-10 w-28 h-28 sm:w-36 sm:h-36 object-contain rounded-full animate-kuru-beat"
            />
          </div>

          {/* Stroke Reveal Wordmark */}
          <div className="relative z-10 mt-7 w-full max-w-[300px] sm:max-w-[400px] flex flex-col items-center">
            <svg
              viewBox="0 0 560 76"
              className="w-full h-auto overflow-visible"
              aria-hidden="true"
            >
              <text
                x="50%"
                y="56"
                textAnchor="middle"
                className="kuru-stroke-text font-display-tall"
                fill="#FFFFFF"
                stroke="#FE5A00"
                strokeWidth="2"
                fontSize="58"
                letterSpacing="5"
              >
                KURUKSHETRA
              </text>
            </svg>

            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 0.72, y: 0 }}
              transition={{ delay: 0.35, duration: 0.55, ease: CAMBUUR_EASE }}
              className="mt-1 font-display-condensed text-xs sm:text-sm tracking-[0.34em] text-[#FAAD36] font-bold uppercase"
            >
              FLAME UNIVERSITY • 2027
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/**
 * Cambuur-style Split-Character Vertical Roll Heading (.a-letterRoll)
 * Uses useInView on the unclipped parent container so characters never get stuck.
 */
export function LetterRollText({
  text,
  className = '',
  trigger = true,
  scroll = false,
  baseDelay = 0,
  stagger = 0.018,
}) {
  const containerRef = useRef(null);
  const inView = useInView(containerRef, { once: true, amount: 'some' });
  const shouldReveal = scroll ? inView : trigger;

  const words = text.split(' ');
  let charCounter = 0;

  return (
    <span
      ref={containerRef}
      className={cn('inline-flex flex-wrap gap-x-[0.22em]', className)}
      aria-label={text}
    >
      {words.map((word, wIdx) => (
        <span key={`${word}-${wIdx}`} className="inline-flex whitespace-nowrap">
          {word.split('').map((char, cIdx) => {
            const idx = charCounter++;
            const delay = baseDelay + idx * stagger;

            return (
              <span
                key={`${char}-${cIdx}`}
                className="inline-block overflow-hidden align-bottom pb-[0.06em] -mb-[0.06em]"
                aria-hidden="true"
              >
                <motion.span
                  className="inline-block"
                  initial={{ y: '108%' }}
                  animate={shouldReveal ? { y: '0%' } : { y: '108%' }}
                  transition={{
                    duration: scroll ? 0.56 : 0.68,
                    delay,
                    ease: CAMBUUR_EASE,
                  }}
                >
                  {char}
                </motion.span>
              </span>
            );
          })}
        </span>
      ))}
    </span>
  );
}

/**
 * Cambuur-style Overlapping Title (Handwritten Marker accent over/behind Tall Condensed Headline)
 * Uses a single unclipped parent ref to trigger both marker wipe and letter-roll reliably.
 */
export function OverlappingSectionTitle({
  markerText,
  titleText,
  accentWord,
  align = 'left',
  dark = true,
  className = '',
}) {
  const wrapRef = useRef(null);
  const inView = useInView(wrapRef, { once: true, amount: 'some' });
  const isCenter = align === 'center';

  return (
    <div
      ref={wrapRef}
      className={cn(
        'relative',
        isCenter ? 'text-center flex flex-col items-center' : 'text-left',
        className
      )}
    >
      <motion.span
        initial={{ clipPath: 'inset(0 100% 0 0)', opacity: 0.4 }}
        animate={
          inView
            ? { clipPath: 'inset(0 0% 0 0)', opacity: 1 }
            : { clipPath: 'inset(0 100% 0 0)', opacity: 0.4 }
        }
        transition={{ duration: 0.72, ease: CAMBUUR_EASE }}
        className={cn(
          'font-marker block text-[var(--color-primary-flame)] text-xl sm:text-3xl lg:text-4xl -rotate-2 select-none pointer-events-none relative z-10',
          isCenter ? 'mb-[-0.38em]' : 'mb-[-0.35em] ml-1'
        )}
      >
        {markerText}
      </motion.span>
      <h2
        className={cn(
          'font-display-tall text-5xl min-[390px]:text-6xl sm:text-7xl lg:text-[5.5rem] leading-[0.88] tracking-[0.01em] uppercase relative z-0',
          dark ? 'text-white' : 'text-[#0E111D]'
        )}
      >
        <LetterRollText text={titleText} trigger={inView} />
        {accentWord && (
          <>
            {' '}
            <span className="text-[var(--color-primary-flame)]">
              <LetterRollText text={accentWord} trigger={inView} baseDelay={0.12} />
            </span>
          </>
        )}
      </h2>
    </div>
  );
}

/**
 * Cambuur-style Curtain / Clip-Path Scroll Reveal (--reveal-clip)
 * Observes an unclipped outer wrapper so IntersectionObserver always fires reliably.
 */
export function ClipReveal({ children, className = '', delay = 0, forceReveal }) {
  const outerRef = useRef(null);
  const inView = useInView(outerRef, { once: true, amount: 'some' });
  const revealed = forceReveal !== undefined ? forceReveal : inView;

  return (
    <div ref={outerRef} className={className}>
      <motion.div
        initial={{ clipPath: 'inset(100% 0% 0% 0%)', opacity: 0.7 }}
        animate={
          revealed
            ? { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }
            : { clipPath: 'inset(100% 0% 0% 0%)', opacity: 0.7 }
        }
        transition={{ duration: 0.76, delay, ease: CURTAIN_EASE }}
        className="w-full h-full"
      >
        {children}
      </motion.div>
    </div>
  );
}

/**
 * Cambuur-style Sharp Button with Vertical Slot-Roll Text & Optional Diagonal Arrow Swap
 */
export function SlotRollButton({
  to,
  children,
  icon: Icon,
  showArrow = true,
  variant = 'flame',
  className = '',
}) {
  const variantStyles = {
    flame:
      'bg-[var(--color-primary-flame)] hover:bg-[#ff6a1a] text-white shadow-[0_14px_40px_rgba(254,90,0,0.45)]',
    dark: 'bg-[#09090B] hover:bg-white text-white hover:text-[#09090B] shadow-2xl',
    white:
      'bg-white hover:bg-[var(--color-primary-flame)] text-[#09090B] hover:text-white shadow-lg',
    outline:
      'border border-white/35 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white',
  };

  return (
    <Link
      to={to}
      className={cn(
        'kuru-slot-btn group inline-flex items-center justify-center gap-2.5 font-display-condensed font-extrabold uppercase tracking-[0.09em] transition-colors duration-200 px-6 sm:px-8 py-3.5 sm:py-4',
        variantStyles[variant] || variantStyles.flame,
        className
      )}
    >
      {Icon && <Icon className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />}
      <span className="kuru-slot-track">
        <span className="kuru-slot-inner">
          <span>{children}</span>
          <span aria-hidden="true">{children}</span>
        </span>
      </span>
      {showArrow && (
        <span className="kuru-arrow-swap w-4 h-4 sm:w-5 sm:h-5 shrink-0">
          <ArrowUpRight className="w-full h-full" />
          <ArrowUpRight className="w-full h-full" />
        </span>
      )}
    </Link>
  );
}

/**
 * Cambuur-style Diagonal Arrow Text Link (.a-arrowButton)
 */
export function DiagonalArrowLink({ to, children, className = '' }) {
  return (
    <Link
      to={to}
      className={cn(
        'kuru-arrow-parent group inline-flex items-center gap-2 font-display-condensed text-base sm:text-xl font-extrabold uppercase tracking-[0.06em] transition-colors duration-200 hover:text-[var(--color-primary-flame)]',
        className
      )}
    >
      <span>{children}</span>
      <span className="kuru-arrow-swap w-5 h-5 text-[var(--color-primary-flame)] shrink-0">
        <ArrowUpRight className="w-full h-full" />
        <ArrowUpRight className="w-full h-full" />
      </span>
    </Link>
  );
}
