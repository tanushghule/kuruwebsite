import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, FileText } from 'lucide-react';
import KurukshetraLogo from './KurukshetraLogo';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative w-full bg-[#09090B] text-white border-t border-white/10 overflow-hidden">
      {/* Subtle architectural hairline vertical grid + ambient flame thermal glow */}
      <div className="pointer-events-none absolute inset-0 gp-arch-grid opacity-55" aria-hidden="true" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 -bottom-24 -translate-x-1/2 h-64 w-[min(90vw,640px)] rounded-full opacity-25 blur-[100px]"
        style={{
          background: 'radial-gradient(circle, #FE5A00 0%, #FAAD36 45%, transparent 72%)',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-[5%] pt-16 sm:pt-24 pb-12 sm:pb-16 flex flex-col items-center text-center">
        {/* Eyebrow */}
        <span className="font-gp-mono text-[10px] sm:text-xs text-[var(--color-primary-flame)] mb-5">
          FLAME UNIVERSITY • 22ND–26TH JANUARY 2027 • 19TH EDITION
        </span>

        {/* Giant Centered Brand Wordmark (Gallery Play Footer Signature) */}
        <button
          type="button"
          onClick={scrollToTop}
          className="group flex flex-col items-center gap-4 focus:outline-none"
          aria-label="Scroll to top"
        >
          <KurukshetraLogo className="h-14 w-14 sm:h-16 sm:w-16 transition-transform duration-500 group-hover:scale-105" />
          <span className="font-gp-display text-[2.4rem] min-[390px]:text-[3rem] sm:text-[5.5rem] lg:text-[7.5rem] leading-[0.86] tracking-[-0.035em] text-white group-hover:text-[var(--color-primary-flame)] transition-colors duration-300">
            FLAME <span className="italic font-light text-[var(--color-primary-flame)] group-hover:text-white transition-colors">KURUKSHETRA</span>
          </span>
        </button>

        {/* Primary Horizontal Nav Row */}
        <nav
          aria-label="Footer Navigation"
          className="mt-10 sm:mt-14 flex flex-wrap items-center justify-center gap-x-6 sm:gap-x-9 gap-y-3 text-xs sm:text-sm text-white/75 font-normal"
        >
          <Link to="/" className="hover:text-white transition">
            Home
          </Link>
          <Link to="/events" className="hover:text-white transition">
            Events &amp; RNRs
          </Link>
          <Link to="/schedule" className="hover:text-white transition">
            Master Schedule
          </Link>
          <Link to="/live-events" className="hover:text-[var(--color-primary-flame)] transition">
            Live Scores
          </Link>
          <Link to="/album" className="hover:text-white transition">
            Photo Vault
          </Link>
          <Link to="/committee" className="hover:text-white transition">
            Organizing Committee
          </Link>
          <Link to="/faq" className="hover:text-white transition">
            FAQ
          </Link>
          <Link to="/contact" className="hover:text-white transition">
            Contact
          </Link>
          <Link
            to="/register"
            className="text-[var(--color-primary-flame)] hover:text-white font-medium inline-flex items-center gap-1 transition"
          >
            <span>Register</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </nav>

        {/* Brochure & Social Row */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
          <a
            href="/kuru-general-brochure.pdf"
            download="FLAME_Kurukshetra_2027_General_Brochure.pdf"
            className="inline-flex items-center gap-2 rounded-[4px] border border-white/20 bg-white/[0.04] hover:border-[var(--color-primary-flame)] hover:text-[var(--color-primary-flame)] px-4 py-2 text-xs font-gp-mono text-white/85 transition"
          >
            <FileText className="w-3.5 h-3.5 text-[var(--color-primary-flame)]" />
            <span>Download Brochure</span>
          </a>
          <a
            href="https://www.instagram.com/flamekurukshetra"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-[4px] border border-white/15 px-3.5 py-2 text-xs font-gp-mono text-white/65 hover:text-white hover:border-white/40 transition"
          >
            Instagram
          </a>
          <a
            href="https://www.linkedin.com/in/flamekurukshetra2027/"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-[4px] border border-white/15 px-3.5 py-2 text-xs font-gp-mono text-white/65 hover:text-white hover:border-white/40 transition"
          >
            LinkedIn
          </a>
          <a
            href="https://www.youtube.com/@KurukshetraFLAME"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-[4px] border border-white/15 px-3.5 py-2 text-xs font-gp-mono text-white/65 hover:text-white hover:border-white/40 transition"
          >
            YouTube
          </a>
        </div>

        {/* Bottom Copyright Line */}
        <div className="mt-10 pt-6 border-t border-white/10 w-full flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] font-gp-mono text-white/45">
          <span>© 2027 FLAME KURUKSHETRA • EST. 2008</span>
          <span>THE CONCLAVE OF CHAMPIONS • PUNE, INDIA</span>
        </div>
      </div>
    </footer>
  );
}
