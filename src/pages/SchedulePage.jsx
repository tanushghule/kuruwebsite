import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  Clock,
  MapPin,
  Award,
  ArrowUpRight,
  Calendar,
  X,
} from 'lucide-react';
import { MASTER_SCHEDULE_DAYS } from '../data/masterScheduleData';
import { ArchitecturalBackdrop } from '../components/GalleryPlayMotion';
import { cn } from '../utils/cn';

const TYPE_FILTERS = ['ALL', 'Sports', 'Cultural', 'Management', 'OC / CC'];

export default function SchedulePage() {
  const [selectedDayId, setSelectedDayId] = useState('day-1');
  const [selectedType, setSelectedType] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  const displayedDays = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const daysToCheck =
      selectedDayId === 'ALL'
        ? MASTER_SCHEDULE_DAYS
        : MASTER_SCHEDULE_DAYS.filter((d) => d.id === selectedDayId);

    return daysToCheck
      .map((day) => {
        const filteredEvents = day.events.filter((ev) => {
          const matchesType = selectedType === 'ALL' || ev.type === selectedType;
          const matchesSearch =
            !q ||
            ev.event.toLowerCase().includes(q) ||
            ev.venue.toLowerCase().includes(q) ||
            ev.type.toLowerCase().includes(q) ||
            (ev.date && ev.date.toLowerCase().includes(q));
          return matchesType && matchesSearch;
        });
        return { ...day, events: filteredEvents };
      })
      .filter((d) => d.events.length > 0);
  }, [selectedDayId, selectedType, searchQuery]);

  const totalVisible = displayedDays.reduce((sum, d) => sum + d.events.length, 0);

  return (
    <div className="min-h-screen w-full bg-[#09090B] text-white pt-24 sm:pt-28 pb-24 relative overflow-x-clip">
      <ArchitecturalBackdrop glowPosition="top" />

      {/* 1. HEADER + SEARCH + CATEGORY FILTERS */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-[5%] pb-8 sm:pb-10 border-b border-white/10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <span className="font-gp-mono text-[10px] sm:text-xs text-[var(--color-primary-flame)] block mb-2.5">
              OFFICIAL MASTER SCHEDULE • KURUKSHETRA &apos;27 (SUBJECT TO CHANGE)
            </span>
            <h1 className="font-gp-display text-4xl sm:text-6xl lg:text-7xl text-white leading-[0.88]">
              MASTER <span className="text-[var(--color-primary-flame)]">SCHEDULE</span>
            </h1>
            <p className="mt-3 text-xs sm:text-base text-white/70 font-light max-w-2xl">
              Complete Pre-Kuru (4–21 Jan) and Big 5 (22–26 Jan) timetable with official start times, venues, and medal ceremony indicators.
            </p>
          </div>

          {/* Search Input */}
          <div className="w-full lg:w-96 relative">
            <Search className="w-4 h-4 text-[var(--color-primary-flame)] absolute left-0 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search sport, venue, concert..."
              style={{ paddingLeft: '1.85rem' }}
              className="gp-input-underline pr-8"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-0 top-1/2 -translate-y-1/2 p-1 text-white/50 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Day Selector Tabs (Clean horizontal scroll on mobile, full row on desktop) */}
        <div className="mt-7 flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
          <button
            type="button"
            onClick={() => setSelectedDayId('ALL')}
            className={cn(
              'shrink-0 rounded-[4px] border px-3.5 py-2.5 text-left transition',
              selectedDayId === 'ALL'
                ? 'bg-[var(--color-primary-flame)] border-[var(--color-primary-flame)] text-white'
                : 'bg-[#121216] border-white/15 text-white/75 hover:border-white/40 hover:text-white'
            )}
          >
            <div className="font-gp-mono text-[9px] opacity-80">FULL FEST</div>
            <div className="text-xs sm:text-sm font-bold">ALL DAYS</div>
          </button>

          {MASTER_SCHEDULE_DAYS.map((day) => {
            const active = selectedDayId === day.id;
            return (
              <button
                key={day.id}
                type="button"
                onClick={() => setSelectedDayId(day.id)}
                className={cn(
                  'shrink-0 rounded-[4px] border px-3.5 py-2.5 text-left transition',
                  active
                    ? 'bg-[var(--color-primary-flame)] border-[var(--color-primary-flame)] text-white'
                    : 'bg-[#121216] border-white/15 text-white/75 hover:border-white/40 hover:text-white'
                )}
              >
                <div className="font-gp-mono text-[9px] opacity-80">{day.dateLabel}</div>
                <div className="text-xs sm:text-sm font-bold">{day.shortLabel}</div>
              </button>
            );
          })}
        </div>

        {/* Category Filter Strip */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5">
            {TYPE_FILTERS.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setSelectedType(t)}
                className={cn(
                  'rounded-[4px] px-3 py-1.5 text-[11px] font-gp-mono border transition',
                  selectedType === t
                    ? 'bg-white text-[#09090B] border-white font-semibold'
                    : 'bg-transparent border-white/15 text-white/65 hover:text-white'
                )}
              >
                {t}
              </button>
            ))}
          </div>
          <span className="font-gp-mono text-[10px] text-white/45">
            SHOWING {totalVisible} SCHEDULED SLOTS
          </span>
        </div>
      </section>

      {/* 2. SCHEDULE TIMELINE (Desktop 1px-Ruled Table + Mobile Compact Cards) */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-[5%] pt-8 sm:pt-12">
        <AnimatePresence mode="wait">
          <motion.div
            key={`${selectedDayId}-${selectedType}-${searchQuery}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.24 }}
            className="space-y-12"
          >
            {displayedDays.length === 0 ? (
              <div className="rounded-[8px] border border-white/15 bg-[#121216] p-12 text-center">
                <p className="text-base text-white/80">
                  No schedule items matched your filter.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedDayId('ALL');
                    setSelectedType('ALL');
                    setSearchQuery('');
                  }}
                  className="gp-btn gp-btn-flame mt-4 text-xs"
                >
                  Show Full Schedule
                </button>
              </div>
            ) : (
              displayedDays.map((day) => (
                <div key={day.id}>
                  {/* Day Header */}
                  <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-4 border-b border-white/15">
                    <div>
                      <span className="font-gp-mono text-[10px] text-[var(--color-primary-flame)] block">
                        {day.subtitle}
                      </span>
                      <h2 className="font-gp-display text-2xl sm:text-4xl text-white mt-0.5">
                        {day.fullTitle}
                      </h2>
                    </div>
                    <span className="font-gp-mono text-[10px] text-white/45">
                      {day.events.length} EVENTS
                    </span>
                  </div>

                  {/* DESKTOP: Crisp 1px-Ruled Editorial Schedule Rows */}
                  <div className="hidden md:block divide-y divide-white/10 border-b border-white/10">
                    {day.events.map((item) => (
                      <div
                        key={item.id}
                        className="py-4 grid grid-cols-12 gap-4 items-center hover:bg-white/[0.03] px-3 -mx-3 rounded-[4px] transition-colors"
                      >
                        <div className="col-span-3 flex items-center gap-2 font-gp-mono text-xs text-[var(--color-accent-yellow)]">
                          <Clock className="w-3.5 h-3.5 text-[var(--color-primary-flame)] shrink-0" />
                          <span>
                            {item.date ? `${item.date} • ` : ''}
                            {item.start} – {item.end}
                          </span>
                        </div>

                        <div className="col-span-4">
                          <div className="text-base font-bold text-white leading-snug">
                            {item.event}
                          </div>
                        </div>

                        <div className="col-span-2">
                          <span
                            className={cn(
                              'inline-block rounded-[3px] px-2.5 py-1 font-gp-mono text-[10px] border',
                              item.type === 'Sports'
                                ? 'border-[var(--color-primary-flame)]/50 bg-[var(--color-primary-flame)]/12 text-[var(--color-primary-flame)]'
                                : item.type === 'Cultural'
                                  ? 'border-[var(--color-accent-yellow)]/50 bg-[var(--color-accent-yellow)]/12 text-[var(--color-accent-yellow)]'
                                  : 'border-white/25 bg-white/5 text-white/85'
                            )}
                          >
                            {item.type}
                          </span>
                        </div>

                        <div className="col-span-2 flex items-center gap-1.5 text-xs text-white/75">
                          <MapPin className="w-3.5 h-3.5 text-[var(--color-primary-flame)] shrink-0" />
                          <span className="truncate">{item.venue}</span>
                        </div>

                        <div className="col-span-1 text-right">
                          {item.medal ? (
                            <span
                              title="Medal Ceremony Scheduled"
                              className="inline-flex items-center gap-1 rounded-[3px] bg-[var(--color-primary-flame)]/20 border border-[var(--color-primary-flame)]/50 px-2 py-0.5 font-gp-mono text-[9px] text-[var(--color-primary-flame)]"
                            >
                              <Award className="w-3 h-3" />
                              <span>MEDAL</span>
                            </span>
                          ) : (
                            <span className="font-gp-mono text-[10px] text-white/30">—</span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* MOBILE: Clean Compact Time-Cards (Zero Horizontal Squishing) */}
                  <div className="md:hidden mt-4 space-y-2.5">
                    {day.events.map((item) => (
                      <div
                        key={item.id}
                        className="rounded-[6px] border border-white/12 bg-[#121216] p-3.5 flex flex-col gap-2"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1.5 font-gp-mono text-[10px] text-[var(--color-accent-yellow)]">
                            <Clock className="w-3 h-3 text-[var(--color-primary-flame)] shrink-0" />
                            <span>
                              {item.date ? `${item.date} • ` : ''}
                              {item.start} – {item.end}
                            </span>
                          </span>
                          <span className="rounded-[3px] bg-white/[0.06] border border-white/15 px-2 py-0.5 font-gp-mono text-[9px] text-[var(--color-primary-flame)]">
                            {item.type}
                          </span>
                        </div>

                        <div className="text-base font-bold text-white leading-snug">
                          {item.event}
                        </div>

                        <div className="flex items-center justify-between gap-2 text-xs text-white/65 pt-1 border-t border-white/8">
                          <span className="inline-flex items-center gap-1.5 truncate">
                            <MapPin className="w-3.5 h-3.5 text-[var(--color-primary-flame)] shrink-0" />
                            <span className="truncate">{item.venue}</span>
                          </span>
                          {item.medal && (
                            <span className="inline-flex items-center gap-1 rounded-[3px] bg-[var(--color-primary-flame)]/20 px-2 py-0.5 font-gp-mono text-[9px] text-[var(--color-primary-flame)] shrink-0">
                              <Award className="w-3 h-3" />
                              <span>MEDAL</span>
                            </span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))
            )}
          </motion.div>
        </AnimatePresence>

        {/* Bottom CTA Strip */}
        <div className="mt-14 rounded-[8px] border border-white/15 bg-[#121216] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div>
            <span className="font-gp-mono text-[10px] text-[var(--color-primary-flame)] block mb-1">
              READY TO COMPETE?
            </span>
            <h3 className="font-gp-display text-2xl sm:text-3xl text-white">
              LOCK YOUR CONTINGENT SLOT FOR 2027
            </h3>
          </div>
          <div className="flex flex-col sm:flex-row gap-3">
            <Link to="/register" className="gp-btn gp-btn-flame text-xs sm:text-sm">
              <span>Register Contingent</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <Link to="/events" className="gp-btn gp-btn-outline text-xs sm:text-sm">
              <Calendar className="w-4 h-4 text-[var(--color-primary-flame)]" />
              <span>View Events &amp; RNRs</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
