import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  Grid,
  List as ListIcon,
  X,
  Camera,
  Calendar,
  ArrowUpRight,
} from 'lucide-react';
import { ALBUM_MEDIA } from '../data/websiteContent';
import { ArchitecturalBackdrop } from '../components/GalleryPlayMotion';
import { cn } from '../utils/cn';

const CATEGORIES = [
  { id: 'all', label: 'All Media' },
  { id: 'Football', label: 'Football' },
  { id: 'Basketball', label: 'Basketball' },
  { id: 'Tennis', label: 'Tennis' },
  { id: 'Badminton', label: 'Badminton' },
  { id: 'Athletics', label: 'Athletics' },
  { id: 'Culturals', label: 'Culturals & Stage' },
];

export default function AlbumPage() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState('grid');
  const [activeMedia, setActiveMedia] = useState(null);

  const filteredMedia = ALBUM_MEDIA.filter((item) => {
    const matchesCat =
      selectedCategory === 'all' || item.category === selectedCategory;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      item.title.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q) ||
      (item.photographer && item.photographer.toLowerCase().includes(q));
    return matchesCat && matchesSearch;
  });

  return (
    <div className="w-full min-h-screen bg-[#09090B] text-white pt-24 sm:pt-28 pb-24 relative overflow-x-clip">
      <ArchitecturalBackdrop glowPosition="top" />

      {/* 1. GALLERY PLAY EDITORIAL HEADER (Kurukshetra Flame Orange Only — Zero Cyan) */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-[5%] pb-8 sm:pb-10 border-b border-white/10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <span className="font-gp-mono text-[10px] sm:text-xs text-[var(--color-primary-flame)] block mb-2.5">
              OFFICIAL ATHLETIC &amp; CULTURAL ARCHIVE • PHOTO VAULT
            </span>
            <h1 className="font-gp-display text-4xl sm:text-6xl lg:text-7xl text-white leading-[0.88]">
              THE PHOENIX <span className="text-[var(--color-primary-flame)]">VAULT</span>
            </h1>
            <p className="mt-3 text-xs sm:text-base text-white/70 font-light max-w-2xl">
              Every leap, smash, goal, and amphitheater spotlight captured across FLAME Kurukshetra. Tap any frame to inspect in high resolution.
            </p>
          </div>

          <div className="w-full lg:w-96 flex items-center gap-2">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-[var(--color-primary-flame)] absolute left-0 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search football, dance, trophy..."
                style={{ paddingLeft: '1.85rem' }}
                className="gp-input-underline"
              />
            </div>

            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                aria-label="Grid view"
                className={cn(
                  'h-9 w-9 rounded-[4px] border flex items-center justify-center transition',
                  viewMode === 'grid'
                    ? 'bg-[var(--color-primary-flame)] border-[var(--color-primary-flame)] text-white'
                    : 'border-white/15 bg-white/[0.03] text-white/60 hover:text-white'
                )}
              >
                <Grid className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setViewMode('list')}
                aria-label="List view"
                className={cn(
                  'h-9 w-9 rounded-[4px] border flex items-center justify-center transition',
                  viewMode === 'list'
                    ? 'bg-[var(--color-primary-flame)] border-[var(--color-primary-flame)] text-white'
                    : 'border-white/15 bg-white/[0.03] text-white/60 hover:text-white'
                )}
              >
                <ListIcon className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Category Pills */}
        <div className="mt-7 flex flex-wrap items-center gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.id)}
              className={cn(
                'rounded-[4px] px-3.5 py-2 text-[11px] sm:text-xs font-gp-mono border transition',
                selectedCategory === cat.id
                  ? 'bg-[var(--color-primary-flame)] border-[var(--color-primary-flame)] text-white'
                  : 'bg-white/[0.03] border-white/15 text-white/70 hover:text-white hover:border-white/40'
              )}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </section>

      {/* 2. MEDIA GALLERY */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-[5%] pt-8 sm:pt-10">
        {filteredMedia.length === 0 ? (
          <div className="rounded-[8px] border border-white/15 bg-[#121216] p-12 text-center">
            <p className="text-base text-white/80">No photos matched your filter.</p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('all');
                setSearchQuery('');
              }}
              className="gp-btn gp-btn-flame mt-4 text-xs"
            >
              Show All Photos
            </button>
          </div>
        ) : viewMode === 'grid' ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {filteredMedia.map((item, idx) => (
              <motion.button
                key={item.id}
                type="button"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: Math.min(idx * 0.04, 0.3) }}
                onClick={() => setActiveMedia(item)}
                className="group relative aspect-[4/3] w-full overflow-hidden rounded-[8px] border border-white/12 bg-[#121216] hover:border-[var(--color-primary-flame)] text-left transition-all duration-300"
              >
                <img
                  src={item.url || item.image}
                  alt={item.title}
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
                  <span className="rounded-[3px] bg-[#09090B]/85 border border-white/15 px-2.5 py-1 font-gp-mono text-[10px] text-[var(--color-primary-flame)]">
                    {item.category}
                  </span>
                </div>
                <div className="absolute bottom-3.5 left-4 right-4 flex items-end justify-between gap-2">
                  <div>
                    <h3 className="font-gp-display text-lg sm:text-xl text-white group-hover:text-[var(--color-primary-flame)] transition-colors leading-tight">
                      {item.title}
                    </h3>
                    {item.photographer && (
                      <div className="mt-1 flex items-center gap-1.5 text-[11px] text-white/60">
                        <Camera className="w-3 h-3 text-[var(--color-primary-flame)]" />
                        <span>{item.photographer}</span>
                      </div>
                    )}
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[var(--color-primary-flame)] shrink-0" />
                </div>
              </motion.button>
            ))}
          </div>
        ) : (
          <div className="divide-y divide-white/10 border-y border-white/10">
            {filteredMedia.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveMedia(item)}
                className="w-full py-4 flex items-center justify-between gap-4 hover:bg-white/[0.03] px-3 -mx-3 rounded-[4px] text-left transition"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <img
                    src={item.url || item.image}
                    alt={item.title}
                    loading="lazy"
                    className="w-16 h-12 rounded-[4px] object-cover shrink-0 border border-white/15"
                  />
                  <div className="min-w-0">
                    <div className="font-bold text-white truncate">{item.title}</div>
                    <div className="text-xs font-gp-mono text-white/50 truncate">
                      {item.category} {item.photographer ? `• ${item.photographer}` : ''}
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[var(--color-primary-flame)] shrink-0" />
              </button>
            ))}
          </div>
        )}
      </section>

      {/* 3. LIGHTBOX MODAL */}
      <AnimatePresence>
        {activeMedia && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveMedia(null)}
            className="fixed inset-0 z-[190] bg-[#09090B]/92 backdrop-blur-xl flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl rounded-[10px] border border-white/15 bg-[#111115] overflow-hidden shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setActiveMedia(null)}
                aria-label="Close lightbox"
                className="absolute top-3.5 right-3.5 z-20 h-9 w-9 rounded-[4px] bg-[#09090B]/85 border border-white/20 hover:border-[var(--color-primary-flame)] flex items-center justify-center text-white"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="max-h-[70vh] w-full bg-black flex items-center justify-center overflow-hidden">
                <img
                  src={activeMedia.url || activeMedia.image}
                  alt={activeMedia.title}
                  className="max-h-[70vh] w-full object-contain"
                />
              </div>

              <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <span className="font-gp-mono text-[10px] text-[var(--color-primary-flame)]">
                    {activeMedia.category}
                  </span>
                  <h3 className="font-gp-display text-2xl text-white mt-0.5">
                    {activeMedia.title}
                  </h3>
                </div>
                {activeMedia.day && (
                  <span className="inline-flex items-center gap-1.5 font-gp-mono text-xs text-white/60">
                    <Calendar className="w-3.5 h-3.5 text-[var(--color-primary-flame)]" />
                    <span>Day {activeMedia.day}</span>
                  </span>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
