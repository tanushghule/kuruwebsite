import React, { useState, useEffect } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  Plus,
  Minus,
  Trash2,
  GripVertical,
  Shuffle,
  Trophy,
  Sliders,
  Layers,
  CheckCircle2,
  ArrowUp,
  ArrowDown,
  AlertTriangle,
  Calendar,
  Clock,
  MapPin,
  Users,
} from 'lucide-react';
import { cn } from '../utils/cn';

const TOURNAMENT_STYLES = [
  { id: 'LEAGUE_PLAYOFFS', label: 'League + Playoffs' },
  { id: 'ROUND_ROBIN', label: 'Round Robin' },
  { id: 'SWISS_STAGE', label: 'Swiss Stage' },
  { id: 'SINGLE_ELIM', label: 'Single Elimination' },
  { id: 'DOUBLE_ELIM', label: 'Double Elimination' },
];

const SPORT_OPTIONS = [
  'Basketball',
  'Football',
  'Badminton',
  'Volleyball',
  'Cricket',
  'Table Tennis',
  'Ultimate Frisbee',
  'Squash',
  'Tennis',
  'Throwball',
];

const SUB_EVENT_PRESETS = ["Men's", "Women's", '3v3', 'Mixed', 'Singles', 'Doubles'];

const DEFAULT_SEEDS = [
  { id: 's1', name: 'FLAME Stormchasers', uni: 'FLAME University' },
  { id: 's2', name: 'SIU Panthers', uni: 'Symbiosis International' },
  { id: 's3', name: 'IITB Titans', uni: 'IIT Bombay' },
  { id: 's4', name: 'NMIMS Mavericks', uni: 'NMIMS Mumbai' },
  { id: 's5', name: 'COEP Chargers', uni: 'COEP Pune' },
  { id: 's6', name: 'Ashoka Hawks', uni: 'Ashoka University' },
];

