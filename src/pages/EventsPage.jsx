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
  BookOpen,
  UserPlus,
  CheckCircle2,
  Download,
} from 'lucide-react';
import { SCHEDULE_EVENTS } from '../data/websiteContent';
import { ArchitecturalBackdrop } from '../components/GalleryPlayMotion';
import { cn } from '../utils/cn';

/**
 * Generates structured RNRs for each event (displayed all-at-once cleanly)
 */
function buildEventRnrSheet(ev) {
  const isSports = ev.category === 'sports';
  const isCultural = ev.category === 'cultural';

  const divisions = isSports
    ? ["Men's Division", "Women's Division", 'Open / Team Tie']
    : isCultural
      ? ['Solo / Duo', 'Group Ensemble']
      : ['Standard Contingent', 'Open Case / Debate'];

  const sections = [
    {
      num: '01',
      title: 'Format & Schedule',
      points: [
        `Format: ${ev.format || 'Standard Inter-Collegiate Championship'}`,
        `Dates & Timing: ${ev.datesText} • ${ev.timing}`,
        `Venue: ${ev.venue}`,
        `Awards: ${ev.prize || 'Championship Trophy + Cash Prize'}`,
      ],
    },
    {
      num: '02',
      title: 'Eligibility & Registration',
      points: [
        'Valid College ID card and Government Photo ID are mandatory at check-in.',
        'Only the Team Captain / Team POC email and phone number are required during contingent registration.',
        'Cross-college teams are not permitted unless explicitly listed under an Open bracket.',
        'Teams must report to the venue desk at least 30 minutes before their scheduled fixture.',
      ],
    },
    {
      num: '03',
      title: isSports ? 'Match Rules & Scoring' : isCultural ? 'Stage Rules & Judging' : 'Round Rules & Evaluation',
      points: isSports
        ? [
            'Non-marking court shoes / proper turf studs are mandatory according to arena surface.',
            'Walkover will be awarded if a team fails to report within 10 minutes of the official call.',
            'Live match scores, fouls, timeouts, and period clocks are tracked on the official Live Scores Hub.',
            'Standard national federation rules and tie-breakers apply across knockout and league fixtures.',
          ]
        : isCultural
          ? [
            'Exceeding the allotted stage time limit incurs negative marking from the jury panel.',
            'Backing tracks and technical riders must be submitted in MP3/WAV format 2 hours prior.',
            'Vulgarity, pyrotechnics, or stage-damaging props are strictly prohibited.',
            'Jury scores across craft, choreography/composition, and stage impact are final.',
          ]
          : [
            'Case decks / pitch slides must be submitted prior to the round freeze deadline.',
            'Plagiarism or unauthorized external assistance results in immediate disqualification.',
            'Q&A rebuttal rounds are strictly timed by the arena moderator.',
            'Final standings combine round weightages and panel evaluation.',
          ],
    },
    {
      num: '04',
      title: 'Conduct & Officiating',
      points: [
        'The Chief Official, Referee, or Jury Chair decision on scoring and calls is final and binding.',
        'Formal protests must be submitted by the Team Captain within 15 minutes of match conclusion.',
        'Zero tolerance for unsportsmanlike conduct, substance use, or damage to FLAME campus property.',
      ],
    },
  ];

  return { divisions, sections };
}

/**
 * Generates a clean, valid standalone PDF file for any event's RNRs on the fly
 */
