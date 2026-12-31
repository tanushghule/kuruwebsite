import React, { useState } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  Copy,
  Check,
  ArrowUpRight,
  FileText,
  Send,
  CheckCircle2,
} from 'lucide-react';
import { ArchitecturalBackdrop } from '../components/GalleryPlayMotion';

const POC_DIRECTORY = [
  {
    group: 'Registrations & Contingent Desk',
    members: [
      {
        name: 'Janhavi Ajgaonkar',
        role: 'Head of Registrations',
        email: 'janhavi.ajgaonkar@flame.edu.in',
        phone: '+91 91674 88312',
      },
      {
        name: 'Laghuvi Agarwal',
        role: 'Participants HOD',
        email: 'laghuvi.agarwal@flame.edu.in',
        phone: '+91 98193 64028',
      },
    ],
  },
  {
    group: 'Executive Committee',
    members: [
      {
        name: 'Ayush Kumar',
        role: 'Chairperson',
        email: 'ayush.kumar@flame.edu.in',
        phone: '+91 98230 11402',
      },
      {
        name: 'Khushi Bhatia',
        role: 'Joint Secretary',
        email: 'khushi.bhatia@flame.edu.in',
        phone: '+91 98204 55819',
      },
      {
        name: 'Parthsarthi Goyal',
        role: 'Joint Secretary',
        email: 'parthsarthi.goyal@flame.edu.in',
        phone: '+91 97651 33904',
      },
    ],
  },
  {
    group: 'Partnerships & Sponsorships',
    members: [
      {
        name: 'Shashwat Tripathi',
        role: 'Head of Sponsorship',
        email: 'shashwat.tripathi@flame.edu.in',
        phone: '+91 99302 77210',
      },
    ],
  },
];

