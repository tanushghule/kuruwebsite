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
  PinnedNarrativeStage,
  EventsStackedShowcase,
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

// 3 Panels for About FLAME University (Complex, Stage, Arena)
const ABOUT_COLLAGE_PANELS = [
  {
    id: 'complex',
    tag: 'SPORTS',
    to: '/events?category=sports',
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
    to: '/events?category=cultural',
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
    to: '/events?category=management',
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
      {/* PRELOADER */}
      <GalleryPlayPreloader isLoading={isLoading} onComplete={handlePreloaderDone} />

      {/* =====================================================================
          SECTION 1: FULL-BLEED VIDEO HERO (Mobile & Desktop Optimized)
      ===================================================================== */}
      <section className="relative min-h-[100svh] w-full flex flex-col justify-end overflow-hidden bg-[#09090B]">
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

        <div
          className="absolute inset-0 z-[1]"
          style={{
            background:
              'linear-gradient(180deg, rgba(9,9,11,0.38) 0%, rgba(9,9,11,0.28) 42%, rgba(9,9,11,0.9) 82%, #09090B 100%)',
          }}
        />

        <div className="relative z-10 w-full px-4 sm:px-[5%] pt-24 pb-8 sm:pb-14">
          <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-10 items-end">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={!isLoading ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
              transition={{ duration: 0.8, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-7"
            >
              <div className="inline-flex items-center gap-2 font-gp-mono text-[10px] sm:text-xs text-[var(--color-primary-flame)] mb-3">
                <span className="h-2 w-2 rounded-full bg-[var(--color-primary-flame)] animate-pulse shrink-0" />
                <span>THE CONCLAVE OF CHAMPIONS • 19TH EDITION</span>
              </div>

              <h1 className="font-gp-display text-[2.4rem] min-[375px]:text-[2.85rem] sm:text-[4.5rem] lg:text-[5.25rem] xl:text-[6rem] text-white leading-[0.88] tracking-[-0.03em]">
                FLAME{' '}
                <span className="text-[var(--color-primary-flame)]">KURUKSHETRA</span>{' '}
                2027
              </h1>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={!isLoading ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
              transition={{ duration: 0.8, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-5 flex flex-col items-start lg:items-end"
            >
              <p className="text-xs sm:text-base text-white/80 font-light leading-relaxed max-w-md lg:text-right">
                Where India&apos;s finest collegiate athletes, artists, and management minds converge across five electrifying days of championship glory.
              </p>

              <div className="mt-5 sm:mt-6 flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3 w-full sm:w-auto">
                <Link
                  to="/register"
                  className="gp-btn gp-btn-flame w-full sm:w-auto justify-center text-sm"
                >
                  <UserPlus className="w-4 h-4 shrink-0" />
                  <span>Register Your Contingent</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" />
                </Link>

                <Link
                  to="/schedule"
                  className="gp-btn gp-btn-outline w-full sm:w-auto justify-center text-sm"
                >
                  <Calendar className="w-4 h-4 text-[var(--color-primary-flame)] shrink-0" />
                  <span>View Schedule</span>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 2: PINNED SMOOTH-SCROLL TEXT-SWAP STAGE
          (Viewport stays pinned while Countdown -> Credibility -> CTA cross-fade!)
      ===================================================================== */}
      <PinnedNarrativeStage countdown={countdown} />

      {/* =====================================================================
          SECTION 3: DISCIPLINES & EVENTS — 3 STACKED MOVING ROWS (ALL 35+ EVENTS)
          - Never pauses on hover, speeds up with mouse pointer
          - Zero overlapping cards, zero tags below
      ===================================================================== */}
      <section className="relative w-full bg-[#09090B] py-16 sm:py-24 border-t border-white/10 overflow-hidden">
        <ArchitecturalBackdrop glowPosition="right" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-[5%] mb-7 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="font-gp-mono text-[10px] sm:text-xs text-[var(--color-primary-flame)] block mb-2">
              CHOOSE YOUR ARENA • {SCHEDULE_EVENTS.length} OFFICIAL EVENTS
            </span>
            <h2 className="font-gp-display text-3xl sm:text-6xl lg:text-7xl text-white leading-[0.9]">
              DISCIPLINES &amp; <span className="text-[var(--color-primary-flame)]">EVENTS</span>
            </h2>
          </div>

          <Link to="/events" className="gp-btn gp-btn-outline text-xs sm:text-sm py-3 px-5 self-start md:self-auto">
            <span>Full Directory &amp; RNRs</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="relative z-10">
          <EventsStackedShowcase events={SCHEDULE_EVENTS} />
        </div>
      </section>

      {/* =====================================================================
          SECTION 4: ABOUT FLAME UNIVERSITY
          - Desktop: Expandable 3-panel collage
          - Mobile: 3 clean static clickable cards
      ===================================================================== */}
      <section className="relative w-full bg-[#EAE7E1] text-[#09090B] py-16 sm:py-28 px-4 sm:px-[5%] border-t border-black/10">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-8 sm:mb-14">
            <div className="max-w-3xl">
              <span className="font-gp-mono text-[10px] sm:text-xs text-[var(--color-primary-flame)] block mb-2.5">
                ABOUT FLAME UNIVERSITY • 70-ACRE CHAMPIONSHIP CAMPUS
              </span>
              <h2 className="font-gp-display text-3xl sm:text-6xl lg:text-7xl text-[#09090B] leading-[0.88]">
                WHERE LEGENDS RISE.{' '}
                <span className="text-[var(--color-primary-flame)]">RIVALRIES FORGED.</span>
              </h2>
            </div>
            <p className="text-xs sm:text-base text-[#09090B]/75 font-normal leading-relaxed max-w-md">
              FLAME Kurukshetra unites students across India from 22nd to 26th January 2027 across three flagship campus pillars.
            </p>
          </div>

          <ExpandableThreeCollage panels={ABOUT_COLLAGE_PANELS} />

          <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 pt-6 sm:pt-8 border-t border-black/15">
            <div className="flex items-center gap-2 text-[11px] sm:text-sm font-gp-mono text-[#09090B]/70">
              <Clock className="w-4 h-4 text-[var(--color-primary-flame)] shrink-0" />
              <span>22ND–26TH JANUARY 2027 • LAVALE CAMPUS, PUNE</span>
            </div>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
              <Link to="/register" className="gp-btn gp-btn-dark text-sm">
                <span>Register Your University</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <Link
                to="/faq"
                className="inline-flex items-center justify-center gap-1.5 px-5 py-3 text-sm font-medium text-[#09090B] hover:text-[var(--color-primary-flame)] transition"
              >
                <span>Contingent Guidelines</span>
                <ChevronRight className="w-4 h-4 text-[var(--color-primary-flame)]" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 5: ORGANIZING COMMITTEE
          (Ayush Kumar first -> Khushi Bhatia second -> everyone else)
      ===================================================================== */}
      <section className="relative bg-[#0B0C10] py-16 sm:py-24 px-4 sm:px-6 lg:px-8 border-b border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-10">
            <div>
              <div className="font-gp-mono text-[10px] sm:text-xs text-[var(--color-primary-flame)] mb-1.5">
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

          {/* 2-per-row on narrow mobile (clean & readable), 3 on larger phones, 4 on tablet, 6 on desktop */}
          <div className="grid grid-cols-2 min-[420px]:grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-2.5 sm:gap-4">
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
                      'linear-gradient(180deg, rgba(9,9,11,0.0) 42%, rgba(9,9,11,0.75) 72%, rgba(9,9,11,0.97) 100%)',
                  }}
                />
                <div className="absolute bottom-2 left-2 right-2 sm:bottom-3 sm:left-3 sm:right-3">
                  <h3 className="font-horizon text-[11px] sm:text-sm font-bold uppercase text-white leading-[1.15] break-words">
                    {head.name}
                  </h3>
                  <p className="text-[9.5px] sm:text-[11px] text-[var(--color-primary-flame)] font-medium leading-[1.15] break-words mt-0.5">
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
          - Desktop: Editorial statement + cursor photo trail
          - Mobile: Clean horizontal swipe gallery
      ===================================================================== */}
      <EditorialHighlightsTrail photos={COLLAGE_NINE_PHOTOS} />

      {/* =====================================================================
          SECTION 7: REGISTRATIONS OPEN NOW (50/50 Gallery Play Split)
      ===================================================================== */}
      <section className="relative w-full grid grid-cols-1 lg:grid-cols-2 min-h-[580px] lg:min-h-[700px] bg-[#EAE7E1] overflow-hidden">
        <div className="relative min-h-[280px] sm:min-h-[340px] lg:min-h-full overflow-hidden bg-[#09090B]">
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
          <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between text-white">
            <div>
              <span className="font-gp-mono text-[10px] text-[var(--color-primary-flame)] block">
                19TH EDITION • CONTINGENT PORTAL LIVE
              </span>
              <span className="font-gp-display text-xl sm:text-3xl">
                22ND–26TH JANUARY 2027
              </span>
            </div>
            <span className="h-3 w-3 rounded-full bg-[var(--color-primary-flame)] animate-ping" />
          </div>
        </div>

        <div className="relative flex flex-col justify-center px-5 sm:px-14 lg:px-16 py-12 sm:py-20 bg-[#EAE7E1] text-[#09090B] overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full opacity-45 blur-[95px]"
            style={{
              background:
                'radial-gradient(circle, #FE5A00 0%, #FAAD36 55%, transparent 75%)',
            }}
          />

          <div className="relative z-10 max-w-xl">
            <span className="font-gp-mono text-[10px] sm:text-xs text-[var(--color-primary-flame)] block mb-3">
              CONTINGENT REGISTRATIONS OPEN
            </span>

            <h2 className="font-gp-display text-[2.45rem] min-[390px]:text-[3rem] sm:text-[4.8rem] lg:text-[5.25rem] leading-[0.88] tracking-[-0.035em] text-[#09090B]">
              REGISTRATIONS
              <br />
              OPEN NOW
              <br />
              FOR <span className="text-[var(--color-primary-flame)]">2027.</span>
            </h2>

            <p className="mt-5 text-xs sm:text-base text-[#09090B]/75 font-normal leading-relaxed">
              Secure your university&apos;s slot across Sports, Cultural, and Management Events. Register your contingent now and lock in priority campus hospitality.
            </p>

            <div className="mt-7 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <Link
                to="/register"
                className="gp-btn gp-btn-dark w-full sm:w-auto min-w-[220px] text-sm"
              >
                <UserPlus className="w-4 h-4 shrink-0" />
                <span>Register Your Contingent</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" />
              </Link>

              <Link
                to="/contact"
                className="gp-btn border border-[#09090B]/30 text-[#09090B] hover:bg-[#09090B] hover:text-white w-full sm:w-auto text-sm"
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
