import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Calendar,
  UserPlus,
  Users,
  Clock,
  ChevronRight,
} from 'lucide-react';
import {
  SCHEDULE_EVENTS,
  COMMITTEE_HEADS,
} from '../data/websiteContent';
import {
  GalleryPlayPreloader,
  ArchitecturalBackdrop,
  BlurRevealLine,
  Events3DCarousel,
  ExpandableThreeCollage,
  EditorialHighlightsTrail,
} from '../components/GalleryPlayMotion';

// Target Kickoff: 22nd January 2027 09:00:00 IST
const TARGET_DATE = new Date('2027-01-22T09:00:00+05:30').getTime();

// 9 distinct photos for Highlights from Last Edition
const COLLAGE_NINE_PHOTOS = [
  { id: 'c-1', image: '/assets/collage/collage-1.jpg', title: 'Kurukshetra Arena Highlights' },
  { id: 'c-2', image: '/assets/collage/collage-2.jpg', title: 'Mainstage Cultural Showcase' },
  { id: 'c-3', image: '/assets/collage/collage-3.jpg', title: 'Track & Field Championship' },
  { id: 'c-4', image: '/assets/collage/collage-4.jpg', title: 'Inter-University Showdown' },
  { id: 'c-5', image: '/assets/collage/collage-5.jpg', title: 'Floodlit Turf Action' },
  { id: 'c-6', image: '/assets/collage/collage-6.jpg', title: 'Amphitheater Evening Energy' },
  { id: 'c-7', image: '/assets/collage/collage-7.jpg', title: 'Court Championship Rally' },
  { id: 'c-8', image: '/assets/collage/collage-8.jpg', title: 'Team Spirit & Podium Glory' },
  { id: 'c-9', image: '/assets/collage/collage-9.jpg', title: 'Campus Festival Moments' },
];

