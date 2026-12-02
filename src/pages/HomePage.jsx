import React, { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView } from 'framer-motion';
import {
  Trophy,
  Calendar,
  ArrowUpRight,
  Search,
  Users,
  Sparkles,
  ShieldCheck,
  UserPlus,
  Clock,
  ChevronLeft,
  ChevronRight,
  Award,
  Zap,
} from 'lucide-react';
import {
  SCHEDULE_EVENTS,
  COMMITTEE_HEADS,
} from '../data/websiteContent';
import { cn } from '../utils/cn';
import {
  KurukshetraPreloader,
  LetterRollText,
  OverlappingSectionTitle,
  ClipReveal,
  SlotRollButton,
  DiagonalArrowLink,
} from '../components/HomeAnimations';

const CAMBUUR_EASE = [0.33, 1, 0.68, 1];
const CURTAIN_EASE = [0.76, 0, 0.24, 1];

// Target Kickoff: 22nd January 2027 09:00:00 IST
const TARGET_DATE = new Date('2027-01-22T09:00:00+05:30').getTime();

// 9 distinct photos for the Highlights Showcase
const COLLAGE_NINE_PHOTOS = [
  { id: 'c-1', tag: 'ARENA', image: '/assets/collage/collage-1.jpg', title: 'Kurukshetra Arena Highlights' },
  { id: 'c-2', tag: 'CULTURAL', image: '/assets/collage/collage-2.jpg', title: 'Mainstage Cultural Showcase' },
  { id: 'c-3', tag: 'ATHLETICS', image: '/assets/collage/collage-3.jpg', title: 'Track & Field Championship' },
  { id: 'c-4', tag: 'SHOWDOWN', image: '/assets/collage/collage-4.jpg', title: 'Inter-University Showdown' },
  { id: 'c-5', tag: 'NIGHT TURF', image: '/assets/collage/collage-5.jpg', title: 'Floodlit Turf Action' },
  { id: 'c-6', tag: 'STAGE', image: '/assets/collage/collage-6.jpg', title: 'Amphitheater Evening Energy' },
  { id: 'c-7', tag: 'COURTS', image: '/assets/collage/collage-7.jpg', title: 'Court Championship Rally' },
  { id: 'c-8', tag: 'PODIUM', image: '/assets/collage/collage-8.jpg', title: 'Team Spirit & Podium Glory' },
  { id: 'c-9', tag: 'CAMPUS', image: '/assets/collage/collage-9.jpg', title: 'Campus Festival Moments' },
];

function useCountdown(targetTime) {
  const calculate = () => {
    const now = Date.now();
    const diff = Math.max(0, targetTime - now);
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);
    return { days, hours, minutes, seconds };
  };

  const [timeLeft, setTimeLeft] = useState(calculate);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculate());
    }, 1000);
    return () => clearInterval(timer);
  }, [targetTime]);

  return timeLeft;
}

/**
 * Diagonal Architectural Separator
 */