function downloadEventRnrPdf(ev, rnrData) {
  const escapePdf = (str) =>
    String(str || '')
      .replace(/[^\x20-\x7E]/g, ' ')
      .replace(/\\/g, '\\\\')
      .replace(/\(/g, '\\(')
      .replace(/\)/g, '\\)');

  const wrapLine = (text, maxChars = 84) => {
    const words = String(text || '').split(' ');
    const lines = [];
    let current = '';
    for (const w of words) {
      if ((current + ' ' + w).trim().length > maxChars) {
        if (current) lines.push(current.trim());
        current = w;
      } else {
        current = (current + ' ' + w).trim();
      }
    }
    if (current) lines.push(current.trim());
    return lines;
  };

  const cmds = [];
  let y = 785;

  const pushText = (txt, size = 10, bold = false, x = 48) => {
    if (y < 48) return;
    cmds.push(`BT /${bold ? 'F2' : 'F1'} ${size} Tf ${x} ${y} Td (${escapePdf(txt)}) Tj ET`);
    y -= size + 5;
  };

  pushText('FLAME KURUKSHETRA 2027 - OFFICIAL RULES & REGULATIONS (RNR)', 11, true);
  pushText(ev.name.toUpperCase(), 18, true);
  y -= 4;
  pushText(`Category: ${ev.categoryLabel}   |   Dates: ${ev.datesText}`, 10, false);
  pushText(`Venue: ${ev.venue}   |   Divisions: ${rnrData.divisions.join(', ')}`, 10, false);
  y -= 10;

  for (const sec of rnrData.sections) {
    pushText(`${sec.num}. ${sec.title.toUpperCase()}`, 12, true);
    for (const pt of sec.points) {
      const wrapped = wrapLine(`- ${pt}`, 86);
      for (const line of wrapped) {
        pushText(line, 9.5, false, 56);
      }
    }
    y -= 6;
  }

  y -= 8;
  pushText('Official Portal: https://kuruwebsite.vercel.app  |  FLAME University, Pune', 9, false);

  const stream = cmds.join('\n');
  const objects = [
    '1 0 obj << /Type /Catalog /Pages 2 0 R >> endobj',
    '2 0 obj << /Type /Pages /Kids [3 0 R] /Count 1 >> endobj',
    '3 0 obj << /Type /Page /Parent 2 0 R /MediaBox [0 0 612 842] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >> endobj',
    '4 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica >> endobj',
    '5 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >> endobj',
    `6 0 obj << /Length ${stream.length} >> stream\n${stream}\nendstream endobj`,
  ];

  let pdf = '%PDF-1.4\n';
  const offsets = [0];
  for (const obj of objects) {
    offsets.push(pdf.length);
    pdf += obj + '\n';
  }
  const xrefStart = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  for (let i = 1; i < offsets.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer << /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF`;

  const blob = new Blob([pdf], { type: 'application/pdf' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  const safeSlug = ev.id.replace(/[^a-z0-9-_]/gi, '_');
  a.href = url;
  a.download = `FLAME_Kurukshetra_2027_${safeSlug}_RNR.pdf`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export default function EventsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || 'all';

  const [searchInput, setSearchInput] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [activeEvent, setActiveEvent] = useState(null);
  const [activeDivision, setActiveDivision] = useState(0);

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
        setActiveDivision(0);
      }
    }
  }, [searchParams]);

  useEffect(() => {
    if (!activeEvent) return;
    const onKey = (e) => {
      if (e.key === 'Escape') closeRnrSheet();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeEvent]);

  const openRnrSheet = (ev) => {
    setActiveEvent(ev);
    setActiveDivision(0);
  };

  const closeRnrSheet = () => {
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
    () => (activeEvent ? buildEventRnrSheet(activeEvent) : null),
    [activeEvent]
  );

  return (
    <div className="min-h-screen w-full bg-[#09090B] text-white pb-24 pt-24 sm:pt-28 relative overflow-x-clip">
      <ArchitecturalBackdrop glowPosition="top" />

      {/* 1. HEADER & SEARCH */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-[5%] pb-8 sm:pb-10 border-b border-white/10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <span className="font-gp-mono text-[10px] sm:text-xs text-[var(--color-primary-flame)] block mb-2.5">
              OFFICIAL DIRECTORY &amp; RULEBOOKS • {SCHEDULE_EVENTS.length} DISCIPLINES
            </span>
            <h1 className="font-gp-display text-4xl sm:text-6xl lg:text-7xl text-white leading-[0.88]">
              EVENTS &amp; <span className="text-[var(--color-primary-flame)]">RULEBOOKS</span>
            </h1>
            <p className="mt-3 text-xs sm:text-base text-white/70 font-light max-w-2xl">
              Tap any discipline to view all official RNRs at once, download the event RNR PDF, or register your contingent in one click.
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
        <div className="mt-7 flex flex-wrap items-center gap-2">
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
                'rounded-[4px] px-3.5 sm:px-4 py-2 text-[11px] sm:text-xs font-gp-mono border transition-all duration-200',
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

      {/* 2. EVENTS GRID */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-[5%] pt-8 sm:pt-10">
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
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {filteredEvents.map((ev) => (
              <div
                key={ev.id}
                className="group relative flex flex-col justify-between overflow-hidden rounded-[8px] border border-white/12 bg-[#121216] hover:border-[var(--color-primary-flame)] transition-all duration-300"
              >
                <button
                  type="button"
                  onClick={() => openRnrSheet(ev)}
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
                        'linear-gradient(180deg, rgba(9,9,11,0.12) 0%, rgba(9,9,11,0.88) 100%)',
                    }}
                  />
                  <div className="absolute top-3 left-3">
                    <span className="rounded-[3px] bg-[#09090B]/85 backdrop-blur-md border border-white/15 px-2.5 py-1 font-gp-mono text-[10px] text-[var(--color-primary-flame)]">
                      {ev.categoryLabel}
                    </span>
                  </div>
                  <div className="absolute bottom-3 left-3.5 right-3.5">
                    <h2 className="font-gp-display text-2xl sm:text-[1.65rem] text-white group-hover:text-[var(--color-primary-flame)] transition-colors leading-[0.95]">
                      {ev.name}
                    </h2>
                  </div>
                </button>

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
                      onClick={() => openRnrSheet(ev)}
                      className="inline-flex items-center justify-center gap-1.5 rounded-[4px] border border-white/20 bg-white/[0.04] hover:border-[var(--color-primary-flame)] hover:text-[var(--color-primary-flame)] py-2.5 px-3 text-xs font-gp-mono text-white transition"
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>View RNRs</span>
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

      {/* 3. ALL-AT-ONCE RNR SHEET MODAL + DIRECT PDF DOWNLOAD */}
      <AnimatePresence>
        {activeEvent && rnrData && (
          <motion.div
            key="rnr-sheet-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeRnrSheet}
            className="fixed inset-0 z-[180] bg-[#09090B]/90 backdrop-blur-xl flex items-center justify-center p-2.5 sm:p-6 overflow-y-auto"
          >
            <motion.div
              key="rnr-sheet-panel"
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 14, scale: 0.98 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-6xl rounded-[10px] border border-white/15 bg-[#0E0E12] shadow-[0_32px_90px_rgba(0,0,0,0.92)] overflow-hidden flex flex-col lg:grid lg:grid-cols-12 max-h-[92vh]"
            >
              {/* Close Button */}
              <button
                type="button"
                onClick={closeRnrSheet}
                aria-label="Close RNR Sheet"
                className="absolute top-3 right-3 z-30 h-9 w-9 rounded-[4px] bg-[#09090B]/85 border border-white/20 hover:border-[var(--color-primary-flame)] flex items-center justify-center text-white transition"
              >
                <X className="w-4 h-4" />
              </button>

              {/* LEFT SUMMARY COLUMN (Pinned on Desktop, Compact Top on Mobile) */}
              <div className="lg:col-span-4 bg-[#121216] border-b lg:border-b-0 lg:border-r border-white/10 flex flex-col justify-between shrink-0">
                <div className="relative h-36 sm:h-48 lg:h-52 w-full overflow-hidden">
                  <img
                    src={activeEvent.image}
                    alt={activeEvent.name}
                    className="h-full w-full object-cover"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        'linear-gradient(180deg, rgba(9,9,11,0.18) 0%, #121216 100%)',
                    }}
                  />
                  <div className="absolute bottom-3 left-4 right-12">
                    <span className="font-gp-mono text-[10px] text-[var(--color-primary-flame)] block mb-0.5">
                      {activeEvent.categoryLabel}
                    </span>
                    <h2 className="font-gp-display text-2xl sm:text-3xl text-white leading-[0.92]">
                      {activeEvent.name}
                    </h2>
                  </div>
                </div>

                <div className="p-4 sm:p-5 flex flex-col gap-3.5">
                  {/* Division Pills */}
                  <div>
                    <span className="font-gp-mono text-[10px] text-white/45 block mb-1.5">
                      AVAILABLE DIVISIONS
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {rnrData.divisions.map((divLabel, dIdx) => (
                        <button
                          key={divLabel}
                          type="button"
                          onClick={() => setActiveDivision(dIdx)}
                          className={cn(
                            'rounded-[4px] px-2.5 py-1 text-[11px] font-medium border transition',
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

                  {/* Specs */}
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="rounded-[4px] border border-white/10 bg-white/[0.02] p-2.5">
                      <span className="font-gp-mono text-[9px] text-white/45 block">DATES</span>
                      <span className="text-white font-medium mt-0.5 block">{activeEvent.datesText}</span>
                    </div>
                    <div className="rounded-[4px] border border-white/10 bg-white/[0.02] p-2.5">
                      <span className="font-gp-mono text-[9px] text-white/45 block">VENUE</span>
                      <span className="text-white font-medium mt-0.5 block truncate">{activeEvent.venue}</span>
                    </div>
                  </div>

                  {/* Download RNR PDF + Direct Register CTAs */}
                  <div className="flex flex-col gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => downloadEventRnrPdf(activeEvent, rnrData)}
                      className="gp-btn gp-btn-outline w-full justify-center py-3 text-xs sm:text-sm"
                    >
                      <Download className="w-4 h-4 text-[var(--color-primary-flame)] shrink-0" />
                      <span>Download RNR PDF</span>
                    </button>

                    <Link
                      to={`/register?event=${activeEvent.id}`}
                      className="gp-btn gp-btn-flame w-full justify-center py-3 text-xs sm:text-sm"
                    >
                      <UserPlus className="w-4 h-4 shrink-0" />
                      <span>Register Now</span>
                      <ArrowUpRight className="w-4 h-4 shrink-0" />
                    </Link>
                  </div>
                </div>
              </div>

              {/* RIGHT COLUMN: ALL RNRs VISIBLE AT ONCE (2x2 Scannable Grid) */}
              <div className="lg:col-span-8 p-4 sm:p-7 overflow-y-auto flex-1">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-5 border-b border-white/10 pr-8">
                  <div>
                    <span className="font-gp-mono text-[10px] text-[var(--color-primary-flame)] block">
                      COMPLETE RULES &amp; REGULATIONS • {rnrData.divisions[activeDivision]}
                    </span>
                    <p className="text-xs sm:text-sm text-white/75 font-light mt-1">
                      {activeEvent.desc}
                    </p>
                  </div>
                </div>

                {/* All 4 RNR Sections Rendered Simultaneously in a Compact 2-Column Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {rnrData.sections.map((sec) => (
                    <div
                      key={sec.num}
                      className="rounded-[6px] border border-white/10 bg-[#121216] p-4 flex flex-col gap-2.5"
                    >
                      <div className="flex items-center gap-2 pb-2 border-b border-white/10">
                        <span className="font-gp-mono text-[10px] text-[var(--color-primary-flame)]">
                          {sec.num}
                        </span>
                        <h3 className="font-gp-display text-lg text-white leading-none">
                          {sec.title}
                        </h3>
                      </div>

                      <ul className="space-y-2">
                        {sec.points.map((pt) => (
                          <li key={pt} className="flex items-start gap-2 text-xs text-white/80 leading-relaxed">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[var(--color-primary-flame)] shrink-0 mt-0.5" />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
