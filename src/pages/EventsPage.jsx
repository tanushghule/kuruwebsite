import React, { useState, useEffect, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  RotateCcw,
  ArrowUpRight,
  X,
  Calendar,
  MapPin,
  Trophy,
  Users,
  ChevronLeft,
  ChevronRight,
  BookOpen,
  UserPlus,
  CheckCircle2,
} from 'lucide-react';
import { SCHEDULE_EVENTS } from '../data/websiteContent';
import { ArchitecturalBackdrop } from '../components/GalleryPlayMotion';
import { cn } from '../utils/cn';

/**
 * Generates structured, zero-endless-scroll 4-chapter RNR decks
 * dynamically for every event in SCHEDULE_EVENTS.
 */
function buildEventRnrDeck(ev) {
  const isSports = ev.category === 'sports';
  const isCultural = ev.category === 'cultural';

  const divisions = isSports
    ? ["Men's Division", "Women's Division", 'Open / Team Tie']
    : isCultural
      ? ['Solo / Duo', 'Group Ensemble']
      : ['Standard Contingent', 'Open Case / Debate'];

  const chapters = [
    {
      id: 'overview',
      num: '01',
      title: 'Overview & Format',
      summary: ev.desc,
      points: [
        `Official Format: ${ev.format || 'Standard Inter-Collegiate Championship'}`,
        `Scheduled Window: ${ev.datesText} • ${ev.timing}`,
        `Championship Venue: ${ev.venue}`,
        `Awards & Laurels: ${ev.prize || 'Championship Trophy + Cash Prize'}`,
      ],
    },
    {
      id: 'eligibility',
      num: '02',
      title: 'Eligibility & Squad',
      summary: 'Mandatory verification & contingent registration requirements for all participating teams.',
      points: [
        'All participants must carry a valid College ID card and Government Photo ID at check-in.',
        'Only the Team Captain / Team POC email and phone number are required during contingent registration.',
        'Cross-college teams are not permitted unless explicitly listed under an Open bracket.',
        'Teams must report to the venue desk at least 30 minutes prior to their scheduled fixture.',
      ],
    },
    {
      id: 'rules',
      num: '03',
      title: isSports ? 'Match Rules & Scoring' : isCultural ? 'Stage Rules & Judging' : 'Round Rules & Evaluation',
      summary: isSports
        ? 'Officiated under standard national federation & inter-university championship rules.'
        : isCultural
          ? 'Evaluated by national industry judges on craft, originality, coordination, and stage presence.'
          : 'Structured multi-round evaluation focusing on analytical rigor, feasibility, and delivery.',
      points: isSports
        ? [
            'Non-marking court shoes / proper turf studs are mandatory according to arena surface.',
            'Walkover will be awarded if a team fails to report within 10 minutes of the official call.',
            'Live match scores, fouls, timeouts, and period clocks are tracked on the official Live Scores portal.',
            'Standard federation tie-breakers apply in knockout and playoff fixtures.',
          ]
        : isCultural
          ? [
            'Exceeding the allotted stage time limit incurs negative marking from the jury panel.',
            'Backing tracks / technical riders must be submitted in MP3/WAV format 2 hours prior.',
            'Vulgarity, pyrotechnics, or stage-damaging props are strictly prohibited.',
            'Jury scores across technique, choreography/composition, and impact are final.',
          ]
          : [
            'Case decks / pitch slides must be submitted before the round freeze deadline.',
            'Plagiarism or unauthorized external assistance results in immediate disqualification.',
            'Q&A rebuttal rounds are strictly timed by the arena moderator.',
            'Final rankings combine round weightages and panel evaluation.',
          ],
    },
    {
      id: 'conduct',
      num: '04',
      title: 'Conduct & Officiating',
      summary: 'Fair play, campus discipline, and protest protocol across the 70-acre FLAME campus.',
      points: [
        'The Chief Official, Referee, or Jury Chair’s decision on scoring and calls is final and binding.',
        'Formal protests must be submitted by the Team Captain within 15 minutes of match conclusion.',
        'Zero tolerance for unsportsmanlike conduct, substance use, or damage to campus property.',
        'Hospitality wristbands must be worn at all times inside the Arjuna Complex and arenas.',
      ],
    },
  ];

  return { divisions, chapters };
}