// 3 Expandable Panels for About FLAME University (Complex, Stage, Arena)
const ABOUT_COLLAGE_PANELS = [
  {
    id: 'complex',
    tag: 'SPORTS',
    title: 'ARJUNA SPORTS COMPLEX',
    image: '/flamecampusphoto.jpg',
    desc: 'Hosted across FLAME University’s 70-acre campus, the Arjuna Sports Complex delivers championship-grade sporting infrastructure across outdoor floodlit turfs and indoor arenas.',
    bullets: [
      'International-standard synthetic indoor courts & floodlit fields',
      '20+ inter-university athletic disciplines officiated live',
      'Dedicated athlete hospitality & recovery zones across 5 days',
    ],
  },
  {
    id: 'stage',
    tag: 'CULTURALS',
    title: 'CULTURALS & STAGE',
    image: '/assets/collage/collage-2.jpg',
    desc: 'Concert-grade amphitheater evenings where India’s finest collegiate dancers, bands, vocalists, and theatre ensembles take center stage under the Pune sky.',
    bullets: [
      'Western & Indian group dance, solo spotlights, and street plays',
      'Mainstage Battle of Bands & live acoustic courtyard showcases',
      'Judged by national industry artists and performing arts stalwarts',
    ],
  },
  {
    id: 'arena',
    tag: 'MANAGEMENT',
    title: 'MANAGEMENT ARENA',
    image: '/assets/events/mun.jpg',
    desc: 'High-stakes boardrooms, policy debates, and live strategy simulations testing analytical rigor, negotiation, and leadership under pressure.',
    bullets: [
      'Flagship case wars, mock stock & live auction bidding battles',
      'Model United Nations committees & crisis command simulations',
      'Cash awards, seed grants, and national contingent laurels',
    ],
  },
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

export default function HomePage() {
  const [isLoading, setIsLoading] = useState(true);
  const countdown = useCountdown(TARGET_DATE);
  const heroVideoRef = useRef(null);

  const handlePreloaderDone = useCallback(() => {
    setIsLoading(false);
  }, []);

  useEffect(() => {
    const vid = heroVideoRef.current;
    if (vid) {
      vid.defaultMuted = true;
      vid.muted = true;
      vid.play().catch(() => {});
    }
  }, []);

  return (
    <div className="min-h-screen w-full bg-[#09090B] text-white overflow-x-clip">
      {/* =====================================================================
          PRELOADER: GALLERY PLAY SHIMMER CURTAIN
      ===================================================================== */}
      <GalleryPlayPreloader isLoading={isLoading} onComplete={handlePreloaderDone} />

      {/* =====================================================================
          SECTION 1: FULL-BLEED GALLERY PLAY VIDEO HERO
          - Bottom-pinned horizontal split: Left H1 + Right copy & TWO buttons
            ("Register Your Contingent" + "Explore Events")
      ===================================================================== */}
      <section className="relative min-h-[100svh] w-full flex flex-col justify-end overflow-hidden bg-[#09090B]">
        {/* Full-bleed Looping Video */}
        <video
          ref={heroVideoRef}
          src="/bgvid.mp4"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          className="absolute inset-0 h-full w-full object-cover object-center z-0"
        >
          <source src="/bgvid.mp4" type="video/mp4" />
        </video>

        {/* Gallery Play Signature Bottom Fade into Obsidian */}
        <div
          className="absolute inset-0 z-[1]"
          style={{
            background:
              'linear-gradient(180deg, rgba(9,9,11,0.35) 0%, rgba(9,9,11,0.28) 45%, rgba(9,9,11,0.88) 82%, #09090B 100%)',
          }}
        />

        {/* Hero Bottom-Pinned Editorial Split */}
        <div className="relative z-10 w-full px-[5%] pt-28 pb-10 sm:pb-14">
          <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-end">
            {/* Left: Monumental Uppercase Display H1 */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={!isLoading ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
              transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-7"
            >
              <div className="inline-flex items-center gap-2.5 font-gp-mono text-[11px] sm:text-xs text-[var(--color-primary-flame)] mb-4">
                <span className="h-2 w-2 rounded-full bg-[var(--color-primary-flame)] animate-pulse" />
                <span>THE CONCLAVE OF CHAMPIONS • 19TH EDITION • 22–26 JAN 2027</span>
              </div>

              <h1 className="font-gp-display text-[2.75rem] min-[390px]:text-[3.3rem] sm:text-[4.5rem] lg:text-[5.25rem] xl:text-[6rem] text-white leading-[0.88] tracking-[-0.03em]">
                FLAME{' '}
                <span className="text-[var(--color-primary-flame)]">KURUKSHETRA</span>{' '}
                2027
              </h1>
            </motion.div>

            {/* Right: Subcopy + Dual Buttons (Register Your Contingent & Explore Events) */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={!isLoading ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
              transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-5 flex flex-col items-start lg:items-end"
            >
              <p className="text-sm sm:text-base text-white/80 font-light leading-relaxed max-w-md lg:text-right">
                Where India&apos;s finest collegiate athletes, artists, and management minds converge across five electrifying days of championship glory at FLAME University.
              </p>

              <div className="mt-6 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto">
                <Link
                  to="/register"
                  className="gp-btn gp-btn-flame w-full sm:w-auto justify-center"
                >
                  <UserPlus className="w-4 h-4 shrink-0" />
                  <span>Register Your Contingent</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" />
                </Link>

                <Link
                  to="/events"
                  className="gp-btn gp-btn-outline w-full sm:w-auto justify-center"
                >
                  <Calendar className="w-4 h-4 text-[var(--color-primary-flame)] shrink-0" />
                  <span>Explore Events</span>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 2: COUNTDOWN & CREDIBILITY ("Work That Speaks Louder Than Words")
      ===================================================================== */}
      <section className="relative w-full bg-[#09090B] py-20 sm:py-28 px-[5%] border-t border-white/10 overflow-hidden">
        <ArchitecturalBackdrop glowPosition="top" />

        <div className="relative z-10 max-w-7xl mx-auto">
          {/* Monumental Centered Blur-Reveal Statement */}
          <div className="text-center max-w-5xl mx-auto">
            <span className="font-gp-mono text-[11px] sm:text-xs text-[var(--color-primary-flame)] block mb-4">
              OFFICIAL COUNTDOWN • 22ND–26TH JANUARY 2027
            </span>

            <BlurRevealLine>
              <h2 className="font-gp-display text-[2.8rem] min-[390px]:text-[3.4rem] sm:text-[5.5rem] lg:text-[7.25rem] text-white leading-[0.88] tracking-[-0.035em]">
                GLORY THAT SPEAKS{' '}
                <span className="text-[var(--color-primary-flame)]">LOUDER</span> THAN WORDS.
              </h2>
            </BlurRevealLine>
          </div>

          {/* Live Countdown Strip */}
          <div className="mt-12 sm:mt-16 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-5 max-w-4xl mx-auto">
            {[
              { value: String(countdown.days).padStart(2, '0'), label: 'DAYS', accent: '#FE5A00' },
              { value: String(countdown.hours).padStart(2, '0'), label: 'HOURS', accent: '#FAAD36' },
              { value: String(countdown.minutes).padStart(2, '0'), label: 'MINUTES', accent: '#FFFFFF' },
              { value: String(countdown.seconds).padStart(2, '0'), label: 'SECONDS', accent: '#FE5A00' },
            ].map((unit) => (
              <div
                key={unit.label}
                className="rounded-[6px] border border-white/15 bg-[#121216]/90 backdrop-blur-md p-5 sm:p-7 flex flex-col items-center justify-center text-center"
                style={{ borderTop: `2px solid ${unit.accent}` }}
              >
                <span className="font-gp-display text-4xl sm:text-6xl text-white tabular-nums leading-none">
                  {unit.value}
                </span>
                <span
                  className="mt-2 font-gp-mono text-[10px] sm:text-xs"
                  style={{ color: unit.accent }}
                >
                  {unit.label}
                </span>
              </div>
            ))}
          </div>

          {/* 4 Credibility Metrics (Strength, Athletes, Disciplines, Prize Pool) */}
          <div className="mt-12 sm:mt-16 pt-12 border-t border-white/10 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {[
              {
                number: '50+',
                label: 'Partner Universities',
                sub: 'National contingents competing for the Overall Championship',
                accent: '#FE5A00',
              },
              {
                number: '8.5K+',
                label: 'Collegiate Athletes',
                sub: 'Players, performers, and strategists competing on campus',
                accent: '#FAAD36',
              },
              {
                number: '35+',
                label: 'Flagship Disciplines',
                sub: 'Spanning Sports, Cultural, and Management Events arenas',
                accent: '#FFFFFF',
              },
              {
                number: '₹10L+',
                label: 'Championship Prize Pool',
                sub: 'Cash awards, Phoenix trophies, and seed grants up for grabs',
                accent: '#FE5A00',
              },
            ].map((stat, idx) => (
              <BlurRevealLine key={stat.label} delay={idx * 0.08}>
                <div className="h-full rounded-[6px] border border-white/12 bg-white/[0.02] hover:border-[var(--color-primary-flame)]/60 p-5 sm:p-7 flex flex-col justify-between transition-colors duration-300">
                  <div>
                    <div
                      className="font-gp-display text-4xl sm:text-5xl lg:text-6xl leading-none"
                      style={{ color: stat.accent }}
                    >
                      {stat.number}
                    </div>
                    <div className="mt-3 text-sm sm:text-base font-semibold uppercase tracking-wide text-white">
                      {stat.label}
                    </div>
                  </div>
                  <p className="mt-2.5 text-xs sm:text-sm text-white/60 font-light leading-relaxed">
                    {stat.sub}
                  </p>
                </div>
              </BlurRevealLine>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 3: 3D ROTATING EVENTS CAROUSEL (ALL 35+ EVENTS)
      ===================================================================== */}
      <section className="relative w-full bg-[#09090B] py-16 sm:py-24 border-t border-white/10 overflow-hidden">
        <ArchitecturalBackdrop glowPosition="right" />

        <div className="relative z-10 max-w-7xl mx-auto px-[5%] mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="font-gp-mono text-[11px] sm:text-xs text-[var(--color-primary-flame)] block mb-2">
              CHOOSE YOUR ARENA • {SCHEDULE_EVENTS.length} OFFICIAL EVENTS
            </span>
            <h2 className="font-gp-display text-4xl sm:text-6xl lg:text-7xl text-white leading-[0.9]">
              DISCIPLINES &amp; <span className="text-[var(--color-primary-flame)]">EVENTS</span>
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <Link to="/events" className="gp-btn gp-btn-outline text-xs sm:text-sm py-3 px-5">
              <span>Full Directory &amp; RNRs</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        <div className="relative z-10">
          <Events3DCarousel events={SCHEDULE_EVENTS} />
        </div>
      </section>

      {/* =====================================================================
          SECTION 4: ABOUT FLAME UNIVERSITY — EXPANDABLE 3-PICTURE COLLAGE
          ("Creative Precision. Cultural Depth." Gallery Play Light Stone Section)
      ===================================================================== */}
      <section className="relative w-full bg-[#EAE7E1] text-[#09090B] py-20 sm:py-28 px-[5%] border-t border-black/10">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-14">
            <div className="max-w-3xl">
              <span className="font-gp-mono text-[11px] sm:text-xs text-[var(--color-primary-flame)] block mb-3">
                ABOUT FLAME UNIVERSITY • 70-ACRE CHAMPIONSHIP CAMPUS
              </span>
              <h2 className="font-gp-display text-4xl sm:text-6xl lg:text-7xl text-[#09090B] leading-[0.88]">
                WHERE LEGENDS RISE.{' '}
                <span className="text-[var(--color-primary-flame)]">RIVALRIES FORGED.</span>
              </h2>
            </div>
            <p className="text-sm sm:text-base text-[#09090B]/75 font-normal leading-relaxed max-w-md">
              FLAME Kurukshetra unites students across India from 22nd to 26th January 2027 across three flagship campus pillars — hover or tap each panel to explore.
            </p>
          </div>

          {/* 3 Expandable Vertical Panels: Complex, Stage, Arena */}
          <ExpandableThreeCollage panels={ABOUT_COLLAGE_PANELS} />

          {/* Action Row */}
          <div className="mt-10 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 pt-8 border-t border-black/15">
            <div className="flex items-center gap-2 text-xs sm:text-sm font-gp-mono text-[#09090B]/70">
              <Clock className="w-4 h-4 text-[var(--color-primary-flame)]" />
              <span>22ND–26TH JANUARY 2027 • LAVALE CAMPUS, PUNE</span>
            </div>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <Link to="/register" className="gp-btn gp-btn-dark">
                <span>Register Your University</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <Link
                to="/faq"
                className="inline-flex items-center justify-center gap-1.5 px-5 py-3.5 text-sm font-medium text-[#09090B] hover:text-[var(--color-primary-flame)] transition"
              >
                <span>Contingent Guidelines</span>
                <ChevronRight className="w-4 h-4 text-[var(--color-primary-flame)]" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 5: ORGANIZING COMMITTEE (Preserved intact as requested)
      ===================================================================== */}
      <section className="relative bg-[#0B0C10] py-16 sm:py-24 px-3 sm:px-6 lg:px-8 border-b border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-10 px-1">
            <div>
              <div className="font-gp-mono text-xs text-[var(--color-primary-flame)] mb-1.5">
                THE ARCHITECTS OF KURUKSHETRA
              </div>
              <h2 className="font-gp-display text-3xl sm:text-5xl lg:text-6xl uppercase text-white leading-[0.92]">
                ORGANIZING <span className="text-[var(--color-primary-flame)]">COMMITTEE</span>
              </h2>
            </div>
            <Link
              to="/committee"
              className="gp-btn gp-btn-outline text-xs py-3 px-5 self-start sm:self-auto"
            >
              <Users className="w-4 h-4" />
              <span>Meet the OC</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          {/* 3-per-row on mobile, 4 on tablet, 6 on desktop — Preserved exactly */}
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
        </div>
      </section>

      {/* =====================================================================
          SECTION 6: HIGHLIGHTS FROM LAST EDITION
          ("Gallery Play is building a creative platform" Editorial + Image Trail)
      ===================================================================== */}
      <EditorialHighlightsTrail photos={COLLAGE_NINE_PHOTOS} />

      {/* =====================================================================
          SECTION 7: REGISTRATIONS OPEN NOW
          ("Ready to Play at the Highest Level?" 50/50 Gallery Play Split)
      ===================================================================== */}
      <section className="relative w-full grid grid-cols-1 lg:grid-cols-2 min-h-[640px] lg:min-h-[720px] bg-[#EAE7E1] overflow-hidden">
        {/* Left 50%: High-Contrast Monochrome Action Photography */}
        <div className="relative min-h-[320px] lg:min-h-full overflow-hidden bg-[#09090B]">
          <img
            src="/assets/collage/collage-1.jpg"
            alt="FLAME Kurukshetra 2027 Championship"
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover object-center grayscale contrast-125"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(9,9,11,0.2) 0%, rgba(9,9,11,0.68) 100%)',
            }}
          />
          <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between text-white">
            <div>
              <span className="font-gp-mono text-[10px] text-[var(--color-primary-flame)] block">
                19TH EDITION • CONTINGENT PORTAL LIVE
              </span>
              <span className="font-gp-display text-2xl sm:text-3xl">
                22ND–26TH JANUARY 2027
              </span>
            </div>
            <span className="h-3 w-3 rounded-full bg-[var(--color-primary-flame)] animate-ping" />
          </div>
        </div>

        {/* Right 50%: Light Stone Panel + Flame Thermal Glow + Monumental Stacked CTA */}
        <div className="relative flex flex-col justify-center px-[7%] sm:px-14 lg:px-16 py-16 sm:py-20 bg-[#EAE7E1] text-[#09090B] overflow-hidden">
          {/* Bottom-Right Subtle Flame Amber Glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full opacity-45 blur-[95px]"
            style={{
              background:
                'radial-gradient(circle, #FE5A00 0%, #FAAD36 55%, transparent 75%)',
            }}
          />

          <div className="relative z-10 max-w-xl">
            <span className="font-gp-mono text-xs text-[var(--color-primary-flame)] block mb-4">
              CONTINGENT REGISTRATIONS OPEN
            </span>

            <h2 className="font-gp-display text-[3rem] min-[390px]:text-[3.6rem] sm:text-[4.8rem] lg:text-[5.25rem] leading-[0.88] tracking-[-0.035em] text-[#09090B]">
              REGISTRATIONS
              <br />
              OPEN NOW
              <br />
              FOR <span className="text-[var(--color-primary-flame)]">2027.</span>
            </h2>

            <p className="mt-6 text-sm sm:text-base text-[#09090B]/75 font-normal leading-relaxed">
              Secure your university&apos;s slot across Sports, Cultural, and Management Events. Register your contingent now and lock in priority campus hospitality.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
              <Link
                to="/register"
                className="gp-btn gp-btn-dark w-full sm:w-auto min-w-[230px]"
              >
                <UserPlus className="w-4 h-4 shrink-0" />
                <span>Register Your Contingent</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" />
              </Link>

              <Link
                to="/contact"
                className="gp-btn border border-[#09090B]/30 text-[#09090B] hover:bg-[#09090B] hover:text-white w-full sm:w-auto"
              >
                <span>Contact Contingent Desk</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