function SectionWaveDivider({ topColor = '#1A1D27', bottomColor = '#F4F1E8', flip = false }) {
  return (
    <div
      className="relative w-full overflow-hidden leading-none select-none pointer-events-none"
      style={{ backgroundColor: topColor, height: '46px' }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 80"
        preserveAspectRatio="none"
        className={cn('w-full h-full block', flip ? 'scale-x-[-1]' : '')}
      >
        <path
          d="M0,32 C320,88 640,-12 960,36 C1200,72 1360,24 1440,12 L1440,80 L0,80 Z"
          fill={bottomColor}
        />
        <path
          d="M0,46 C360,92 720,4 1080,48 C1280,72 1390,38 1440,28"
          fill="none"
          stroke="#FE5A00"
          strokeWidth="2.5"
          strokeOpacity="0.45"
        />
      </svg>
    </div>
  );
}

export default function HomePage() {
  const [isLoading, setIsLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const countdown = useCountdown(TARGET_DATE);
  const heroVideoRef = useRef(null);
  const highlightsTrackRef = useRef(null);
  const highlightsInView = useInView(highlightsTrackRef, { once: true, amount: 'some' });

  const handlePreloaderDone = useCallback(() => {
    setIsLoading(false);
  }, []);

  const introReady = !isLoading;

  useEffect(() => {
    const vid = heroVideoRef.current;
    if (vid) {
      vid.defaultMuted = true;
      vid.muted = true;
      vid.play().catch(() => {});
    }
  }, []);

  const scrollHighlights = (direction) => {
    const track = highlightsTrackRef.current;
    if (!track) return;
    const cardStep = window.innerWidth < 640 ? 290 : 410;
    track.scrollBy({
      left: direction === 'next' ? cardStep : -cardStep,
      behavior: 'smooth',
    });
  };

  // Dynamic array of all events (filtered if user selects a category or types a search query)
  const displayedEvents = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return SCHEDULE_EVENTS.filter((ev) => {
      const matchesCat =
        selectedCategory === 'all' || ev.category === selectedCategory;
      const matchesQuery =
        !query ||
        ev.name.toLowerCase().includes(query) ||
        ev.categoryLabel.toLowerCase().includes(query);
      return matchesCat && matchesQuery;
    });
  }, [selectedCategory, searchQuery]);

  // Duplicate list for seamless infinite horizontal marquee scrolling
  const marqueeEvents = useMemo(() => {
    if (displayedEvents.length === 0) return [];
    return [...displayedEvents, ...displayedEvents];
  }, [displayedEvents]);

  return (
    <div className="min-h-screen w-full bg-[#09090B] text-white overflow-x-clip">
      {/* =====================================================================
          LOADING SCREEN: BEATING KURUKSHETRA LOGO + STROKE REVEAL
      ===================================================================== */}
      <KurukshetraPreloader isLoading={isLoading} onComplete={handlePreloaderDone} />

      {/* =====================================================================
          SECTION 1: CAMBUUR-INSPIRED FULL-BLEED VIDEO HERO
          - Video rolls up from bottom curtain once preloader completes
          - Video performs a push-in zoom animation
          - Background handwritten marker "2027" + Foreground stroke-revealed "FLAME KURUKSHETRA"
          - Bottom strip: "The Conclave of Champions • 19th Edition", subtitle & CTAs
      ===================================================================== */}
      <section className="relative min-h-[calc(100svh-4rem)] sm:min-h-[calc(100svh-5rem)] w-full flex flex-col justify-between overflow-hidden bg-[#09090B]">
        {/* Video Roll-Up Curtain Container (Cambuur .o-hero__singleBG style) */}
        <motion.div
          initial={{ clipPath: 'inset(100% 0% 0% 0%)' }}
          animate={
            introReady
              ? { clipPath: 'inset(0% 0% 0% 0%)' }
              : { clipPath: 'inset(100% 0% 0% 0%)' }
          }
          transition={{ duration: 0.95, ease: CURTAIN_EASE }}
          className="absolute inset-0 z-0 overflow-hidden bg-black"
        >
          {/* Push-In Video Animation */}
          <motion.video
            ref={heroVideoRef}
            src="/bgvid.mp4"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            initial={{ scale: 1.0 }}
            animate={
              introReady
                ? { scale: [1.0, 1.12, 1.04] }
                : { scale: 1.0 }
            }
            transition={{
              duration: 1.55,
              delay: 0.15,
              times: [0, 0.58, 1],
              ease: [0.22, 1, 0.36, 1],
            }}
            className="h-full w-full object-cover object-center will-change-transform"
          >
            <source src="/bgvid.mp4" type="video/mp4" />
          </motion.video>

          {/* Editorial Dark Vignette Overlays */}
          <div className="absolute inset-0 bg-black/45" />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(to top, rgba(9,9,11,0.94) 0%, rgba(9,9,11,0.52) 34%, rgba(9,9,11,0.22) 60%, rgba(9,9,11,0.18) 100%)',
            }}
          />
        </motion.div>

        {/* Bottom Left & Right Diagonal Corner Cutouts (Cambuur .o-hero__shape) */}
        <motion.div
          aria-hidden="true"
          initial={{ x: '-100%', y: '100%' }}
          animate={introReady ? { x: '0%', y: '0%' } : { x: '-100%', y: '100%' }}
          transition={{ duration: 0.8, delay: 0.45, ease: CAMBUUR_EASE }}
          className="pointer-events-none absolute bottom-0 left-0 z-20 hidden md:block w-[14vw] max-w-[220px] h-[110px] bg-[#12141C]"
          style={{ clipPath: 'polygon(0 0, 100% 100%, 0 100%)' }}
        >
          <div className="absolute inset-0 border-t-2 border-[#FE5A00]/60" />
        </motion.div>

        <motion.div
          aria-hidden="true"
          initial={{ x: '100%', y: '100%' }}
          animate={introReady ? { x: '0%', y: '0%' } : { x: '100%', y: '100%' }}
          transition={{ duration: 0.8, delay: 0.45, ease: CAMBUUR_EASE }}
          className="pointer-events-none absolute bottom-0 right-0 z-20 hidden md:block w-[14vw] max-w-[220px] h-[110px] bg-[#12141C]"
          style={{ clipPath: 'polygon(100% 0, 100% 100%, 0 100%)' }}
        />

        {/* Top Spacer for Vertical Balance */}
        <div className="relative z-10 h-6 sm:h-10 shrink-0" />

        {/* CENTERPIECE: Handwritten Marker "2027" behind Stroke-Revealed "FLAME KURUKSHETRA" */}
        <div className="relative z-10 w-full max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center justify-center text-center my-auto py-8 sm:py-12">
          <div className="relative inline-flex items-center justify-center w-full">
            {/* Background Handwritten Marker "2027" */}
            <motion.span
              aria-hidden="true"
              initial={{ clipPath: 'inset(0 100% 0 0)', opacity: 0.25 }}
              animate={
                introReady
                  ? { clipPath: 'inset(0 0% 0 0)', opacity: 0.92 }
                  : { clipPath: 'inset(0 100% 0 0)', opacity: 0.25 }
              }
              transition={{ duration: 0.85, delay: 0.65, ease: CAMBUUR_EASE }}
              className="font-marker pointer-events-none select-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-[58%] -rotate-6 px-8 sm:px-14 py-4 text-[var(--color-primary-flame)] text-[5.2rem] min-[375px]:text-[6rem] min-[430px]:text-[6.8rem] sm:text-[11.5rem] lg:text-[16rem] xl:text-[19rem] leading-none tracking-normal whitespace-nowrap drop-shadow-[0_12px_40px_rgba(254,90,0,0.45)]"
            >
              2027
            </motion.span>

            {/* Foreground Stroke-to-Fill Reveal: "FLAME KURUKSHETRA" ONLY */}
            <div className="relative z-10 inline-block">
              {/* Layer 1: Stroke Outline Reveal Sweep */}
              <motion.span
                aria-hidden="true"
                initial={{ clipPath: 'inset(0 100% 0 0)', opacity: 0 }}
                animate={
                  introReady
                    ? { clipPath: 'inset(0 0% 0 0)', opacity: 1 }
                    : { clipPath: 'inset(0 100% 0 0)', opacity: 0 }
                }
                transition={{ duration: 0.72, delay: 0.85, ease: CAMBUUR_EASE }}
                className="font-display-tall block text-[3.4rem] min-[375px]:text-[4rem] min-[430px]:text-[4.5rem] sm:text-[6.8rem] md:text-[8.2rem] lg:text-[10.2rem] xl:text-[11.8rem] leading-[0.86] tracking-[0.015em] uppercase select-none pointer-events-none"
                style={{
                  color: 'transparent',
                  WebkitTextStroke: '2px rgba(255,255,255,0.95)',
                }}
              >
                FLAME KURUKSHETRA
              </motion.span>

              {/* Layer 2: Solid White Fill Reveal directly aligned over the stroke */}
              <motion.h1
                initial={{ clipPath: 'inset(0 100% 0 0)' }}
                animate={
                  introReady
                    ? { clipPath: 'inset(0 0% 0 0)' }
                    : { clipPath: 'inset(0 100% 0 0)' }
                }
                transition={{ duration: 0.75, delay: 1.18, ease: CAMBUUR_EASE }}
                className="font-display-tall absolute inset-0 text-[3.4rem] min-[375px]:text-[4rem] min-[430px]:text-[4.5rem] sm:text-[6.8rem] md:text-[8.2rem] lg:text-[10.2rem] xl:text-[11.8rem] leading-[0.86] tracking-[0.015em] uppercase text-white drop-shadow-[0_12px_35px_rgba(0,0,0,0.75)]"
              >
                FLAME KURUKSHETRA
              </motion.h1>
            </div>
          </div>
        </div>

        {/* BOTTOM STRIP: The Conclave of Champions, Tagline & CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={introReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
          transition={{ duration: 0.75, delay: 1.42, ease: CAMBUUR_EASE }}
          className="relative z-20 w-full max-w-4xl mx-auto px-4 sm:px-6 pb-8 sm:pb-12 text-center flex flex-col items-center"
        >
          <div className="inline-flex items-center gap-2.5 sm:gap-3 mb-2">
            <span className="h-[2px] w-6 sm:w-10 bg-[var(--color-primary-flame)]" />
            <p className="font-display-condensed text-sm min-[390px]:text-base sm:text-xl lg:text-2xl font-extrabold uppercase tracking-[0.16em] sm:tracking-[0.22em] text-white">
              The Conclave of Champions <span className="text-[var(--color-primary-flame)]">•</span> 19th Edition
            </p>
            <span className="h-[2px] w-6 sm:w-10 bg-[var(--color-primary-flame)]" />
          </div>

          <p className="max-w-2xl text-xs sm:text-sm lg:text-base text-white/80 font-normal leading-relaxed px-2">
            Where India&apos;s finest collegiate athletes, artists, and management minds converge across five electrifying days of championship glory.
          </p>

          {/* Hero CTAs */}
          <div className="mt-5 sm:mt-7 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 w-full sm:w-auto">
            <SlotRollButton
              to="/register"
              icon={UserPlus}
              variant="flame"
              className="w-full sm:w-auto text-sm sm:text-base px-7 sm:px-10 py-3.5 sm:py-4"
            >
              Register Contingent Now
            </SlotRollButton>

            <SlotRollButton
              to="/events"
              icon={Calendar}
              showArrow={false}
              variant="outline"
              className="w-full sm:w-auto text-sm sm:text-base px-6 sm:px-8 py-3.5 sm:py-4"
            >
              Explore Events
            </SlotRollButton>
          </div>
        </motion.div>
      </section>

      {/* =====================================================================
          SECTION 2: COUNTDOWN SECTION
      ===================================================================== */}
      <section className="relative bg-[#12141C] border-t border-b border-white/10 py-10 sm:py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-7 sm:gap-9">
          {/* Left Header */}
          <div className="text-center lg:text-left max-w-lg">
            <div className="inline-flex items-center gap-2 font-marker text-sm sm:text-base text-[var(--color-primary-flame)] mb-1.5">
              <Clock className="w-4 h-4 shrink-0" />
              <span>22nd–26th January 2027</span>
            </div>
            <h2 className="font-display-tall text-3xl sm:text-4xl lg:text-5xl uppercase tracking-[0.015em] text-white leading-[0.94]">
              <LetterRollText text="OFFICIAL COUNTDOWN TO FLAME KURUKSHETRA" scroll />
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-white/70 font-normal">
              22nd–26th January • FLAME University Campus
            </p>
          </div>

          {/* Center: Skewed Countdown Blocks */}
          <div className="grid grid-cols-2 min-[370px]:grid-cols-4 gap-2.5 sm:gap-5 w-full lg:w-auto">
            {[
              { value: String(countdown.days).padStart(2, '0'), label: 'DAYS', accent: '#FE5A00' },
              { value: String(countdown.hours).padStart(2, '0'), label: 'HOURS', accent: '#FAAD36' },
              { value: String(countdown.minutes).padStart(2, '0'), label: 'MINUTES', accent: '#FFFFFF' },
              { value: String(countdown.seconds).padStart(2, '0'), label: 'SECONDS', accent: '#FE5A00' },
            ].map((unit) => (
              <div
                key={unit.label}
                className="rdr-skew-stat bg-[#1B1E2B]/90 border border-white/10 px-2.5 py-3.5 sm:px-7 sm:py-5 shadow-lg flex flex-col items-center justify-center sm:min-w-[125px]"
                style={{ borderLeft: `3px solid ${unit.accent}` }}
              >
                <span className="font-display-tall text-3xl min-[375px]:text-4xl sm:text-5xl lg:text-6xl text-white tracking-wide tabular-nums leading-none">
                  {unit.value}
                </span>
                <span
                  className="mt-1.5 sm:mt-2 font-display-condensed text-xs sm:text-sm font-extrabold uppercase tracking-[0.16em]"
                  style={{ color: unit.accent }}
                >
                  {unit.label}
                </span>
              </div>
            ))}
          </div>

          {/* Right Quick Action */}
          <div className="shrink-0 w-full sm:w-auto">
            <SlotRollButton
              to="/register"
              variant="white"
              className="w-full sm:w-auto text-sm sm:text-base px-7 py-3.5"
            >
              Lock Contingent Slot
            </SlotRollButton>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 3: CREDIBILITY COUNTERS SECTION
      ===================================================================== */}
      <section className="relative bg-[#1A1D27] bg-blueprint-grid py-14 sm:py-22 px-4 sm:px-6 lg:px-8 border-b border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-9 sm:mb-12">
            <OverlappingSectionTitle
              markerText="Scale of the Battleground"
              titleText="INDIA'S PREMIER"
              accentWord="CONCLAVE"
            />
            <p className="text-xs sm:text-sm text-white/75 max-w-md font-normal leading-relaxed">
              Five days of inter-university competition backed by world-class sporting infrastructure and facilities, vibrant cultural stages, and management arenas.
            </p>
          </div>

          {/* 4 Credibility Counter Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
            {[
              {
                number: '50+',
                label: 'PARTNER UNIVERSITIES',
                sub: 'National contingents competing for the Overall Championship',
                accent: '#FE5A00',
              },
              {
                number: '8.5K+',
                label: 'COLLEGIATE ATHLETES',
                sub: 'Players, performers, and strategists competing on campus',
                accent: '#FAAD36',
              },
              {
                number: '35+',
                label: 'FLAGSHIP DISCIPLINES',
                sub: 'Spanning Sports, Cultural, and Management Events arenas',
                accent: '#FFFFFF',
              },
              {
                number: '₹10L+',
                label: 'CHAMPIONSHIP PRIZE POOL',
                sub: 'Cash awards, Phoenix trophies, and seed grants up for grabs',
                accent: '#FE5A00',
              },
            ].map((stat, idx) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: idx * 0.08, ease: CAMBUUR_EASE }}
                className="bg-[#11131B] border border-white/10 p-4 sm:p-7 flex flex-col justify-between hover:border-[var(--color-primary-flame)]/60 transition-all duration-300 shadow-xl"
                style={{ borderTop: `4px solid ${stat.accent}` }}
              >
                <div>
                  <div
                    className="font-display-tall text-4xl sm:text-6xl tracking-wide leading-none"
                    style={{ color: stat.accent }}
                  >
                    {stat.number}
                  </div>
                  <div className="mt-2.5 sm:mt-3 font-display-condensed text-sm sm:text-lg font-extrabold uppercase tracking-[0.08em] text-white leading-snug">
                    {stat.label}
                  </div>
                </div>
                <p className="mt-2 sm:mt-3 text-[11px] sm:text-sm text-white/65 font-normal leading-relaxed">
                  {stat.sub}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <SectionWaveDivider topColor="#1A1D27" bottomColor="#F4F1E8" />

      {/* =====================================================================
          SECTION 4: DISCIPLINES & EVENTS — CONTINUOUS SLOW HORIZONTAL MARQUEE
      ===================================================================== */}
      <section
        id="event-search"
        className="relative bg-[#F4F1E8] text-[#0E111D] py-14 sm:py-24 overflow-hidden"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header Row */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 sm:mb-10">
            <div>
              <OverlappingSectionTitle
                markerText="Choose Your Arena"
                titleText="DISCIPLINES &"
                accentWord="EVENTS"
                dark={false}
              />
              <p className="mt-3 text-xs sm:text-base text-[#0E111D]/70 max-w-xl font-normal">
                Explore all {SCHEDULE_EVENTS.length} official disciplines across Sports, Cultural, and Management Events. Hover over any card to pause the reel.
              </p>
            </div>

            {/* Search Bar */}
            <div className="w-full lg:w-80">
              <div className="relative">
                <Search className="w-4 h-4 text-[#0E111D]/50 absolute left-4 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search football, dance, management..."
                  className="w-full bg-white border border-[#0E111D]/20 pl-11 pr-4 py-3 text-sm text-[#0E111D] placeholder:text-[#0E111D]/45 font-medium focus:outline-none focus:border-[var(--color-primary-flame)] shadow-sm"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold text-[var(--color-primary-flame)] hover:underline"
                  >
                    Clear
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Category Filter Buttons */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 pb-5 border-b border-[#0E111D]/15">
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 sm:pb-0 sm:flex-wrap">
              {[
                { id: 'all', label: `All Events (${SCHEDULE_EVENTS.length})` },
                { id: 'sports', label: 'Sports' },
                { id: 'cultural', label: 'Cultural' },
                { id: 'management', label: 'Management Events' },
              ].map((cat) => {
                const isActive = !searchQuery && selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => {
                      setSearchQuery('');
                      setSelectedCategory(cat.id);
                    }}
                    className={cn(
                      'shrink-0 px-4 sm:px-5 py-2.5 font-display-condensed text-sm sm:text-base font-extrabold uppercase tracking-wider transition-all duration-200',
                      isActive
                        ? 'bg-[var(--color-primary-flame)] text-white shadow-[0_8px_20px_rgba(254,90,0,0.35)]'
                        : 'bg-white text-[#0E111D] border border-[#0E111D]/20 hover:border-[var(--color-primary-flame)] hover:text-[var(--color-primary-flame)]'
                    )}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>

            <DiagonalArrowLink to="/events" className="text-[#0E111D] shrink-0">
              View All Events Directory
            </DiagonalArrowLink>
          </div>
        </div>

        {/* Continuous Non-Stop Slow Horizontal Marquee (Pauses on Hover) */}
        {displayedEvents.length === 0 ? (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-white border border-[#0E111D]/15 p-10 text-center">
              <p className="text-lg font-bold text-[#0E111D]">
                No events matched &ldquo;{searchQuery}&rdquo;
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('all');
                }}
                className="mt-4 bg-[var(--color-primary-flame)] text-white px-6 py-2.5 font-display-condensed text-sm font-extrabold uppercase tracking-wider"
              >
                Reset Filter
              </button>
            </div>
          </div>
        ) : (
          <div className="relative w-full overflow-hidden py-2">
            <div
              className="flex w-max gap-4 sm:gap-7 px-4 sm:px-6 hover:[animation-play-state:paused] active:[animation-play-state:paused]"
              style={{
                animation: `kuruEventsMarquee ${Math.max(45, displayedEvents.length * 4.5)}s linear infinite`,
              }}
            >
              {marqueeEvents.map((event, idx) => (
                <Link
                  key={`${event.id}-${idx}`}
                  to="/events"
                  className="group relative w-[225px] min-[390px]:w-[250px] sm:w-[340px] h-[290px] min-[390px]:h-[320px] sm:h-[420px] shrink-0 overflow-hidden bg-[#0E111D] border border-[#0E111D]/15 shadow-[0_14px_34px_rgba(14,17,29,0.16)] hover:shadow-[0_22px_50px_rgba(254,90,0,0.28)] transition-all duration-300"
                >
                  <img
                    src={event.image}
                    alt={event.name}
                    loading="lazy"
                    className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  />
                  {/* Dark shaded layer */}
                  <div
                    className="absolute inset-0 transition-opacity duration-300"
                    style={{
                      background:
                        'linear-gradient(180deg, rgba(0,0,0,0.18) 0%, rgba(0,0,0,0.48) 55%, rgba(0,0,0,0.82) 100%)',
                    }}
                  />
                  {/* Event Title Overlaid on the Image */}
                  <div className="absolute inset-0 p-4 sm:p-6 flex flex-col justify-end">
                    <h3 className="font-display-tall text-2xl sm:text-4xl uppercase tracking-[0.015em] text-white group-hover:text-[var(--color-primary-flame)] transition-colors leading-[0.92] drop-shadow-[0_4px_16px_rgba(0,0,0,0.9)]">
                      {event.name}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
            <style>{`
              @keyframes kuruEventsMarquee {
                0% {
                  transform: translate3d(0, 0, 0);
                }
                100% {
                  transform: translate3d(-50%, 0, 0);
                }
              }
            `}</style>
          </div>
        )}
      </section>

      <SectionWaveDivider topColor="#F4F1E8" bottomColor="#0E1018" flip />

      {/* =====================================================================
          SECTION 5: ABOUT SECTION — REDESIGNED IN CAMBUUR EDITORIAL STYLE
          - Massive overlapping marker + condensed display headline
          - Cinematic full-width ClipReveal campus showcase with diagonal corner accents
          - Editorial 1px-ruled pillar list + clear narrative & CTAs
      ===================================================================== */}
      <section className="relative bg-[#0E1018] py-16 sm:py-24 px-4 sm:px-6 lg:px-8 border-b border-white/10">
        <div className="max-w-7xl mx-auto">
          {/* Top Overlapping Header Row */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
            <OverlappingSectionTitle
              markerText="About FLAME Kurukshetra"
              titleText="WHERE LEGENDS RISE &"
              accentWord="RIVALRIES ARE FORGED"
            />
            <div className="flex items-center gap-3 self-start lg:self-end">
              <span className="inline-flex items-center gap-2 bg-[var(--color-primary-flame)] px-4 py-2 font-display-condensed text-xs sm:text-sm font-extrabold uppercase tracking-[0.14em] text-white">
                <Zap className="w-4 h-4" />
                22nd–26th Jan 2027
              </span>
            </div>
          </div>

          {/* Cinematic Full-Width Campus Showcase with ClipReveal */}
          <ClipReveal className="relative overflow-hidden bg-[#141722] border border-white/15 shadow-[0_28px_70px_rgba(0,0,0,0.65)] group">
            <div className="relative w-full h-[260px] min-[420px]:h-[320px] sm:h-[440px] lg:h-[520px] overflow-hidden">
              <img
                src="/flamecampusphoto.jpg"
                alt="FLAME University 70-Acre Campus & Arjuna Sports Complex"
                loading="lazy"
                className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(9,9,11,0.12) 0%, rgba(9,9,11,0.28) 50%, rgba(9,9,11,0.88) 100%)',
                }}
              />

              {/* Subtle Cambuur-style bottom corner wedge */}
              <div
                aria-hidden="true"
                className="hidden sm:block absolute bottom-0 right-0 w-36 h-20 bg-[#0E1018] pointer-events-none"
                style={{ clipPath: 'polygon(100% 0, 100% 100%, 0 100%)' }}
              />

              {/* Bottom Editorial Caption Overlay */}
              <div className="absolute bottom-4 left-4 right-4 sm:bottom-8 sm:left-8 sm:right-24 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                <div>
                  <span className="font-marker text-base sm:text-xl text-[var(--color-primary-flame)] block leading-none mb-1">
                    FLAME University • Arjuna Complex
                  </span>
                  <div className="font-display-tall text-3xl sm:text-5xl lg:text-6xl uppercase text-white leading-[0.9] tracking-[0.015em]">
                    70-ACRE CHAMPIONSHIP CAMPUS
                  </div>
                </div>
              </div>
            </div>
          </ClipReveal>

          {/* Editorial Split Below Showcase: Narrative Left + 1px-Ruled Pillars Right */}
          <div className="mt-10 sm:mt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Left 5 Columns: Narrative + CTAs */}
            <div className="lg:col-span-5 flex flex-col items-start">
              <p className="text-sm sm:text-base lg:text-lg text-white/90 font-normal leading-relaxed">
                FLAME Kurukshetra is the flagship annual inter-collegiate festival of FLAME University, bringing together students from universities across India for five days of Sports, Cultural, and Management Events.
              </p>
              <p className="mt-4 text-sm sm:text-base text-white/70 font-normal leading-relaxed">
                Hosted across FLAME University&apos;s 70-acre campus and the Arjuna sports complex from 22nd to 26th January 2027, the festival features world-class sporting infrastructure and facilities alongside vibrant cultural stages and management competitions.
              </p>

              <div className="mt-7 sm:mt-9 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-4 w-full sm:w-auto">
                <SlotRollButton
                  to="/register"
                  variant="flame"
                  className="text-sm sm:text-base px-7 py-3.5"
                >
                  Register Your University
                </SlotRollButton>
                <DiagonalArrowLink
                  to="/faq"
                  className="text-white/85 justify-center sm:justify-start py-2"
                >
                  Read Contingent Guidelines
                </DiagonalArrowLink>
              </div>
            </div>

            {/* Right 7 Columns: Cambuur Matchcenter-inspired 1px-Ruled Pillar Rows */}
            <div className="lg:col-span-7 border-t border-white/20">
              {[
                {
                  num: '01',
                  icon: Trophy,
                  iconColor: 'text-[var(--color-primary-flame)]',
                  title: 'ARJUNA SPORTS COMPLEX',
                  desc: 'World-class sporting infrastructure, outdoor floodlit turfs, and championship indoor courts.',
                },
                {
                  num: '02',
                  icon: Sparkles,
                  iconColor: 'text-[var(--color-accent-yellow)]',
                  title: 'CULTURALS & STAGE',
                  desc: 'Amphitheater evenings, group & solo dance, live music, and theatre showcases.',
                },
                {
                  num: '03',
                  icon: ShieldCheck,
                  iconColor: 'text-emerald-400',
                  title: 'MANAGEMENT ARENA',
                  desc: 'Case competitions, bidding wars, MUN debates, and business strategy challenges.',
                },
              ].map((pillar) => {
                const IconComp = pillar.icon;
                return (
                  <div
                    key={pillar.num}
                    className="group border-b border-white/20 py-5 sm:py-6 flex items-start sm:items-center gap-4 sm:gap-6 transition-colors hover:bg-white/[0.03] px-2 sm:px-3"
                  >
                    <span className="font-display-tall text-3xl sm:text-5xl text-[var(--color-primary-flame)]/80 group-hover:text-[var(--color-primary-flame)] transition-colors leading-none shrink-0 w-10 sm:w-14">
                      {pillar.num}
                    </span>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2.5">
                        <IconComp className={cn('w-4 h-4 sm:w-5 sm:h-5 shrink-0', pillar.iconColor)} />
                        <h3 className="font-display-tall text-2xl sm:text-3xl text-white group-hover:text-[var(--color-primary-flame)] transition-colors leading-none tracking-[0.015em]">
                          {pillar.title}
                        </h3>
                      </div>
                      <p className="mt-1.5 text-xs sm:text-sm text-white/65 font-normal leading-relaxed">
                        {pillar.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 6: ORGANIZING COMMITTEE (Layout preserved; Title font updated)
          & HIGHLIGHTS FROM LAST EDITION (Redesigned like cambuur.nl)
      ===================================================================== */}
      <section className="relative bg-[#0B0C10] py-14 sm:py-24 px-3 sm:px-6 lg:px-8 border-b border-white/10">
        <div className="max-w-7xl mx-auto">
          {/* PART A: ORGANIZING COMMITTEE — Keep existing layout, update title font */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-10 px-1">
            <div>
              <span className="font-marker text-base sm:text-xl text-[var(--color-primary-flame)] block -rotate-1 mb-0.5">
                The Architects of Kurukshetra
              </span>
              <h2 className="font-display-tall text-4xl sm:text-6xl lg:text-7xl uppercase tracking-[0.015em] text-white leading-[0.9]">
                ORGANIZING <span className="text-[var(--color-primary-flame)]">COMMITTEE</span>
              </h2>
            </div>
            <Link
              to="/committee"
              className="rdr-btn inline-flex items-center gap-2 border border-white/20 bg-white/5 hover:bg-[var(--color-primary-flame)] hover:border-[var(--color-primary-flame)] px-5 py-3 text-xs font-extrabold uppercase tracking-wider text-white transition self-start sm:self-auto"
            >
              <Users className="w-4 h-4" />
              <span>Meet the OC</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          {/* 3-per-row on mobile, 4 on tablet, 6 on desktop — Preserved exactly as requested */}
          <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-2 sm:gap-4">
            {COMMITTEE_HEADS.map((head) => (
              <Link
                key={head.id}
                to="/committee"
                className="rdr-card-sm group relative aspect-[4/5] overflow-hidden bg-[#161923] border border-white/10 hover:border-[var(--color-primary-flame)] shadow-lg transition-all duration-300"
              >
                <img
                  src={head.photo}
                  alt={head.name}
                  loading="lazy"
                  className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(9,9,11,0.0) 42%, rgba(9,9,11,0.72) 72%, rgba(9,9,11,0.96) 100%)',
                  }}
                />
                <div className="absolute bottom-1.5 left-1.5 right-1.5 sm:bottom-3 sm:left-3 sm:right-3">
                  <h3 className="font-horizon text-[9.5px] min-[380px]:text-[11px] sm:text-sm font-black uppercase text-white leading-[1.15] break-words">
                    {head.name}
                  </h3>
                  <p className="text-[8px] min-[380px]:text-[9.5px] sm:text-[11px] text-[var(--color-primary-flame)] font-bold leading-[1.15] break-words mt-0.5">
                    {head.role}
                  </p>
                </div>
              </Link>
            ))}
          </div>

          {/* Divider Line */}
          <div className="my-16 sm:my-24 h-px w-full bg-gradient-to-r from-transparent via-white/15 to-transparent" />

          {/* PART B: HIGHLIGHTS FROM LAST EDITION — Cambuur Nieuws/Media Track Style */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-8 sm:mb-10 px-1">
            <OverlappingSectionTitle
              markerText="Relive The Glory"
              titleText="HIGHLIGHTS FROM"
              accentWord="LAST EDITION"
            />

            <div className="flex items-center justify-between sm:justify-end gap-4">
              <DiagonalArrowLink to="/album" className="text-white">
                View Full Album
              </DiagonalArrowLink>

              {/* Cambuur-style Circular Carousel Controls */}
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => scrollHighlights('prev')}
                  aria-label="Previous highlight"
                  className="h-10 w-10 sm:h-11 sm:w-11 rounded-full border border-white/25 bg-white/5 hover:bg-[var(--color-primary-flame)] hover:border-[var(--color-primary-flame)] flex items-center justify-center text-white transition active:scale-95"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollHighlights('next')}
                  aria-label="Next highlight"
                  className="h-10 w-10 sm:h-11 sm:w-11 rounded-full border border-white/25 bg-white/5 hover:bg-[var(--color-primary-flame)] hover:border-[var(--color-primary-flame)] flex items-center justify-center text-white transition active:scale-95"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>

          {/* Horizontal Snap-Scroll Portrait Editorial Gallery (All 9 Highlights) */}
          <div
            ref={highlightsTrackRef}
            className="flex gap-4 sm:gap-6 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-3 -mx-1 px-1"
          >
            {COLLAGE_NINE_PHOTOS.map((item, idx) => (
              <ClipReveal
                key={item.id}
                delay={Math.min(idx * 0.06, 0.3)}
                forceReveal={highlightsInView}
                className="snap-start shrink-0 w-[265px] min-[390px]:w-[295px] sm:w-[345px] lg:w-[380px]"
              >
                <Link
                  to="/album"
                  className="group relative block aspect-[4/5] w-full overflow-hidden bg-[#141722] border border-white/10 hover:border-[var(--color-primary-flame)]/70 shadow-2xl transition-colors duration-300"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    loading={idx < 4 ? 'eager' : 'lazy'}
                    className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                  />

                  {/* Cambuur-style bottom gradient vignette */}
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        'linear-gradient(180deg, rgba(9,9,11,0.08) 0%, rgba(9,9,11,0.12) 45%, rgba(9,9,11,0.88) 100%)',
                    }}
                  />

                  {/* Top-left Category Tag Pill (fills orange upward on hover) */}
                  <div className="absolute top-4 left-4">
                    <span className="kuru-pill-fill inline-block bg-[#09090B]/90 px-3 py-1 font-display-condensed text-xs font-extrabold uppercase tracking-[0.14em] text-white border border-white/15">
                      {item.tag}
                    </span>
                  </div>

                  {/* Bottom-left Index + Bold Condensed Title */}
                  <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                    <div className="font-display-condensed text-xs font-bold uppercase tracking-[0.2em] text-[var(--color-accent-yellow)] mb-1">
                      EDITION 18 • 0{idx + 1}
                    </div>
                    <h3 className="font-display-tall text-2xl sm:text-3xl uppercase text-white group-hover:text-[var(--color-primary-flame)] transition-colors leading-[0.94] tracking-[0.01em] drop-shadow-[0_4px_12px_rgba(0,0,0,0.85)]">
                      {item.title}
                    </h3>
                  </div>
                </Link>
              </ClipReveal>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 7: REGISTRATIONS OPEN NOW BANNER — CAMBUUR-INSPIRED UPDATE
      ===================================================================== */}
      <section className="relative bg-[#141722] py-14 sm:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div
            className="relative overflow-hidden p-6 sm:p-12 lg:p-16 shadow-[0_24px_60px_rgba(254,90,0,0.3)] border border-white/20"
            style={{
              background:
                'linear-gradient(118deg, #FF6B1A 0%, #FE5A00 48%, #C83E00 100%)',
            }}
          >
            <div className="absolute inset-0 bg-diagonal-stripes pointer-events-none" />

            {/* Subtle Cambuur Diagonal Corner Cutouts */}
            <div
              aria-hidden="true"
              className="hidden lg:block absolute bottom-0 right-0 w-32 h-24 bg-[#141722] pointer-events-none"
              style={{ clipPath: 'polygon(100% 0, 100% 100%, 0 100%)' }}
            />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-7 text-white">
                <div className="inline-flex items-center gap-2 bg-black/30 px-3.5 py-1.5 font-display-condensed text-xs sm:text-sm font-extrabold uppercase tracking-[0.16em] text-white mb-4">
                  <Award className="w-4 h-4 text-[#FAAD36]" />
                  <span>19th Edition • Contingent Registrations Live</span>
                </div>

                <span className="font-marker block text-xl sm:text-3xl text-[#09090B]/90 -rotate-2 mb-[-0.32em]">
                  Claim Your Arena
                </span>
                <h2 className="font-display-tall text-[2.65rem] min-[390px]:text-[3.05rem] sm:text-7xl lg:text-[5.25rem] uppercase tracking-[0.01em] leading-[0.88] text-white">
                  <LetterRollText text="REGISTRATIONS OPEN NOW" scroll />
                </h2>

                <p className="mt-5 text-sm sm:text-base lg:text-lg text-white/95 font-normal max-w-xl leading-relaxed">
                  Secure your university&apos;s slot across Sports, Cultural, and Management Events. Register your contingent and lock in priority campus hospitality.
                </p>

                <div className="mt-7 sm:mt-9 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3.5 sm:gap-4">
                  <SlotRollButton
                    to="/register"
                    icon={UserPlus}
                    variant="dark"
                    className="text-sm sm:text-base px-8 py-4"
                  >
                    Register Now
                  </SlotRollButton>

                  <SlotRollButton
                    to="/contact"
                    showArrow={false}
                    variant="outline"
                    className="border-2 border-white/60 bg-black/15 hover:bg-black/30 text-sm sm:text-base px-7 py-4"
                  >
                    Contact Contingent Desk
                  </SlotRollButton>
                </div>
              </div>

              <div className="lg:col-span-5">
                <ClipReveal>
                  <div className="overflow-hidden border-2 border-white/35 bg-[#09090B] shadow-2xl relative group">
                    <img
                      src="/assets/collage/collage-1.jpg"
                      alt="Register for FLAME Kurukshetra 2027"
                      loading="lazy"
                      className="w-full h-56 sm:h-72 object-cover object-center transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white">
                      <div>
                        <div className="font-display-condensed text-xs font-extrabold uppercase tracking-[0.2em] text-[#FAAD36]">
                          OFFICIAL PORTAL
                        </div>
                        <div className="font-display-tall text-2xl sm:text-3xl uppercase leading-none mt-0.5">
                          22ND–26TH JANUARY 2027
                        </div>
                      </div>
                      <span className="h-3 w-3 rounded-full bg-emerald-400 animate-ping" />
                    </div>
                  </div>
                </ClipReveal>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