export default function EventsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || 'all';

  const [searchInput, setSearchInput] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [activeEvent, setActiveEvent] = useState(null);
  const [activeChapterIdx, setActiveChapterIdx] = useState(0);
  const [activeDivision, setActiveDivision] = useState(0);
  const [highlightedRuleIdx, setHighlightedRuleIdx] = useState(0);

  // Sync category & deep-linked ?event=<id> from HomePage 3D carousel
  useEffect(() => {
    const paramCat = searchParams.get('category');
    if (paramCat && ['sports', 'cultural', 'management'].includes(paramCat)) {
      setSelectedCategory(paramCat);
    } else if (!paramCat) {
      setSelectedCategory('all');
    }

    const eventId = searchParams.get('event');
    if (eventId) {
      const found = SCHEDULE_EVENTS.find((e) => e.id === eventId);
      if (found) {
        setActiveEvent(found);
        setActiveChapterIdx(0);
        setActiveDivision(0);
        setHighlightedRuleIdx(0);
      }
    }
  }, [searchParams]);

  // Close RNR Studio on Escape
  useEffect(() => {
    if (!activeEvent) return;
    const onKey = (e) => {
      if (e.key === 'Escape') closeRnrStudio();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeEvent]);

  const openRnrStudio = (ev) => {
    setActiveEvent(ev);
    setActiveChapterIdx(0);
    setActiveDivision(0);
    setHighlightedRuleIdx(0);
  };

  const closeRnrStudio = () => {
    setActiveEvent(null);
    if (searchParams.get('event')) {
      const next = new URLSearchParams(searchParams);
      next.delete('event');
      setSearchParams(next, { replace: true });
    }
  };

  const filteredEvents = useMemo(() => {
    return SCHEDULE_EVENTS.filter((ev) => {
      const matchesCat =
        selectedCategory === 'all' || ev.category === selectedCategory;
      const q = searchInput.trim().toLowerCase();
      const matchesSearch =
        !q ||
        ev.name.toLowerCase().includes(q) ||
        ev.categoryLabel.toLowerCase().includes(q) ||
        (ev.venue && ev.venue.toLowerCase().includes(q));
      return matchesCat && matchesSearch;
    });
  }, [selectedCategory, searchInput]);

  const handleCategoryChange = (val) => {
    setSelectedCategory(val);
    const next = new URLSearchParams(searchParams);
    if (val === 'all') next.delete('category');
    else next.set('category', val);
    setSearchParams(next);
  };

  const handleReset = () => {
    setSearchInput('');
    handleCategoryChange('all');
  };

  const rnrData = useMemo(
    () => (activeEvent ? buildEventRnrDeck(activeEvent) : null),
    [activeEvent]
  );

  return (
    <div className="min-h-screen w-full bg-[#09090B] text-white pb-24 pt-24 sm:pt-28 relative overflow-x-clip">
      <ArchitecturalBackdrop glowPosition="top" />

      {/* =====================================================================
          1. GALLERY PLAY EDITORIAL HEADER & SEARCH
      ===================================================================== */}
      <section className="relative z-10 max-w-7xl mx-auto px-[5%] pb-10 border-b border-white/10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <span className="font-gp-mono text-[11px] sm:text-xs text-[var(--color-primary-flame)] block mb-3">
              OFFICIAL DIRECTORY &amp; INTERACTIVE RNRs • {SCHEDULE_EVENTS.length} DISCIPLINES
            </span>
            <h1 className="font-gp-display text-4xl sm:text-6xl lg:text-7xl text-white leading-[0.88]">
              EVENTS &amp; <span className="text-[var(--color-primary-flame)]">RULEBOOKS</span>
            </h1>
            <p className="mt-4 text-sm sm:text-base text-white/70 font-light max-w-2xl">
              Tap any discipline to open its zero-scroll interactive RNR deck — review divisions, eligibility, and rules in seconds and register with one click.
            </p>
          </div>

          <div className="w-full lg:w-96 flex items-center gap-2">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-[var(--color-primary-flame)] absolute left-0 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="Search basketball, dance, MUN..."
                style={{ paddingLeft: '1.85rem' }}
                className="gp-input-underline"
              />
            </div>
            {(searchInput || selectedCategory !== 'all') && (
              <button
                type="button"
                onClick={handleReset}
                title="Reset filters"
                className="h-10 w-10 shrink-0 rounded-[4px] border border-white/20 bg-white/[0.04] hover:border-[var(--color-primary-flame)] flex items-center justify-center text-white/80 hover:text-white transition"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-8 flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
          {[
            { id: 'all', label: `All Events (${SCHEDULE_EVENTS.length})` },
            { id: 'sports', label: 'Sports Arena' },
            { id: 'cultural', label: 'Cultural Stage' },
            { id: 'management', label: 'Management Events' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => handleCategoryChange(tab.id)}
              className={cn(
                'shrink-0 rounded-[4px] px-4 py-2.5 text-xs font-gp-mono border transition-all duration-200',
                selectedCategory === tab.id
                  ? 'bg-[var(--color-primary-flame)] border-[var(--color-primary-flame)] text-white'
                  : 'bg-white/[0.03] border-white/15 text-white/70 hover:text-white hover:border-white/40'
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </section>

      {/* =====================================================================
          2. EVENTS EDITORIAL GRID
      ===================================================================== */}
      <section className="relative z-10 max-w-7xl mx-auto px-[5%] pt-10">
        {filteredEvents.length === 0 ? (
          <div className="rounded-[6px] border border-white/15 bg-[#121216] p-12 text-center">
            <p className="text-lg font-medium text-white">
              No events matched &ldquo;{searchInput}&rdquo;
            </p>
            <button
              type="button"
              onClick={handleReset}
              className="gp-btn gp-btn-flame mt-5 text-xs"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {filteredEvents.map((ev) => (
              <div
                key={ev.id}
                className="group relative flex flex-col justify-between overflow-hidden rounded-[8px] border border-white/12 bg-[#121216] hover:border-[var(--color-primary-flame)] transition-all duration-300"
              >
                {/* Photo Header */}
                <button
                  type="button"
                  onClick={() => openRnrStudio(ev)}
                  className="relative aspect-[16/10] w-full overflow-hidden text-left focus:outline-none"
                >
                  <img
                    src={ev.image}
                    alt={ev.name}
                    loading="lazy"
                    className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        'linear-gradient(180deg, rgba(9,9,11,0.12) 0%, rgba(9,9,11,0.85) 100%)',
                    }}
                  />
                  <div className="absolute top-3.5 left-3.5">
                    <span className="rounded-[3px] bg-[#09090B]/85 backdrop-blur-md border border-white/15 px-2.5 py-1 font-gp-mono text-[10px] text-[var(--color-primary-flame)]">
                      {ev.categoryLabel}
                    </span>
                  </div>
                  <div className="absolute bottom-3.5 left-3.5 right-3.5">
                    <h2 className="font-gp-display text-2xl sm:text-[1.65rem] text-white group-hover:text-[var(--color-primary-flame)] transition-colors leading-[0.95]">
                      {ev.name}
                    </h2>
                  </div>
                </button>

                {/* Card Meta & Instant RNR / Register Actions */}
                <div className="p-4 sm:p-5 flex flex-col flex-1 justify-between gap-4">
                  <div className="space-y-1.5 text-xs text-white/65">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-3.5 h-3.5 text-[var(--color-primary-flame)] shrink-0" />
                      <span className="truncate">{ev.datesText}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-3.5 h-3.5 text-[var(--color-accent-yellow)] shrink-0" />
                      <span className="truncate">{ev.venue}</span>
                    </div>
                    <p className="pt-1 text-white/75 font-light line-clamp-2 leading-relaxed">
                      {ev.desc}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-white/10 grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => openRnrStudio(ev)}
                      className="inline-flex items-center justify-center gap-1.5 rounded-[4px] border border-white/20 bg-white/[0.04] hover:border-[var(--color-primary-flame)] hover:text-[var(--color-primary-flame)] py-2.5 px-3 text-xs font-gp-mono text-white transition"
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>Open RNRs</span>
                    </button>

                    <Link
                      to={`/register?event=${ev.id}`}
                      className="inline-flex items-center justify-center gap-1.5 rounded-[4px] bg-[var(--color-primary-flame)] hover:bg-white text-white hover:text-[#09090B] py-2.5 px-3 text-xs font-gp-mono font-semibold transition"
                    >
                      <span>Register</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* =====================================================================
          3. ZERO-ENDLESS-SCROLL GALLERY PLAY RNR STUDIO MODAL
          - Pinned left visual card + 1-click Register CTA
          - Right 4-Chapter Interactive RNR Deck with orange highlight focus
      ===================================================================== */}
      <AnimatePresence>
        {activeEvent && rnrData && (
          <motion.div
            key="rnr-studio-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeRnrStudio}
            className="fixed inset-0 z-[180] bg-[#09090B]/88 backdrop-blur-xl flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
          >
            <motion.div
              key="rnr-studio-panel"
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.98 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-6xl rounded-[10px] border border-white/15 bg-[#0E0E12] shadow-[0_32px_90px_rgba(0,0,0,0.9)] overflow-hidden grid grid-cols-1 lg:grid-cols-12 max-h-[92vh]"
            >
              {/* Close Button */}
              <button
                type="button"
                onClick={closeRnrStudio}
                aria-label="Close RNR Studio"
                className="absolute top-3.5 right-3.5 z-30 h-9 w-9 rounded-[4px] bg-[#09090B]/80 border border-white/20 hover:border-[var(--color-primary-flame)] flex items-center justify-center text-white transition"
              >
                <X className="w-4 h-4" />
              </button>

              {/* LEFT PINNED COLUMN: Visual + Specs + Division Picker + Direct Register */}
              <div className="lg:col-span-5 relative flex flex-col justify-between bg-[#121216] border-b lg:border-b-0 lg:border-r border-white/10 overflow-hidden">
                <div className="relative h-44 sm:h-56 lg:h-64 w-full shrink-0 overflow-hidden">
                  <img
                    src={activeEvent.image}
                    alt={activeEvent.name}
                    className="h-full w-full object-cover"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        'linear-gradient(180deg, rgba(9,9,11,0.2) 0%, #121216 100%)',
                    }}
                  />
                  <div className="absolute bottom-3 left-5 right-12">
                    <span className="font-gp-mono text-[10px] text-[var(--color-primary-flame)] block mb-1">
                      {activeEvent.categoryLabel}
                    </span>
                    <h2 className="font-gp-display text-2xl sm:text-4xl text-white leading-[0.9]">
                      {activeEvent.name}
                    </h2>
                  </div>
                </div>

                <div className="p-5 sm:p-6 flex flex-col gap-4 flex-1 justify-between">
                  {/* Division Selector Pills */}
                  <div>
                    <span className="font-gp-mono text-[10px] text-white/50 block mb-2">
                      SELECT DIVISION / CATEGORY
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {rnrData.divisions.map((divLabel, dIdx) => (
                        <button
                          key={divLabel}
                          type="button"
                          onClick={() => setActiveDivision(dIdx)}
                          className={cn(
                            'rounded-[4px] px-3 py-1.5 text-xs font-medium border transition',
                            activeDivision === dIdx
                              ? 'bg-[var(--color-primary-flame)] border-[var(--color-primary-flame)] text-white'
                              : 'bg-white/[0.03] border-white/15 text-white/70 hover:text-white'
                          )}
                        >
                          {divLabel}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Quick Spec Grid */}
                  <div className="grid grid-cols-2 gap-2.5 text-xs">
                    <div className="rounded-[4px] border border-white/10 bg-white/[0.02] p-3">
                      <span className="font-gp-mono text-[9px] text-white/45 block">DATES</span>
                      <span className="text-white font-medium mt-0.5 block">{activeEvent.datesText}</span>
                    </div>
                    <div className="rounded-[4px] border border-white/10 bg-white/[0.02] p-3">
                      <span className="font-gp-mono text-[9px] text-white/45 block">VENUE</span>
                      <span className="text-white font-medium mt-0.5 block truncate">{activeEvent.venue}</span>
                    </div>
                  </div>

                  {/* Always-Visible 1-Click Registration CTA */}
                  <Link
                    to={`/register?event=${activeEvent.id}`}
                    className="gp-btn gp-btn-flame w-full justify-center py-3.5 text-sm"
                  >
                    <UserPlus className="w-4 h-4 shrink-0" />
                    <span>Register for {activeEvent.name}</span>
                    <ArrowUpRight className="w-4 h-4 shrink-0" />
                  </Link>
                </div>
              </div>

              {/* RIGHT INTERACTIVE RNR DECK (4 Chapters — Zero Endless Scroll!) */}
              <div className="lg:col-span-7 p-5 sm:p-8 flex flex-col justify-between overflow-y-auto max-h-[58vh] lg:max-h-[92vh]">
                <div>
                  {/* Chapter Stepper Tabs */}
                  <div className="flex flex-wrap items-center gap-2 pb-3 border-b border-white/10 pr-10">
                    {rnrData.chapters.map((ch, idx) => (
                      <button
                        key={ch.id}
                        type="button"
                        onClick={() => {
                          setActiveChapterIdx(idx);
                          setHighlightedRuleIdx(0);
                        }}
                        className={cn(
                          'shrink-0 rounded-[4px] px-3 py-2 text-xs font-gp-mono border transition-all',
                          activeChapterIdx === idx
                            ? 'bg-white text-[#09090B] border-white font-semibold'
                            : 'bg-white/[0.03] text-white/65 border-white/12 hover:text-white hover:border-white/35'
                        )}
                      >
                        {ch.num} {ch.title}
                      </button>
                    ))}
                  </div>

                  {/* Active Chapter Animated Panel */}
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={rnrData.chapters[activeChapterIdx].id}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.25 }}
                      className="mt-6"
                    >
                      <div className="flex items-center gap-2.5 font-gp-mono text-[11px] text-[var(--color-primary-flame)]">
                        <span>CHAPTER {rnrData.chapters[activeChapterIdx].num} / 04</span>
                        <span>•</span>
                        <span>{rnrData.divisions[activeDivision]}</span>
                      </div>

                      <h3 className="mt-2 font-gp-display text-3xl sm:text-4xl text-white leading-[0.95]">
                        {rnrData.chapters[activeChapterIdx].title}
                      </h3>

                      <p className="mt-3 text-sm sm:text-base text-white/75 font-light leading-relaxed">
                        {rnrData.chapters[activeChapterIdx].summary}
                      </p>

                      {/* Interactive Highlight-on-Click/Hover Rule Lines */}
                      <div className="mt-6 space-y-2.5">
                        {rnrData.chapters[activeChapterIdx].points.map((pt, pIdx) => {
                          const isFocused = highlightedRuleIdx === pIdx;
                          return (
                            <button
                              key={pt}
                              type="button"
                              onMouseEnter={() => setHighlightedRuleIdx(pIdx)}
                              onClick={() => setHighlightedRuleIdx(pIdx)}
                              className={cn(
                                'w-full text-left rounded-[6px] border p-3.5 sm:p-4 flex items-start gap-3 transition-all duration-200',
                                isFocused
                                  ? 'border-[var(--color-primary-flame)] bg-[var(--color-primary-flame)]/12 text-white'
                                  : 'border-white/10 bg-white/[0.02] text-white/65 hover:text-white'
                              )}
                            >
                              <CheckCircle2
                                className={cn(
                                  'w-4 h-4 shrink-0 mt-0.5 transition-colors',
                                  isFocused ? 'text-[var(--color-primary-flame)]' : 'text-white/35'
                                )}
                              />
                              <span
                                className={cn(
                                  'text-xs sm:text-sm leading-relaxed transition-colors',
                                  isFocused ? 'text-white font-medium' : 'text-white/70 font-light'
                                )}
                              >
                                {pt}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Bottom Prev / Next Chapter Navigation */}
                <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    disabled={activeChapterIdx === 0}
                    onClick={() => {
                      setActiveChapterIdx((i) => Math.max(0, i - 1));
                      setHighlightedRuleIdx(0);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-[4px] border border-white/15 px-3.5 py-2 text-xs font-gp-mono text-white/80 hover:border-white disabled:opacity-35 transition"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span>Prev Section</span>
                  </button>

                  <span className="font-gp-mono text-[10px] text-white/45">
                    {activeChapterIdx + 1} OF {rnrData.chapters.length}
                  </span>

                  <button
                    type="button"
                    disabled={activeChapterIdx === rnrData.chapters.length - 1}
                    onClick={() => {
                      setActiveChapterIdx((i) => Math.min(rnrData.chapters.length - 1, i + 1));
                      setHighlightedRuleIdx(0);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-[4px] bg-white text-[#09090B] hover:bg-[var(--color-primary-flame)] hover:text-white px-3.5 py-2 text-xs font-gp-mono font-semibold disabled:opacity-35 transition"
                  >
                    <span>Next Section</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
