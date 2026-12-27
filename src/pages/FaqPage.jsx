import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Plus, Minus, ArrowUpRight, Mail } from 'lucide-react';
import { FAQ_DATA } from '../data/websiteContent';
import { ArchitecturalBackdrop } from '../components/GalleryPlayMotion';
import { cn } from '../utils/cn';

const CATEGORIES = [
  { id: 'all', label: 'All Questions' },
  { id: 'general', label: 'General & Overview' },
  { id: 'registrations', label: 'Registrations & Teams' },
  { id: 'hospitality', label: 'Stay & Hospitality' },
  { id: 'rulebooks', label: 'Rules & Officiating' },
  { id: 'security', label: 'Security & Campus' },
];

export default function FaqPage() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedId, setExpandedId] = useState('faq-1');

  const filteredFaqs = FAQ_DATA.filter((item) => {
    const matchesCat =
      selectedCategory === 'all' || item.category === selectedCategory;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      item.question.toLowerCase().includes(q) ||
      item.answer.toLowerCase().includes(q) ||
      item.categoryLabel.toLowerCase().includes(q);
    return matchesCat && matchesSearch;
  });

  return (
    <div className="w-full min-h-screen bg-[#09090B] text-white flex flex-col pt-24 sm:pt-28 relative overflow-x-clip">
      <ArchitecturalBackdrop glowPosition="top" />

      {/* 1. GALLERY PLAY EDITORIAL HEADER (Strictly Kurukshetra Colors — Zero Blue) */}
      <section className="relative z-10 w-full px-[5%] pb-12 border-b border-white/10">
        <div className="max-w-5xl mx-auto flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div>
            <span className="font-gp-mono text-[11px] sm:text-xs text-[var(--color-primary-flame)] block mb-3">
              KNOWLEDGE BASE • RULES, STAY &amp; ELIGIBILITY
            </span>
            <h1 className="font-gp-display text-5xl sm:text-7xl lg:text-8xl text-white leading-[0.88]">
              F<span className="text-[var(--color-primary-flame)]">A</span>Q
            </h1>
            <p className="mt-4 text-sm sm:text-base text-white/70 font-light max-w-xl leading-relaxed">
              Everything you need to know about team registrations, student eligibility, campus accommodation, sports rules, and festival access.
            </p>
          </div>

          <div className="w-full lg:w-80 relative">
            <Search className="w-4 h-4 text-[var(--color-primary-flame)] absolute left-0 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search cleats, lodging, ID card..."
              style={{ paddingLeft: '1.85rem' }}
              className="gp-input-underline"
            />
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="max-w-5xl mx-auto mt-8 flex flex-wrap items-center gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.id)}
              className={cn(
                'shrink-0 rounded-[4px] px-4 py-2 text-xs font-gp-mono border transition',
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

      {/* 2. GALLERY PLAY LIGHT STONE ACCORDION SECTION (#EAE7E1 + #09090B + #FE5A00) */}
      <section className="relative z-10 w-full bg-[#EAE7E1] text-[#09090B] py-14 sm:py-20 px-[5%] flex-1">
        <div className="max-w-5xl mx-auto">
          {filteredFaqs.length === 0 ? (
            <div className="py-16 text-center border-y border-black/15">
              <p className="text-lg font-medium text-[#09090B]">
                No questions matched &ldquo;{searchQuery}&rdquo;
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('all');
                }}
                className="gp-btn gp-btn-dark mt-5 text-xs"
              >
                Reset Search
              </button>
            </div>
          ) : (
            <div className="border-t border-black/20">
              {filteredFaqs.map((faq, idx) => {
                const isOpen = expandedId === faq.id;
                return (
                  <div
                    key={faq.id}
                    className="border-b border-black/20 transition-colors"
                  >
                    <button
                      type="button"
                      onClick={() => setExpandedId(isOpen ? null : faq.id)}
                      className="w-full py-6 sm:py-7 text-left flex items-start sm:items-center justify-between gap-5 group"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-5 min-w-0">
                        <span className="font-gp-mono text-[10px] text-[var(--color-primary-flame)] shrink-0">
                          {String(idx + 1).padStart(2, '0')} • {faq.categoryLabel}
                        </span>
                        <h2 className="text-lg sm:text-2xl font-semibold text-[#09090B] group-hover:text-[var(--color-primary-flame)] transition-colors leading-snug">
                          {faq.question}
                        </h2>
                      </div>

                      <span
                        className={cn(
                          'h-9 w-9 shrink-0 rounded-[4px] border flex items-center justify-center transition-all',
                          isOpen
                            ? 'bg-[var(--color-primary-flame)] border-[var(--color-primary-flame)] text-white'
                            : 'border-black/25 text-[#09090B] group-hover:border-[var(--color-primary-flame)] group-hover:text-[var(--color-primary-flame)]'
                        )}
                      >
                        {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="pb-7 sm:pl-24 max-w-3xl text-sm sm:text-base text-[#09090B]/80 font-normal leading-relaxed">
                            {faq.answer}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          )}

          {/* Bottom Direct Support CTA */}
          <div className="mt-14 rounded-[8px] bg-[#09090B] text-white p-7 sm:p-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <span className="font-gp-mono text-[10px] text-[var(--color-primary-flame)] block mb-1.5">
                STILL HAVE QUESTIONS?
              </span>
              <h3 className="font-gp-display text-2xl sm:text-4xl text-white">
                REACH OUR CONTINGENT DESK
              </h3>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link to="/contact" className="gp-btn gp-btn-flame text-xs sm:text-sm">
                <Mail className="w-4 h-4" />
                <span>Contact Team</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <Link to="/register" className="gp-btn gp-btn-outline text-xs sm:text-sm">
                <span>Register Now</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