export default function ContactPage() {
  const [copiedEmail, setCopiedEmail] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    university: '',
    message: '',
  });

  const handleCopy = (email) => {
    navigator.clipboard?.writeText(email);
    setCopiedEmail(email);
    setTimeout(() => setCopiedEmail(null), 1800);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen w-full bg-[#09090B] text-white pt-24 sm:pt-28 overflow-x-clip">
      {/* =====================================================================
          1. GALLERY PLAY EDITORIAL CONTACT HERO & UNDERLINE FORM
          (Clean Obsidian + Hairline Grid — Zero Dither/Grainy Duotone)
      ===================================================================== */}
      <section className="relative w-full px-4 sm:px-[5%] pb-16 sm:pb-24 border-b border-white/10">
        <ArchitecturalBackdrop glowPosition="right" />

        <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left 5 Cols: Editorial Heading & Campus Info */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-8">
            <div>
              <span className="font-gp-mono text-[10px] sm:text-xs text-[var(--color-primary-flame)] block mb-3">
                CONTACT &amp; CONTINGENT DESK • 2027
              </span>
              <h1 className="font-gp-display text-4xl sm:text-6xl lg:text-[4.25rem] text-white leading-[0.88] tracking-[-0.03em]">
                LET&apos;S BRING YOUR{' '}
                <span className="text-[var(--color-primary-flame)]">CONTINGENT</span>{' '}
                TO CAMPUS.
              </h1>
              <p className="mt-5 text-sm sm:text-base text-white/70 font-light leading-relaxed max-w-md">
                Questions about team registrations, campus hospitality, sports rulebooks, or brand partnerships? Write directly to the Organizing Committee or reach our student POCs below.
              </p>
            </div>

            <div className="space-y-4 pt-6 border-t border-white/10 text-xs sm:text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[var(--color-primary-flame)] shrink-0 mt-0.5" />
                <div>
                  <span className="font-gp-mono text-[10px] text-white/45 block">VENUE</span>
                  <span className="text-white/85">
                    FLAME University, Gat No. 1270, Lavale, Off Pune-Bangalore Highway, Pune 412115
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-[var(--color-primary-flame)] shrink-0 mt-0.5" />
                <div>
                  <span className="font-gp-mono text-[10px] text-white/45 block">OFFICIAL EMAIL</span>
                  <a
                    href="mailto:kurukshetra@flame.edu.in"
                    className="text-white hover:text-[var(--color-primary-flame)] transition"
                  >
                    kurukshetra@flame.edu.in
                  </a>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap gap-3">
                <a
                  href="/kuru-general-brochure.pdf"
                  download="FLAME_Kurukshetra_2027_General_Brochure.pdf"
                  className="gp-btn gp-btn-outline text-xs py-3 px-5"
                >
                  <FileText className="w-4 h-4 text-[var(--color-primary-flame)]" />
                  <span>General Brochure PDF</span>
                </a>
                <a
                  href="https://maps.google.com/?q=FLAME+University+Pune"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="gp-btn gp-btn-outline text-xs py-3 px-5"
                >
                  <span>Open in Maps</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Right 7 Cols: Gallery Play Dark Glass Form with Underline Inputs */}
          <div className="lg:col-span-7">
            <div className="rounded-[8px] border border-white/15 bg-[#121216]/95 backdrop-blur-xl p-6 sm:p-10 shadow-[0_24px_70px_rgba(0,0,0,0.65)]">
              <div className="flex items-center justify-between pb-4 mb-6 border-b border-white/10">
                <span className="font-gp-mono text-[10px] text-[var(--color-primary-flame)]">
                  DIRECT INQUIRY
                </span>
                <span className="font-gp-mono text-[10px] text-white/45">
                  RESPONSE WITHIN 24 HRS
                </span>
              </div>

              {submitted ? (
                <div className="py-12 text-center space-y-4">
                  <CheckCircle2 className="w-12 h-12 text-[var(--color-primary-flame)] mx-auto" />
                  <h2 className="font-gp-display text-3xl text-white">INQUIRY RECEIVED</h2>
                  <p className="text-sm text-white/70 max-w-md mx-auto font-light">
                    Thank you, {form.firstName || 'Contingent Lead'}. Our Organizing Committee desk has logged your note and will respond shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setForm({
                        firstName: '',
                        lastName: '',
                        email: '',
                        phone: '',
                        university: '',
                        message: '',
                      });
                    }}
                    className="gp-btn gp-btn-outline text-xs mt-2"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="font-gp-mono text-[10px] text-white/50 block">
                        FIRST NAME *
                      </label>
                      <input
                        type="text"
                        required
                        value={form.firstName}
                        onChange={(e) => setForm({ ...form, firstName: e.target.value })}
                        placeholder="Aarav"
                        className="gp-input-underline"
                      />
                    </div>
                    <div>
                      <label className="font-gp-mono text-[10px] text-white/50 block">
                        LAST NAME *
                      </label>
                      <input
                        type="text"
                        required
                        value={form.lastName}
                        onChange={(e) => setForm({ ...form, lastName: e.target.value })}
                        placeholder="Sharma"
                        className="gp-input-underline"
                      />
                    </div>
                    <div>
                      <label className="font-gp-mono text-[10px] text-white/50 block">
                        EMAIL ADDRESS *
                      </label>
                      <input
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="captain@university.edu.in"
                        className="gp-input-underline"
                      />
                    </div>
                    <div>
                      <label className="font-gp-mono text-[10px] text-white/50 block">
                        PHONE NUMBER
                      </label>
                      <input
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="+91 98XXX XXXXX"
                        className="gp-input-underline"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="font-gp-mono text-[10px] text-white/50 block">
                      UNIVERSITY / ORGANIZATION
                    </label>
                    <input
                      type="text"
                      value={form.university}
                      onChange={(e) => setForm({ ...form, university: e.target.value })}
                      placeholder="University or Brand Name"
                      className="gp-input-underline"
                    />
                  </div>

                  <div>
                    <label className="font-gp-mono text-[10px] text-white/50 block">
                      MESSAGE *
                    </label>
                    <textarea
                      required
                      rows={3}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Tell us about your contingent, sport query, or partnership idea..."
                      className="gp-input-underline resize-none"
                    />
                  </div>

                  <button type="submit" className="gp-btn gp-btn-flame w-full py-4 text-sm">
                    <Send className="w-4 h-4" />
                    <span>Send Message</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          2. STUDENT POCs — CLEAN 1PX-RULED EDITORIAL DIRECTORY (Light Stone)
          (Replaces repetitive "AI" cards with sleek scannable rows)
      ===================================================================== */}
      <section className="w-full bg-[#EAE7E1] text-[#09090B] py-16 sm:py-24 px-4 sm:px-[5%]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 sm:mb-14">
            <div>
              <span className="font-gp-mono text-[10px] sm:text-xs text-[var(--color-primary-flame)] block mb-2">
                DIRECT POINTS OF CONTACT
              </span>
              <h2 className="font-gp-display text-4xl sm:text-6xl text-[#09090B] leading-[0.88]">
                STUDENT <span className="text-[var(--color-primary-flame)]">DIRECTORY</span>
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#09090B]/70 max-w-md">
              Reach the right desk directly via email or phone — tap any email to copy or mail instantly.
            </p>
          </div>

          <div className="space-y-10 sm:space-y-12">
            {POC_DIRECTORY.map((section) => (
              <div key={section.group}>
                <div className="font-gp-mono text-[11px] text-[var(--color-primary-flame)] pb-3 border-b border-black/20">
                  {section.group}
                </div>

                <div className="divide-y divide-black/15 border-b border-black/15">
                  {section.members.map((poc) => (
                    <div
                      key={poc.email}
                      className="py-5 sm:py-6 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-4 items-start md:items-center hover:bg-black/[0.03] px-2 -mx-2 rounded-[4px] transition-colors"
                    >
                      {/* Name & Bold Readable Designation */}
                      <div className="md:col-span-5">
                        <div className="text-xl sm:text-2xl font-bold text-[#09090B] leading-tight">
                          {poc.name}
                        </div>
                        <div className="text-sm sm:text-base lg:text-lg font-extrabold uppercase tracking-wide text-[var(--color-primary-flame)] mt-1 leading-snug">
                          {poc.role}
                        </div>
                      </div>

                      {/* Email + Quick Copy */}
                      <div className="md:col-span-4 flex items-center gap-2 min-w-0">
                        <a
                          href={`mailto:${poc.email}`}
                          className="text-xs sm:text-sm font-medium text-[#09090B] hover:text-[var(--color-primary-flame)] truncate transition"
                        >
                          {poc.email}
                        </a>
                        <button
                          type="button"
                          onClick={() => handleCopy(poc.email)}
                          title="Copy email"
                          className="h-7 w-7 shrink-0 rounded-[4px] border border-black/15 hover:border-[var(--color-primary-flame)] flex items-center justify-center text-[#09090B]/70 hover:text-[var(--color-primary-flame)] transition"
                        >
                          {copiedEmail === poc.email ? (
                            <Check className="w-3.5 h-3.5 text-[var(--color-primary-flame)]" />
                          ) : (
                            <Copy className="w-3.5 h-3.5" />
                          )}
                        </button>
                      </div>

                      {/* Phone */}
                      <div className="md:col-span-3 md:text-right">
                        <a
                          href={`tel:${poc.phone.replace(/\s+/g, '')}`}
                          className="inline-flex items-center gap-1.5 font-gp-mono text-xs sm:text-sm text-[#09090B] hover:text-[var(--color-primary-flame)] transition"
                        >
                          <Phone className="w-3.5 h-3.5 text-[var(--color-primary-flame)]" />
                          <span>{poc.phone}</span>
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
