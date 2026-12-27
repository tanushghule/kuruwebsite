import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Radio,
  Trophy,
  Clock,
  MapPin,
  Shield,
  Lock,
  Unlock,
  X,
  Users,
  AlertTriangle,
  Calendar,
  ArrowUpRight,
} from 'lucide-react';
import LeaderboardTally from '../components/LeaderboardTally';
import LiveAdminPanel from '../components/LiveAdminPanel';
import { ArchitecturalBackdrop } from '../components/GalleryPlayMotion';
import { cn } from '../utils/cn';

const ADMIN_PASSCODE = 'KURU2027';

export default function LiveEventsPage({
  events = [],
  universities = [],
  isAdmin = false,
  onToggleAdmin,
  onUpdateEvent,
  onPublishMatches,
}) {
  const [hubTab, setHubTab] = useState('LIVE'); // 'LIVE' | 'UPCOMING' | 'TALLY'
  const [categoryFilter, setCategoryFilter] = useState('ALL');
  const [selectedMatch, setSelectedMatch] = useState(null);

  // Admin Login Modal & Studio Toggle
  const [showAdminModal, setShowAdminModal] = useState(false);
  const [adminViewOpen, setAdminViewOpen] = useState(false);
  const [passInput, setPassInput] = useState('');
  const [passError, setPassError] = useState('');

  const liveMatches = useMemo(
    () =>
      events.filter(
        (e) =>
          e.status === 'LIVE' &&
          (categoryFilter === 'ALL' || e.category === categoryFilter)
      ),
    [events, categoryFilter]
  );

  const upcomingMatches = useMemo(
    () =>
      events.filter(
        (e) =>
          e.status !== 'LIVE' &&
          (categoryFilter === 'ALL' || e.category === categoryFilter)
      ),
    [events, categoryFilter]
  );

  const handleAdminButtonClick = () => {
    if (isAdmin) {
      setAdminViewOpen((prev) => !prev);
    } else {
      setPassError('');
      setShowAdminModal(true);
    }
  };

  const handleAdminLogin = (e) => {
    e.preventDefault();
    if (passInput.trim().toUpperCase() === ADMIN_PASSCODE) {
      onToggleAdmin?.();
      setShowAdminModal(false);
      setAdminViewOpen(true);
      setPassInput('');
      setPassError('');
    } else {
      setPassError('Invalid passcode. Use KURU2027 for admin access.');
    }
  };

  // Keep modal match synced with live admin edits
  const activeDetailMatch = selectedMatch
    ? events.find((e) => e.id === selectedMatch.id) || selectedMatch
    : null;

  return (
    <div className="min-h-screen w-full bg-[#09090B] text-white pb-24 pt-24 sm:pt-28 relative overflow-x-clip">
      <ArchitecturalBackdrop glowPosition="top" />

      {/* =====================================================================
          1. HEADER + TOP-RIGHT ADMIN TOGGLE (Gallery Play Editorial Style)
      ===================================================================== */}
      <section className="relative z-10 max-w-7xl mx-auto px-[5%] pb-8 border-b border-white/10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 font-gp-mono text-[11px] text-[var(--color-primary-flame)] mb-3">
              <span className="h-2 w-2 rounded-full bg-[var(--color-primary-flame)] animate-ping" />
              <span>
                {events.filter((e) => e.status === 'LIVE').length} LIVE ARENAS • CAMPUS KIOSK HUB
              </span>
            </div>
            <h1 className="font-gp-display text-4xl sm:text-6xl lg:text-7xl text-white leading-[0.88]">
              LIVE <span className="text-[var(--color-primary-flame)]">SCORES</span> &amp; HUB
            </h1>
            <p className="mt-3 text-sm sm:text-base text-white/70 font-light max-w-2xl">
              Real-time inter-university scores, match clocks, fouls, rosters, and upcoming fixtures across every FLAME Kurukshetra arena.
            </p>
          </div>

          {/* Top-Right Admin Toggle / Login Button */}
          <div className="flex flex-wrap items-center gap-2.5 self-start lg:self-end">
            <button
              type="button"
              onClick={handleAdminButtonClick}
              className={cn(
                'inline-flex items-center gap-2 rounded-[4px] border px-4 py-2.5 text-xs font-gp-mono transition',
                isAdmin && adminViewOpen
                  ? 'bg-[var(--color-primary-flame)] border-[var(--color-primary-flame)] text-white'
                  : 'bg-[#121216] border-white/20 text-white hover:border-[var(--color-primary-flame)]'
              )}
            >
              {isAdmin ? <Unlock className="w-3.5 h-3.5" /> : <Lock className="w-3.5 h-3.5 text-[var(--color-primary-flame)]" />}
              <span>
                {!isAdmin
                  ? 'Admin Login'
                  : adminViewOpen
                    ? 'Switch to Public Hub'
                    : 'Open Admin Studio'}
              </span>
            </button>
          </div>
        </div>

        {/* Public Hub Sub-Tabs + Category Filter (hidden while Admin Studio is open) */}
        {!adminViewOpen && (
          <div className="mt-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
              {[
                { id: 'LIVE', label: `Live Matches (${liveMatches.length})`, icon: Radio },
                { id: 'UPCOMING', label: `Upcoming Today (${upcomingMatches.length})`, icon: Calendar },
                { id: 'TALLY', label: 'Medal Tally', icon: Trophy },
              ].map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setHubTab(tab.id)}
                    className={cn(
                      'shrink-0 inline-flex items-center gap-2 rounded-[4px] px-4 py-2.5 text-xs font-gp-mono border transition',
                      hubTab === tab.id
                        ? 'bg-[var(--color-primary-flame)] border-[var(--color-primary-flame)] text-white'
                        : 'bg-white/[0.03] border-white/15 text-white/70 hover:text-white'
                    )}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {hubTab !== 'TALLY' && (
              <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
                {['ALL', 'SPORTS', 'CULTURALS', 'MANAGEMENT'].map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategoryFilter(cat)}
                    className={cn(
                      'shrink-0 rounded-[4px] px-3 py-1.5 text-[11px] font-gp-mono border transition',
                      categoryFilter === cat
                        ? 'bg-white text-[#09090B] border-white font-semibold'
                        : 'bg-transparent border-white/15 text-white/65 hover:text-white'
                    )}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </section>

      {/* =====================================================================
          2. MAIN CONTENT: ADMIN STUDIO OR PUBLIC KIOSK HUB
      ===================================================================== */}
      <section className="relative z-10 max-w-7xl mx-auto px-[5%] pt-8">
        {isAdmin && adminViewOpen ? (
          <LiveAdminPanel
            events={events}
            onUpdateEvent={onUpdateEvent}
            onPublishMatches={onPublishMatches}
          />
        ) : hubTab === 'TALLY' ? (
          <div className="rounded-[8px] border border-white/12 bg-[#111115] p-4 sm:p-6">
            <LeaderboardTally universities={universities} />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {(hubTab === 'LIVE' ? liveMatches : upcomingMatches).map((match) => (
              <button
                key={match.id}
                type="button"
                onClick={() => setSelectedMatch(match)}
                className="group text-left rounded-[8px] border border-white/12 bg-[#121216] hover:border-[var(--color-primary-flame)] p-5 flex flex-col justify-between gap-4 transition-all duration-300 shadow-xl"
              >
                {/* Top Status & Stage */}
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={cn(
                      'inline-flex items-center gap-1.5 rounded-[3px] px-2.5 py-1 font-gp-mono text-[10px]',
                      match.status === 'LIVE'
                        ? 'bg-[var(--color-primary-flame)] text-white'
                        : 'bg-white/10 text-white/80'
                    )}
                  >
                    {match.status === 'LIVE' && (
                      <span className="h-1.5 w-1.5 rounded-full bg-white animate-ping" />
                    )}
                    <span>{match.status}</span>
                  </span>
                  <span className="font-gp-mono text-[10px] text-[var(--color-accent-yellow)] truncate">
                    {match.stageTag || match.day}
                  </span>
                </div>

                {/* Match Title */}
                <div>
                  <h3 className="font-gp-display text-xl sm:text-2xl text-white group-hover:text-[var(--color-primary-flame)] transition-colors leading-tight">
                    {match.title}
                  </h3>
                </div>

                {/* Scoreboard Strip */}
                <div className="rounded-[6px] border border-white/10 bg-[#09090B] p-4 space-y-3">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-sm sm:text-base font-medium text-white truncate">
                      {match.teamA?.name || 'Team 1'}
                    </span>
                    <span className="font-gp-display text-3xl text-white tabular-nums">
                      {match.teamA?.score ?? 0}
                    </span>
                  </div>
                  <div className="h-px bg-white/10" />
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-sm sm:text-base font-medium text-white truncate">
                      {match.teamB?.name || 'Team 2'}
                    </span>
                    <span className="font-gp-display text-3xl text-[var(--color-primary-flame)] tabular-nums">
                      {match.teamB?.score ?? 0}
                    </span>
                  </div>
                </div>

                {/* Kiosk Metadata: Clock / Start Time / Venue / Fouls */}
                <div className="space-y-1.5 text-xs text-white/65">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-[var(--color-primary-flame)]" />
                      <span>{match.clock || match.startTime || 'Scheduled'}</span>
                    </span>
                    {match.status === 'LIVE' && match.category === 'SPORTS' && (
                      <span className="font-gp-mono text-[10px] text-white/55">
                        FOULS {match.fouls?.A ?? 2}–{match.fouls?.B ?? 1}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 truncate">
                      <MapPin className="w-3.5 h-3.5 text-[var(--color-accent-yellow)] shrink-0" />
                      <span className="truncate">{match.venue || 'Arjuna Sports Complex'}</span>
                    </span>
                    <span className="inline-flex items-center gap-1 font-gp-mono text-[10px] text-[var(--color-primary-flame)] shrink-0">
                      <span>Details</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </span>
                  </div>
                </div>
              </button>
            ))}

            {(hubTab === 'LIVE' ? liveMatches : upcomingMatches).length === 0 && (
              <div className="col-span-full rounded-[8px] border border-white/12 bg-[#121216] p-12 text-center text-sm text-white/60">
                No matches found in this filter. Switch tabs or use Admin Studio to publish new matchups.
              </div>
            )}
          </div>
        )}
      </section>

      {/* =====================================================================
          3. DETAILED LIVE SCORE SHEET MODAL (Teams, Players, Fouls, Dynamic Stats)
      ===================================================================== */}
      <AnimatePresence>
        {activeDetailMatch && (
          <motion.div
            key="match-detail-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedMatch(null)}
            className="fixed inset-0 z-[180] bg-[#09090B]/88 backdrop-blur-xl flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl rounded-[10px] border border-white/15 bg-[#0E0E12] p-5 sm:p-8 shadow-2xl max-h-[90vh] overflow-y-auto"
            >
              <button
                type="button"
                onClick={() => setSelectedMatch(null)}
                className="absolute top-4 right-4 h-9 w-9 rounded-[4px] border border-white/20 flex items-center justify-center text-white hover:border-[var(--color-primary-flame)]"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="font-gp-mono text-[11px] text-[var(--color-primary-flame)] mb-1">
                {activeDetailMatch.status} • {activeDetailMatch.stageTag || activeDetailMatch.day}
              </div>
              <h2 className="font-gp-display text-2xl sm:text-4xl text-white pr-10">
                {activeDetailMatch.title}
              </h2>
              <div className="mt-2 flex flex-wrap items-center gap-4 text-xs text-white/65">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[var(--color-primary-flame)]" />
                  {activeDetailMatch.venue || 'Arjuna Sports Complex'}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-[var(--color-accent-yellow)]" />
                  {activeDetailMatch.clock || activeDetailMatch.startTime || 'Live Clock Active'}
                </span>
              </div>

              {/* Big Scoreboard */}
              <div className="mt-6 grid grid-cols-3 items-center rounded-[8px] border border-white/12 bg-[#09090B] p-5 text-center">
                <div>
                  <div className="text-xs sm:text-sm font-semibold text-white">
                    {activeDetailMatch.teamA?.name || 'Team 1'}
                  </div>
                  <div className="font-gp-display text-5xl sm:text-6xl text-white mt-2 tabular-nums">
                    {activeDetailMatch.teamA?.score ?? 0}
                  </div>
                  <div className="font-gp-mono text-[10px] text-white/50 mt-2">
                    FOULS: {activeDetailMatch.fouls?.A ?? 2}
                  </div>
                </div>
                <div className="font-gp-display text-2xl text-[var(--color-primary-flame)]">VS</div>
                <div>
                  <div className="text-xs sm:text-sm font-semibold text-white">
                    {activeDetailMatch.teamB?.name || 'Team 2'}
                  </div>
                  <div className="font-gp-display text-5xl sm:text-6xl text-[var(--color-primary-flame)] mt-2 tabular-nums">
                    {activeDetailMatch.teamB?.score ?? 0}
                  </div>
                  <div className="font-gp-mono text-[10px] text-white/50 mt-2">
                    FOULS: {activeDetailMatch.fouls?.B ?? 1}
                  </div>
                </div>
              </div>

              {/* Dynamic Extra Data Grid */}
              <div className="mt-6">
                <span className="font-gp-mono text-[10px] text-[var(--color-primary-flame)] block mb-2.5">
                  LIVE MATCH TELEMETRY &amp; SPORT STATS
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {(activeDetailMatch.dynamicStats || [
                    { id: 's1', label: 'Period / Stage', value: activeDetailMatch.stageTag || '2nd Half' },
                    { id: 's2', label: 'Clock / Time', value: activeDetailMatch.clock || '14:25' },
                    { id: 's3', label: 'Fouls (T1 / T2)', value: `${activeDetailMatch.fouls?.A ?? 2} / ${activeDetailMatch.fouls?.B ?? 1}` },
                  ]).map((st) => (
                    <div
                      key={st.id}
                      className="rounded-[6px] border border-white/10 bg-white/[0.03] p-3"
                    >
                      <span className="font-gp-mono text-[9px] text-white/45 block">{st.label}</span>
                      <span className="text-sm font-semibold text-white mt-0.5 block">{st.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Player Rosters */}
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  {
                    label: activeDetailMatch.teamA?.name || 'Team 1 Roster',
                    players: activeDetailMatch.rosters?.A || ['Rohan D. (#7)', 'Kabir M. (#11)', 'Vikram P. (#3)', 'Arjun S. (#24)'],
                  },
                  {
                    label: activeDetailMatch.teamB?.name || 'Team 2 Roster',
                    players: activeDetailMatch.rosters?.B || ['Aarav K. (#4)', 'Dev S. (#9)', 'Nikhil R. (#15)', 'Siddharth V. (#21)'],
                  },
                ].map((roster) => (
                  <div key={roster.label} className="rounded-[6px] border border-white/10 bg-[#121216] p-4">
                    <div className="flex items-center gap-2 font-gp-mono text-[10px] text-[var(--color-accent-yellow)] mb-2">
                      <Users className="w-3.5 h-3.5" />
                      <span className="truncate">{roster.label}</span>
                    </div>
                    <ul className="space-y-1 text-xs text-white/80">
                      {roster.players.map((p) => (
                        <li key={p}>{p}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              {/* Match Event / Penalty Log */}
              {(activeDetailMatch.eventLog || []).length > 0 && (
                <div className="mt-6 rounded-[6px] border border-white/10 bg-[#121216] p-4">
                  <div className="flex items-center gap-2 font-gp-mono text-[10px] text-[var(--color-primary-flame)] mb-2">
                    <AlertTriangle className="w-3.5 h-3.5" />
                    <span>MATCH &amp; PENALTY LOG</span>
                  </div>
                  <div className="space-y-1.5 text-xs text-white/80">
                    {activeDetailMatch.eventLog.map((entry) => (
                      <div key={entry.id} className="flex items-center gap-2">
                        <span className="font-gp-mono text-[10px] text-[var(--color-accent-yellow)]">
                          {entry.time}
                        </span>
                        <span>{entry.text}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* =====================================================================
          4. ADMIN LOGIN MODAL (Passcode: KURU2027)
      ===================================================================== */}
      <AnimatePresence>
        {showAdminModal && (
          <motion.div
            key="admin-login-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowAdminModal(false)}
            className="fixed inset-0 z-[200] bg-[#09090B]/88 backdrop-blur-xl flex items-center justify-center p-4"
          >
            <motion.form
              onSubmit={handleAdminLogin}
              onClick={(e) => e.stopPropagation()}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              className="w-full max-w-md rounded-[8px] border border-white/15 bg-[#111115] p-6 sm:p-8 shadow-2xl space-y-5"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 font-gp-mono text-[10px] text-[var(--color-primary-flame)]">
                  <Shield className="w-4 h-4" />
                  <span>OFFICIAL SCORER ACCESS</span>
                </span>
                <button
                  type="button"
                  onClick={() => setShowAdminModal(false)}
                  className="text-white/50 hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div>
                <h2 className="font-gp-display text-3xl text-white">ADMIN LOGIN</h2>
                <p className="text-xs text-white/60 mt-1">
                  Sign in to update live scores, manage dynamic sport telemetry, create sport sub-events, and build drag-and-drop tournament brackets.
                </p>
              </div>

              <div>
                <label className="font-gp-mono text-[10px] text-white/50 block mb-1">
                  ADMIN PASSCODE
                </label>
                <input
                  type="password"
                  value={passInput}
                  onChange={(e) => setPassInput(e.target.value)}
                  placeholder="Enter passcode (KURU2027)"
                  className="gp-input-underline"
                  autoFocus
                />
                {passError && (
                  <p className="mt-2 text-xs text-[var(--color-primary-flame)]">{passError}</p>
                )}
              </div>

              <div className="flex items-center justify-between gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setPassInput(ADMIN_PASSCODE)}
                  className="text-[11px] font-gp-mono text-white/55 hover:text-[var(--color-accent-yellow)] underline"
                >
                  Demo Fill (KURU2027)
                </button>
                <button type="submit" className="gp-btn gp-btn-flame text-xs py-3 px-6">
                  Unlock Admin Studio
                </button>
              </div>
            </motion.form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