export default function LiveAdminPanel({
  events = [],
  onUpdateEvent,
  onPublishMatches,
}) {
  const [adminTab, setAdminTab] = useState('SCORER'); // 'SCORER' | 'EVENTS' | 'TOURNAMENT'

  // =========================================================================
  // 1. LIVE SCORER STATE
  // =========================================================================
  const [selectedMatchId, setSelectedMatchId] = useState(events[0]?.id || '');
  const activeMatch = events.find((e) => e.id === selectedMatchId) || events[0];

  const [clockRunning, setClockRunning] = useState(false);
  const [clockSeconds, setClockSeconds] = useState(14 * 60 + 25);
  const [newStatKey, setNewStatKey] = useState('');
  const [newStatVal, setNewStatVal] = useState('');
  const [newPlayerTeam, setNewPlayerTeam] = useState('A');
  const [newPlayerName, setNewPlayerName] = useState('');
  const [penaltyNote, setPenaltyNote] = useState('');

  useEffect(() => {
    if (!clockRunning) return;
    const t = setInterval(() => {
      setClockSeconds((s) => Math.max(0, s - 1));
    }, 1000);
    return () => clearInterval(t);
  }, [clockRunning]);

  const formatClock = (sec) => {
    const m = String(Math.floor(sec / 60)).padStart(2, '0');
    const s = String(sec % 60).padStart(2, '0');
    return `${m}:${s}`;
  };

  const patchMatch = (patch) => {
    if (!activeMatch || !onUpdateEvent) return;
    onUpdateEvent({ ...activeMatch, ...patch });
  };

  const updateScore = (side, delta) => {
    if (!activeMatch) return;
    if (side === 'A') {
      const next = Math.max(0, (Number(activeMatch.teamA?.score) || 0) + delta);
      patchMatch({ teamA: { ...activeMatch.teamA, score: next } });
    } else {
      const next = Math.max(0, (Number(activeMatch.teamB?.score) || 0) + delta);
      patchMatch({ teamB: { ...activeMatch.teamB, score: next } });
    }
  };

  const updateFoul = (side, delta) => {
    if (!activeMatch) return;
    const currentFouls = activeMatch.fouls || { A: 2, B: 1 };
    patchMatch({
      fouls: {
        ...currentFouls,
        [side]: Math.max(0, (currentFouls[side] || 0) + delta),
      },
    });
  };

  const addDynamicField = () => {
    if (!newStatKey.trim() || !newStatVal.trim() || !activeMatch) return;
    const existing = activeMatch.dynamicStats || [];
    patchMatch({
      dynamicStats: [
        ...existing,
        { id: `ds-${Date.now()}`, label: newStatKey.trim(), value: newStatVal.trim() },
      ],
    });
    setNewStatKey('');
    setNewStatVal('');
  };

  const removeDynamicField = (id) => {
    if (!activeMatch) return;
    patchMatch({
      dynamicStats: (activeMatch.dynamicStats || []).filter((d) => d.id !== id),
    });
  };

  const addPlayer = () => {
    if (!newPlayerName.trim() || !activeMatch) return;
    const rosters = activeMatch.rosters || { A: ['Rohan D. (#7)', 'Kabir M. (#11)'], B: ['Aarav K. (#4)', 'Dev S. (#9)'] };
    patchMatch({
      rosters: {
        ...rosters,
        [newPlayerTeam]: [...(rosters[newPlayerTeam] || []), newPlayerName.trim()],
      },
    });
    setNewPlayerName('');
  };

  const logPenaltyEvent = () => {
    if (!penaltyNote.trim() || !activeMatch) return;
    const logs = activeMatch.eventLog || [];
    patchMatch({
      eventLog: [
        { id: `log-${Date.now()}`, time: formatClock(clockSeconds), text: penaltyNote.trim() },
        ...logs,
      ],
    });
    setPenaltyNote('');
  };

  // =========================================================================
  // 2. SPORT-WISE MULTI-EVENT CREATOR STATE
  // =========================================================================
  const [sportEvents, setSportEvents] = useState([
    { id: 'se-1', sport: 'Basketball', subEvent: "Men's 5v5", format: 'LEAGUE_PLAYOFFS', venue: 'Arjuna Main Court' },
    { id: 'se-2', sport: 'Basketball', subEvent: "Women's 3v3", format: 'ROUND_ROBIN', venue: 'Arjuna Court 2' },
    { id: 'se-3', sport: 'Badminton', subEvent: "Men's Singles", format: 'SINGLE_ELIM', venue: 'Indoor Arena B' },
  ]);
  const [newSport, setNewSport] = useState('Basketball');
  const [newSubEvent, setNewSubEvent] = useState("Men's");
  const [customSubEvent, setCustomSubEvent] = useState('');
  const [newEventVenue, setNewEventVenue] = useState('Arjuna Sports Complex');

  const handleCreateSportEvent = (e) => {
    e.preventDefault();
    const label = customSubEvent.trim() || newSubEvent;
    if (!label) return;
    setSportEvents((prev) => [
      {
        id: `se-${Date.now()}`,
        sport: newSport,
        subEvent: label,
        format: 'SINGLE_ELIM',
        venue: newEventVenue.trim() || 'Arjuna Sports Complex',
      },
      ...prev,
    ]);
    setCustomSubEvent('');
  };

  // =========================================================================
  // 3. TOURNAMENT & DRAG-AND-DROP MATCHUP BUILDER STATE
  // =========================================================================
  const [selectedSportEventId, setSelectedSportEventId] = useState('se-1');
  const [tournamentStyle, setTournamentStyle] = useState('LEAGUE_PLAYOFFS');
  const [seeds, setSeeds] = useState(DEFAULT_SEEDS);
  const [newSeedName, setNewSeedName] = useState('');
  const [matchups, setMatchups] = useState([]);
  const [dragIdx, setDragIdx] = useState(null);
  const [publishNotice, setPublishNotice] = useState('');

  const addSeed = () => {
    if (!newSeedName.trim()) return;
    setSeeds((prev) => [
      ...prev,
      { id: `s-${Date.now()}`, name: newSeedName.trim(), uni: newSeedName.trim() },
    ]);
    setNewSeedName('');
  };

  const moveSeed = (idx, dir) => {
    const target = idx + dir;
    if (target < 0 || target >= seeds.length) return;
    const copy = [...seeds];
    [copy[idx], copy[target]] = [copy[target], copy[idx]];
    setSeeds(copy);
  };

  const shuffleSeeds = () => {
    setSeeds((prev) => [...prev].sort(() => Math.random() - 0.5));
  };

  const generateMatchups = () => {
    const evObj = sportEvents.find((s) => s.id === selectedSportEventId) || sportEvents[0];
    const generated = [];
    const n = seeds.length;

    if (tournamentStyle === 'ROUND_ROBIN' || tournamentStyle === 'LEAGUE_PLAYOFFS') {
      for (let i = 0; i < Math.min(n, 6); i += 2) {
        if (seeds[i + 1]) {
          generated.push({
            id: `mu-${Date.now()}-${i}`,
            round: tournamentStyle === 'LEAGUE_PLAYOFFS' ? 'Group Stage • R1' : 'Round Robin • R1',
            teamA: seeds[i].name,
            teamB: seeds[i + 1].name,
            date: '2027-01-23',
            time: `${((9 + i) % 12) + 1}:00 ${10 + i >= 12 ? 'PM' : 'AM'}`,
            venue: evObj?.venue || 'Arjuna Sports Complex',
            notes: `${evObj?.sport} ${evObj?.subEvent}`,
          });
        }
      }
    } else {
      // Seed #1 vs #N pairing for Single Elim / Double Elim / Swiss R1
      const half = Math.floor(n / 2);
      for (let i = 0; i < half; i++) {
        generated.push({
          id: `mu-${Date.now()}-${i}`,
          round:
            tournamentStyle === 'DOUBLE_ELIM'
              ? 'Upper Bracket • R1'
              : tournamentStyle === 'SWISS_STAGE'
                ? 'Swiss Round 1'
                : 'Quarter Final',
          teamA: seeds[i].name,
          teamB: seeds[n - 1 - i].name,
          date: '2027-01-23',
          time: `${((10 + i) % 12) + 1}:30 ${11 + i >= 12 ? 'PM' : 'AM'}`,
          venue: evObj?.venue || 'Arjuna Sports Complex',
          notes: `Seed #${i + 1} vs Seed #${n - i}`,
        });
      }
    }
    setMatchups(generated);
    setPublishNotice('');
  };

  const handleDropMatchup = (dropIndex) => {
    if (dragIdx === null || dragIdx === dropIndex) return;
    const copy = [...matchups];
    const [moved] = copy.splice(dragIdx, 1);
    copy.splice(dropIndex, 0, moved);
    setMatchups(copy);
    setDragIdx(null);
  };

  const moveMatchup = (idx, dir) => {
    const target = idx + dir;
    if (target < 0 || target >= matchups.length) return;
    const copy = [...matchups];
    [copy[idx], copy[target]] = [copy[target], copy[idx]];
    setMatchups(copy);
  };

  const updateMatchupField = (id, field, value) => {
    setMatchups((prev) =>
      prev.map((m) => (m.id === id ? { ...m, [field]: value } : m))
    );
  };

  const handlePublishToHub = () => {
    if (matchups.length === 0 || !onPublishMatches) return;
    const evObj = sportEvents.find((s) => s.id === selectedSportEventId) || sportEvents[0];
    const formatted = matchups.map((m, i) => ({
      id: `custom-match-${Date.now()}-${i}`,
      title: `${evObj?.sport || 'Championship'} — ${evObj?.subEvent || 'Open'}`,
      category: 'SPORTS',
      sportType: (evObj?.sport || 'SPORTS').toUpperCase(),
      status: 'UPCOMING',
      day: 'DAY 2',
      stageTag: m.round,
      venue: m.venue,
      startTime: `${m.date} • ${m.time}`,
      clock: '00:00',
      teamA: { name: m.teamA, shortName: m.teamA.slice(0, 4).toUpperCase(), score: 0 },
      teamB: { name: m.teamB, shortName: m.teamB.slice(0, 4).toUpperCase(), score: 0 },
      fouls: { A: 0, B: 0 },
      dynamicStats: [
        { id: 'ds-init-1', label: 'Format', value: TOURNAMENT_STYLES.find((t) => t.id === tournamentStyle)?.label || tournamentStyle },
        { id: 'ds-init-2', label: 'Notes', value: m.notes || 'Official Fixture' },
      ],
    }));

    onPublishMatches(formatted);
    setPublishNotice(`Published ${formatted.length} matchup(s) directly to the Live Event Hub!`);
  };

  return (
    <div className="rounded-[8px] border border-[var(--color-primary-flame)]/45 bg-[#111115] p-4 sm:p-7 shadow-[0_24px_70px_rgba(0,0,0,0.75)]">
      {/* Admin Sub-Navigation */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-white/10">
        <div>
          <span className="font-gp-mono text-[10px] text-[var(--color-primary-flame)] block">
            AUTHENTICATED SCORER &amp; TOURNAMENT COMMAND STUDIO
          </span>
          <h2 className="font-gp-display text-2xl sm:text-3xl text-white mt-1">
            ADMIN CONTROL CENTER
          </h2>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
          {[
            { id: 'SCORER', label: 'Live Scorer', icon: Sliders },
            { id: 'EVENTS', label: 'Sport Event Creator', icon: Layers },
            { id: 'TOURNAMENT', label: 'Tournament & Matchups', icon: Trophy },
          ].map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setAdminTab(t.id)}
                className={cn(
                  'shrink-0 inline-flex items-center gap-2 rounded-[4px] px-4 py-2.5 text-xs font-gp-mono border transition',
                  adminTab === t.id
                    ? 'bg-[var(--color-primary-flame)] border-[var(--color-primary-flame)] text-white'
                    : 'bg-white/[0.03] border-white/15 text-white/70 hover:text-white'
                )}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{t.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* =====================================================================
          TAB 1: LIVE SCORER CONSOLE (Score, Clock, Players, Fouls, Dynamic Data)
      ===================================================================== */}
      {adminTab === 'SCORER' && activeMatch && (
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left 7 Cols: Match Selector + Scoreboard + Clock + Fouls */}
          <div className="lg:col-span-7 space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="font-gp-mono text-[10px] text-white/50 block mb-1.5">
                  SELECT MATCH TO SCORE
                </label>
                <select
                  value={activeMatch.id}
                  onChange={(e) => setSelectedMatchId(e.target.value)}
                  className="w-full rounded-[4px] border border-white/15 bg-[#09090B] px-3 py-2.5 text-sm text-white focus:border-[var(--color-primary-flame)] focus:outline-none"
                >
                  {events.map((ev) => (
                    <option key={ev.id} value={ev.id}>
                      [{ev.status}] {ev.title}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="font-gp-mono text-[10px] text-white/50 block mb-1.5">
                  MATCH STATUS
                </label>
                <div className="grid grid-cols-3 gap-1.5">
                  {['LIVE', 'UPCOMING', 'COMPLETED'].map((st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => patchMatch({ status: st })}
                      className={cn(
                        'rounded-[4px] py-2.5 text-[10px] font-gp-mono border transition',
                        activeMatch.status === st
                          ? 'bg-[var(--color-primary-flame)] border-[var(--color-primary-flame)] text-white'
                          : 'bg-[#09090B] border-white/15 text-white/65 hover:text-white'
                      )}
                    >
                      {st}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Live Clock Bar */}
            <div className="rounded-[6px] border border-white/12 bg-[#09090B] p-4 flex flex-wrap items-center justify-between gap-4">
              <div>
                <span className="font-gp-mono text-[10px] text-white/45 block">MATCH CLOCK</span>
                <span className="font-gp-display text-3xl sm:text-4xl text-[var(--color-accent-yellow)] tabular-nums">
                  {formatClock(clockSeconds)}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setClockRunning((r) => !r);
                    patchMatch({ clock: formatClock(clockSeconds) });
                  }}
                  className="inline-flex items-center gap-1.5 rounded-[4px] bg-[var(--color-primary-flame)] px-3.5 py-2 text-xs font-gp-mono text-white"
                >
                  {clockRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                  <span>{clockRunning ? 'Pause' : 'Start'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setClockRunning(false);
                    setClockSeconds(15 * 60);
                    patchMatch({ clock: '15:00' });
                  }}
                  className="inline-flex items-center gap-1.5 rounded-[4px] border border-white/20 px-3 py-2 text-xs font-gp-mono text-white/80 hover:text-white"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset</span>
                </button>
              </div>
            </div>

            {/* Team 1 vs Team 2 Score & Foul Controls */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { key: 'A', team: activeMatch.teamA, fouls: activeMatch.fouls?.A ?? 2 },
                { key: 'B', team: activeMatch.teamB, fouls: activeMatch.fouls?.B ?? 1 },
              ].map(({ key, team, fouls }) => (
                <div
                  key={key}
                  className="rounded-[6px] border border-white/12 bg-[#09090B] p-4 flex flex-col justify-between gap-4"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-gp-mono text-[10px] text-[var(--color-primary-flame)]">
                      TEAM {key === 'A' ? '1' : '2'}
                    </span>
                    <span className="font-gp-mono text-[10px] text-white/50">
                      FOULS: <strong className="text-white">{fouls}</strong>
                    </span>
                  </div>
                  <div className="text-base font-semibold text-white truncate">
                    {team?.name || `Team ${key}`}
                  </div>
                  <div className="font-gp-display text-5xl text-white tabular-nums">
                    {team?.score ?? 0}
                  </div>
                  <div className="grid grid-cols-4 gap-1.5">
                    {[-1, 1, 2, 3].map((d) => (
                      <button
                        key={d}
                        type="button"
                        onClick={() => updateScore(key, d)}
                        className={cn(
                          'rounded-[4px] py-2 text-xs font-gp-mono border transition',
                          d > 0
                            ? 'bg-[var(--color-primary-flame)]/15 border-[var(--color-primary-flame)]/50 text-white hover:bg-[var(--color-primary-flame)]'
                            : 'bg-white/[0.04] border-white/15 text-white/70 hover:text-white'
                        )}
                      >
                        {d > 0 ? `+${d}` : d}
                      </button>
                    ))}
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t border-white/10">
                    <span className="text-[11px] font-gp-mono text-white/55">Record Foul</span>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => updateFoul(key, -1)}
                        className="h-7 w-7 rounded-[4px] border border-white/15 flex items-center justify-center text-white/75 hover:text-white"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <button
                        type="button"
                        onClick={() => updateFoul(key, 1)}
                        className="h-7 w-7 rounded-[4px] bg-white/10 hover:bg-[var(--color-primary-flame)] flex items-center justify-center text-white"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Record Penalty / Incident Log */}
            <div className="rounded-[6px] border border-white/12 bg-[#09090B] p-4">
              <span className="font-gp-mono text-[10px] text-[var(--color-primary-flame)] block mb-2">
                RECORD PENALTY / MATCH EVENT
              </span>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={penaltyNote}
                  onChange={(e) => setPenaltyNote(e.target.value)}
                  placeholder="e.g. Yellow Card #11, Technical Foul, Free Throw..."
                  className="flex-1 rounded-[4px] border border-white/15 bg-white/[0.03] px-3 py-2 text-xs text-white placeholder:text-white/40 focus:border-[var(--color-primary-flame)] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={logPenaltyEvent}
                  className="rounded-[4px] bg-[var(--color-primary-flame)] px-4 py-2 text-xs font-gp-mono text-white shrink-0"
                >
                  Log
                </button>
              </div>
              {(activeMatch.eventLog || []).length > 0 && (
                <div className="mt-3 space-y-1.5 max-h-28 overflow-y-auto">
                  {activeMatch.eventLog.map((entry) => (
                    <div key={entry.id} className="text-xs text-white/75 flex items-center gap-2">
                      <span className="font-gp-mono text-[10px] text-[var(--color-accent-yellow)]">
                        {entry.time}
                      </span>
                      <span>{entry.text}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right 5 Cols: Dynamic Sport-Specific Fields + Player Roster Manager */}
          <div className="lg:col-span-5 space-y-5">
            {/* Dynamic Sport-Specific Extra Data Section */}
            <div className="rounded-[6px] border border-white/15 bg-[#09090B] p-4 sm:p-5">
              <span className="font-gp-mono text-[10px] text-[var(--color-primary-flame)] block">
                DYNAMIC EXTRA DATA (SPORT-SPECIFIC)
              </span>
              <p className="text-xs text-white/55 mt-1">
                Add any custom metric (e.g., Half, Quarter, Innings, Set Score, Timeouts) — it renders automatically on the public live scoreboard.
              </p>

              <div className="mt-3 grid grid-cols-2 gap-2">
                <input
                  type="text"
                  value={newStatKey}
                  onChange={(e) => setNewStatKey(e.target.value)}
                  placeholder="Field (e.g. Half / Set)"
                  className="rounded-[4px] border border-white/15 bg-white/[0.03] px-3 py-2 text-xs text-white placeholder:text-white/40 focus:border-[var(--color-primary-flame)] focus:outline-none"
                />
                <input
                  type="text"
                  value={newStatVal}
                  onChange={(e) => setNewStatVal(e.target.value)}
                  placeholder="Value (e.g. 2nd Half)"
                  className="rounded-[4px] border border-white/15 bg-white/[0.03] px-3 py-2 text-xs text-white placeholder:text-white/40 focus:border-[var(--color-primary-flame)] focus:outline-none"
                />
              </div>
              <button
                type="button"
                onClick={addDynamicField}
                className="mt-2.5 w-full rounded-[4px] border border-[var(--color-primary-flame)]/50 bg-[var(--color-primary-flame)]/15 hover:bg-[var(--color-primary-flame)] py-2 text-xs font-gp-mono text-white transition"
              >
                + Add Dynamic Stat to Live Display
              </button>

              <div className="mt-4 space-y-2">
                {(activeMatch.dynamicStats || [
                  { id: 'def-1', label: 'Period / Half', value: activeMatch.stageTag || '2nd Half' },
                  { id: 'def-2', label: 'Arena', value: activeMatch.venue || 'Arjuna Complex' },
                ]).map((stat) => (
                  <div
                    key={stat.id}
                    className="flex items-center justify-between rounded-[4px] border border-white/10 bg-white/[0.02] px-3 py-2 text-xs"
                  >
                    <span className="font-gp-mono text-[10px] text-white/55">{stat.label}</span>
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-white">{stat.value}</span>
                      {!stat.id.startsWith('def-') && (
                        <button
                          type="button"
                          onClick={() => removeDynamicField(stat.id)}
                          className="text-white/45 hover:text-[var(--color-primary-flame)]"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Player Roster Adder */}
            <div className="rounded-[6px] border border-white/15 bg-[#09090B] p-4 sm:p-5">
              <span className="font-gp-mono text-[10px] text-[var(--color-primary-flame)] block mb-2">
                MATCH PLAYERS ROSTER
              </span>
              <div className="flex gap-2">
                <select
                  value={newPlayerTeam}
                  onChange={(e) => setNewPlayerTeam(e.target.value)}
                  className="rounded-[4px] border border-white/15 bg-[#121216] px-2 py-2 text-xs text-white"
                >
                  <option value="A">Team 1</option>
                  <option value="B">Team 2</option>
                </select>
                <input
                  type="text"
                  value={newPlayerName}
                  onChange={(e) => setNewPlayerName(e.target.value)}
                  placeholder="Player Name (#No)"
                  className="flex-1 rounded-[4px] border border-white/15 bg-white/[0.03] px-3 py-2 text-xs text-white placeholder:text-white/40 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={addPlayer}
                  className="rounded-[4px] bg-white text-[#09090B] hover:bg-[var(--color-primary-flame)] hover:text-white px-3 py-2 text-xs font-gp-mono font-semibold transition"
                >
                  Add
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          TAB 2: SPORT-WISE MULTI-EVENT CREATOR
      ===================================================================== */}
      {adminTab === 'EVENTS' && (
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
          <form
            onSubmit={handleCreateSportEvent}
            className="lg:col-span-5 rounded-[6px] border border-white/12 bg-[#09090B] p-5 space-y-4"
          >
            <span className="font-gp-mono text-[10px] text-[var(--color-primary-flame)] block">
              CREATE SPORT SUB-EVENT (MEN&apos;S / WOMEN&apos;S / 3V3 / SINGLES)
            </span>

            <div>
              <label className="font-gp-mono text-[10px] text-white/50 block mb-1.5">SPORT</label>
              <select
                value={newSport}
                onChange={(e) => setNewSport(e.target.value)}
                className="w-full rounded-[4px] border border-white/15 bg-[#121216] px-3 py-2.5 text-sm text-white"
              >
                {SPORT_OPTIONS.map((sp) => (
                  <option key={sp} value={sp}>{sp}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="font-gp-mono text-[10px] text-white/50 block mb-1.5">
                QUICK SUB-EVENT TYPE
              </label>
              <div className="flex flex-wrap gap-1.5">
                {SUB_EVENT_PRESETS.map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => {
                      setNewSubEvent(preset);
                      setCustomSubEvent('');
                    }}
                    className={cn(
                      'rounded-[4px] px-3 py-1.5 text-xs border transition',
                      newSubEvent === preset && !customSubEvent
                        ? 'bg-[var(--color-primary-flame)] border-[var(--color-primary-flame)] text-white'
                        : 'bg-white/[0.03] border-white/15 text-white/70 hover:text-white'
                    )}
                  >
                    {preset}
                  </button>
                ))}
              </div>
              <input
                type="text"
                value={customSubEvent}
                onChange={(e) => setCustomSubEvent(e.target.value)}
                placeholder="Or type custom sub-event (e.g. Men's 7-a-Side)"
                className="mt-2.5 w-full rounded-[4px] border border-white/15 bg-white/[0.03] px-3 py-2 text-xs text-white placeholder:text-white/40 focus:border-[var(--color-primary-flame)] focus:outline-none"
              />
            </div>

            <div>
              <label className="font-gp-mono text-[10px] text-white/50 block mb-1.5">
                DEFAULT VENUE
              </label>
              <input
                type="text"
                value={newEventVenue}
                onChange={(e) => setNewEventVenue(e.target.value)}
                className="w-full rounded-[4px] border border-white/15 bg-white/[0.03] px-3 py-2 text-xs text-white focus:border-[var(--color-primary-flame)] focus:outline-none"
              />
            </div>

            <button type="submit" className="gp-btn gp-btn-flame w-full text-xs py-3">
              + Create Sport Sub-Event
            </button>
          </form>

          <div className="lg:col-span-7 space-y-3">
            <span className="font-gp-mono text-[10px] text-white/50 block">
              ACTIVE SPORT SUB-EVENTS ({sportEvents.length})
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {sportEvents.map((se) => (
                <div
                  key={se.id}
                  className="rounded-[6px] border border-white/12 bg-[#09090B] p-4 flex items-start justify-between gap-3"
                >
                  <div>
                    <span className="font-gp-mono text-[10px] text-[var(--color-primary-flame)]">
                      {se.sport}
                    </span>
                    <div className="font-gp-display text-xl text-white mt-0.5">{se.subEvent}</div>
                    <div className="text-xs text-white/55 mt-1">{se.venue}</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedSportEventId(se.id);
                      setAdminTab('TOURNAMENT');
                    }}
                    className="rounded-[4px] border border-white/20 hover:border-[var(--color-primary-flame)] px-2.5 py-1.5 text-[10px] font-gp-mono text-white/80 hover:text-[var(--color-primary-flame)] transition shrink-0"
                  >
                    Build Bracket →
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          TAB 3: FULL TOURNAMENT & DRAG-AND-DROP MATCHUP BUILDER
      ===================================================================== */}
      {adminTab === 'TOURNAMENT' && (
        <div className="mt-6 space-y-6">
          {/* Format & Event Selection Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="font-gp-mono text-[10px] text-white/50 block mb-1.5">
                TARGET SPORT SUB-EVENT
              </label>
              <select
                value={selectedSportEventId}
                onChange={(e) => setSelectedSportEventId(e.target.value)}
                className="w-full rounded-[4px] border border-white/15 bg-[#09090B] px-3 py-2.5 text-sm text-white"
              >
                {sportEvents.map((se) => (
                  <option key={se.id} value={se.id}>
                    {se.sport} — {se.subEvent} ({se.venue})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="font-gp-mono text-[10px] text-white/50 block mb-1.5">
                TOURNAMENT FORMAT
              </label>
              <div className="flex flex-wrap gap-1.5">
                {TOURNAMENT_STYLES.map((style) => (
                  <button
                    key={style.id}
                    type="button"
                    onClick={() => setTournamentStyle(style.id)}
                    className={cn(
                      'rounded-[4px] px-3 py-2 text-[11px] font-gp-mono border transition',
                      tournamentStyle === style.id
                        ? 'bg-[var(--color-primary-flame)] border-[var(--color-primary-flame)] text-white'
                        : 'bg-[#09090B] border-white/15 text-white/70 hover:text-white'
                    )}
                  >
                    {style.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Seedings Column */}
            <div className="lg:col-span-5 rounded-[6px] border border-white/12 bg-[#09090B] p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-gp-mono text-[10px] text-[var(--color-primary-flame)]">
                  TEAM SEEDINGS ({seeds.length})
                </span>
                <button
                  type="button"
                  onClick={shuffleSeeds}
                  className="inline-flex items-center gap-1 text-[11px] font-gp-mono text-white/70 hover:text-white"
                >
                  <Shuffle className="w-3.5 h-3.5" />
                  <span>Shuffle</span>
                </button>
              </div>

              <div className="flex gap-2">
                <input
                  type="text"
                  value={newSeedName}
                  onChange={(e) => setNewSeedName(e.target.value)}
                  placeholder="Add team / university..."
                  className="flex-1 rounded-[4px] border border-white/15 bg-white/[0.03] px-3 py-2 text-xs text-white placeholder:text-white/40 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={addSeed}
                  className="rounded-[4px] bg-white text-[#09090B] px-3 py-2 text-xs font-gp-mono font-semibold"
                >
                  + Seed
                </button>
              </div>

              <div className="space-y-1.5 max-h-64 overflow-y-auto">
                {seeds.map((s, idx) => (
                  <div
                    key={s.id}
                    className="flex items-center justify-between rounded-[4px] border border-white/10 bg-white/[0.02] px-3 py-2 text-xs"
                  >
                    <div className="flex items-center gap-2.5 truncate">
                      <span className="font-gp-mono text-[10px] text-[var(--color-primary-flame)] w-5">
                        #{idx + 1}
                      </span>
                      <span className="text-white font-medium truncate">{s.name}</span>
                    </div>
                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={() => moveSeed(idx, -1)}
                        className="p-1 text-white/55 hover:text-white"
                        aria-label="Move seed up"
                      >
                        <ArrowUp className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => moveSeed(idx, 1)}
                        className="p-1 text-white/55 hover:text-white"
                        aria-label="Move seed down"
                      >
                        <ArrowDown className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={generateMatchups}
                className="gp-btn gp-btn-flame w-full text-xs py-3"
              >
                Auto-Generate Seeded Matchups
              </button>
            </div>

            {/* Drag-and-Drop Matchups Column */}
            <div className="lg:col-span-7 rounded-[6px] border border-white/12 bg-[#09090B] p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-gp-mono text-[10px] text-[var(--color-primary-flame)]">
                  DRAG &amp; DROP MATCHUPS — EDIT DATE, TIME &amp; LOCATION
                </span>
                {matchups.length > 0 && (
                  <button
                    type="button"
                    onClick={handlePublishToHub}
                    className="rounded-[4px] bg-white text-[#09090B] hover:bg-[var(--color-primary-flame)] hover:text-white px-3 py-1.5 text-[11px] font-gp-mono font-semibold transition"
                  >
                    Publish to Live Hub
                  </button>
                )}
              </div>

              {publishNotice && (
                <div className="rounded-[4px] border border-[var(--color-primary-flame)]/50 bg-[var(--color-primary-flame)]/15 px-3 py-2 text-xs text-white flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[var(--color-primary-flame)] shrink-0" />
                  <span>{publishNotice}</span>
                </div>
              )}

              {matchups.length === 0 ? (
                <div className="py-12 text-center text-xs text-white/45 border border-dashed border-white/15 rounded-[6px]">
                  Click <strong>Auto-Generate Seeded Matchups</strong> on the left to generate fixtures, then drag cards to reorder or edit date, time, and venue.
                </div>
              ) : (
                <div className="space-y-3">
                  {matchups.map((m, idx) => (
                    <div
                      key={m.id}
                      draggable
                      onDragStart={() => setDragIdx(idx)}
                      onDragOver={(e) => e.preventDefault()}
                      onDrop={() => handleDropMatchup(idx)}
                      className={cn(
                        'rounded-[6px] border bg-[#121216] p-3.5 transition cursor-grab active:cursor-grabbing',
                        dragIdx === idx
                          ? 'border-[var(--color-primary-flame)] opacity-60'
                          : 'border-white/12 hover:border-white/30'
                      )}
                    >
                      <div className="flex items-center justify-between gap-2 mb-2.5">
                        <div className="flex items-center gap-2">
                          <GripVertical className="w-4 h-4 text-white/40 shrink-0" />
                          <span className="font-gp-mono text-[10px] text-[var(--color-primary-flame)]">
                            MATCH {idx + 1} • {m.round}
                          </span>
                        </div>
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => moveMatchup(idx, -1)}
                            className="p-1 text-white/50 hover:text-white"
                          >
                            <ArrowUp className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => moveMatchup(idx, 1)}
                            className="p-1 text-white/50 hover:text-white"
                          >
                            <ArrowDown className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      <div className="text-sm sm:text-base font-semibold text-white mb-3">
                        {m.teamA} <span className="text-[var(--color-primary-flame)] mx-1.5">VS</span> {m.teamB}
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                        <div className="relative">
                          <Calendar className="w-3.5 h-3.5 text-white/40 absolute left-2.5 top-1/2 -translate-y-1/2" />
                          <input
                            type="date"
                            value={m.date}
                            onChange={(e) => updateMatchupField(m.id, 'date', e.target.value)}
                            className="w-full rounded-[4px] border border-white/15 bg-[#09090B] pl-8 pr-2 py-1.5 text-xs text-white"
                          />
                        </div>
                        <div className="relative">
                          <Clock className="w-3.5 h-3.5 text-white/40 absolute left-2.5 top-1/2 -translate-y-1/2" />
                          <input
                            type="text"
                            value={m.time}
                            onChange={(e) => updateMatchupField(m.id, 'time', e.target.value)}
                            placeholder="Time"
                            className="w-full rounded-[4px] border border-white/15 bg-[#09090B] pl-8 pr-2 py-1.5 text-xs text-white"
                          />
                        </div>
                        <div className="relative">
                          <MapPin className="w-3.5 h-3.5 text-white/40 absolute left-2.5 top-1/2 -translate-y-1/2" />
                          <input
                            type="text"
                            value={m.venue}
                            onChange={(e) => updateMatchupField(m.id, 'venue', e.target.value)}
                            placeholder="Venue / Court"
                            className="w-full rounded-[4px] border border-white/15 bg-[#09090B] pl-8 pr-2 py-1.5 text-xs text-white"
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
