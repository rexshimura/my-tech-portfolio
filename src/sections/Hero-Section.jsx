import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from 'motion/react';
import {
  Code2,
  BadgeCheck,
  ArrowUpRight,
  FolderCode,
  Send,
  Mail,
  Copy,
  Check,
  Linkedin,
  FileText,
  Columns2,
  AlignCenter,
  Sparkles,
  Cpu,
  Layers,
  Workflow
} from 'lucide-react';
import TribalPattern from '../components/TribalPattern';
import TextType from '../components/TextType';

export default function HeroSection({ onOpenCurious }) {
  const navigate = useNavigate();

  const [isHovered, setIsHovered] = useState(false);
  const [showEmails, setShowEmails] = useState(false);
  const [copiedIndex, setCopiedIndex] = useState(null);
  const [heroLayout, setHeroLayout] = useState(() => {
    return localStorage.getItem('heroLayout') === 'centered' ? 'centered' : 'classic';
  });

  const popoverRef = useRef(null);

  const isCentered = heroLayout === 'centered';

  useEffect(() => {
    localStorage.setItem('heroLayout', heroLayout);
  }, [heroLayout]);

  const emails = [
    "mortpauljpm03@gmail.com",
    "rexshimura.tech.jp@gmail.com"
  ];

  useEffect(() => {
    function handleClickOutside(event) {
      if (popoverRef.current && !popoverRef.current.contains(event.target)) {
        setShowEmails(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleCopy = (email, index) => {
    navigator.clipboard.writeText(email);
    setCopiedIndex(index);
    setTimeout(() => {
      setCopiedIndex(null);
    }, 2000);
  };

  const handleCheckMyWork = () => {
    navigate('/projects');
  };

  const toggleHeroLayout = () => {
    setHeroLayout((prev) => (prev === 'centered' ? 'classic' : 'centered'));
  };

  const renderProfileAvatar = (sizeClass) => (
    <div className="relative shrink-0">
      {/* Soft Ambient Sun PNG Glow */}
      <div
        aria-hidden="true"
        className="absolute -inset-9 w-[calc(100%+4.5rem)] h-[calc(100%+4.5rem)] dark:opacity-55 opacity-30 blur-md pointer-events-none transition-opacity duration-500 will-change-transform animate-sun-spin"
        style={{
          background: 'linear-gradient(135deg, var(--color-blue-400), var(--color-blue-600))',
          maskImage: 'url(/banner/sun.png)',
          maskSize: 'contain',
          maskRepeat: 'no-repeat',
          maskPosition: 'center',
          WebkitMaskImage: 'url(/banner/sun.png)',
          WebkitMaskSize: 'contain',
          WebkitMaskRepeat: 'no-repeat',
          WebkitMaskPosition: 'center'
        }}
      />

      {/* Crisp Spinning Sun PNG Border */}
      <div
        aria-hidden="true"
        className="absolute -inset-9 w-[calc(100%+4.5rem)] h-[calc(100%+4.5rem)] dark:opacity-90 opacity-75 pointer-events-none transition-opacity duration-500 will-change-transform animate-sun-spin"
        style={{
          background: 'linear-gradient(135deg, var(--color-blue-400), var(--color-blue-600))',
          maskImage: 'url(/banner/sun.png)',
          maskSize: 'contain',
          maskRepeat: 'no-repeat',
          maskPosition: 'center',
          WebkitMaskImage: 'url(/banner/sun.png)',
          WebkitMaskSize: 'contain',
          WebkitMaskRepeat: 'no-repeat',
          WebkitMaskPosition: 'center'
        }}
      />

      <div
        className="relative cursor-pointer group cursor-target"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onClick={onOpenCurious}
        title="Click to check me out!"
      >
        <div
          className={`${sizeClass} rounded-full overflow-hidden border-[3px] border-white dark:border-zinc-900 ring-8 ring-gray-100/80 dark:ring-white/[0.02] shadow-2xl transition-all duration-500 group-hover:ring-blue-500/20 group-hover:scale-105 relative z-10`}
        >
          <img
            src="/id/me.jpg"
            alt="John Paul P. Mahilom"
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
              isHovered ? 'opacity-0' : 'opacity-100'
            }`}
          />
          <img
            src="/id/me3.jpg"
            alt="John Paul P. Mahilom Alternate"
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
              isHovered ? 'opacity-100' : 'opacity-0'
            }`}
          />
        </div>
      </div>
    </div>
  );

  const renderSocialPill = (centered) => (
    <div
      className={`relative inline-flex items-center gap-3 px-4 py-2 rounded-full bg-[color-mix(in_srgb,var(--color-blue-500)_10%,#ffffff)] dark:bg-[color-mix(in_srgb,var(--color-blue-500)_12%,#09090b)] text-blue-600 dark:text-blue-400 border border-blue-500/20 shadow-sm transition-all hover:border-blue-500/40 ${
        centered ? 'mx-auto' : 'mx-auto lg:mx-0'
      }`}
    >
      <span className="uppercase tracking-[0.2em] text-[10px] font-black border-r border-blue-500/20 pr-3 dark:text-white text-gray-900">
        Yizaha | Rexshimura
      </span>

      <div className="flex items-center gap-3.5">
        {/* GitHub */}
        <div className="relative group/tooltip flex items-center justify-center">
          <a
            href="https://github.com/rexshimura"
            target="_blank"
            rel="noopener noreferrer"
            className="cursor-target text-gray-500 dark:text-gray-400 hover:text-blue-500 dark:hover:text-blue-400 transition-colors"
            aria-label="GitHub"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
              <path d="M9 18c-4.51 2-5-2-7-2" />
            </svg>
          </a>
          <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-gray-900 dark:bg-zinc-800 text-white text-[10px] font-bold rounded-md opacity-0 pointer-events-none group-hover/tooltip:opacity-100 transition-opacity duration-200 shadow-md whitespace-nowrap z-50">
            GitHub
          </span>
        </div>

        {/* LinkedIn */}
        <div className="relative group/tooltip flex items-center justify-center">
          <a
            href="https://www.linkedin.com/in/john-paul-mahilom-2557b7397/"
            target="_blank"
            rel="noopener noreferrer"
            className="cursor-target text-gray-500 dark:text-gray-400 hover:text-blue-500 dark:hover:text-blue-400 transition-colors"
            aria-label="LinkedIn"
          >
            <Linkedin size={14} strokeWidth={2.5} />
          </a>
          <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-gray-900 dark:bg-zinc-800 text-white text-[10px] font-bold rounded-md opacity-0 pointer-events-none group-hover/tooltip:opacity-100 transition-opacity duration-200 shadow-md whitespace-nowrap z-50">
            LinkedIn
          </span>
        </div>

        {/* Email Button */}
        <div className="relative group/tooltip flex items-center justify-center">
          <button
            onClick={() => setShowEmails(!showEmails)}
            className={`cursor-target transition-colors p-0.5 rounded ${
              showEmails
                ? 'text-blue-500'
                : 'text-gray-500 dark:text-gray-400 hover:text-blue-500 dark:hover:text-blue-400'
            }`}
            aria-label="View Contact Emails"
          >
            <Mail size={14} strokeWidth={2.5} />
          </button>
          {!showEmails && (
            <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-gray-900 dark:bg-zinc-800 text-white text-[10px] font-bold rounded-md opacity-0 pointer-events-none group-hover/tooltip:opacity-100 transition-opacity duration-200 shadow-md whitespace-nowrap z-50">
              Emails
            </span>
          )}
        </div>
      </div>

      {showEmails && (
        <div
          ref={popoverRef}
          className={`absolute left-1/2 -translate-x-1/2 ${
            centered ? '' : 'lg:left-0 lg:translate-x-0'
          } top-full mt-3 z-50 w-72 rounded-2xl border border-gray-200 dark:border-white/10 bg-white dark:bg-zinc-900 p-3 shadow-xl backdrop-blur-md transition-all animate-in fade-in slide-in-from-top-2 duration-200`}
        >
          <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400 dark:text-gray-500 mb-2 px-2 text-left">
            Active Contact Addresses
          </p>
          <div className="space-y-1">
            {emails.map((email, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between gap-2 px-2.5 py-2 rounded-xl text-left bg-gray-50 dark:bg-white/[0.02] border border-gray-100 dark:border-white/[0.04]"
              >
                <a
                  href={`mailto:${email}`}
                  className="cursor-target text-xs font-semibold text-gray-700 dark:text-gray-300 hover:text-blue-500 dark:hover:text-blue-400 transition-colors truncate max-w-[190px]"
                  title={`Mail to ${email}`}
                >
                  {email}
                </a>
                <button
                  onClick={() => handleCopy(email, idx)}
                  className="cursor-target shrink-0 p-1.5 rounded-lg bg-gray-200/50 dark:bg-white/5 text-gray-400 hover:text-gray-700 dark:hover:text-white transition-colors"
                  title="Copy to clipboard"
                >
                  {copiedIndex === idx ? (
                    <Check
                      size={12}
                      className="text-emerald-500 animate-in zoom-in-50 duration-150"
                    />
                  ) : (
                    <Copy size={12} />
                  )}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );

  const renderLocationBadge = (centered) => (
    <div
      className={`flex items-center gap-2 text-xs text-gray-600 dark:text-gray-400 font-semibold uppercase tracking-wider ${
        centered ? 'justify-center' : 'justify-center lg:justify-start'
      }`}
    >
      <svg
        viewBox="0 0 90 60"
        className="w-[18px] h-[12px] rounded-[2px] shadow-xs ring-1 ring-black/10 dark:ring-white/15 shrink-0"
        role="img"
        aria-label="Philippines Flag"
      >
        <rect width="90" height="30" fill="#0038A8" />
        <rect y="30" width="90" height="30" fill="#CE1126" />
        <polygon points="0,0 45,30 0,60" fill="#FFFFFF" />
        <circle cx="16" cy="30" r="6" fill="#FCD116" />
        <circle cx="6" cy="12" r="2" fill="#FCD116" />
        <circle cx="6" cy="48" r="2" fill="#FCD116" />
        <circle cx="34" cy="30" r="2" fill="#FCD116" />
      </svg>
      <span>Cebu, Philippines</span>
    </div>
  );

  const renderCTAs = (centered) => (
    <div
      className={`flex flex-col sm:flex-row flex-wrap items-center gap-3.5 pt-2 ${
        centered ? 'justify-center' : 'justify-center lg:justify-start'
      }`}
    >
      <button
        onClick={() => navigate('/inquire')}
        className="cursor-target w-full sm:w-auto px-7 py-3.5 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs uppercase tracking-widest transition-all flex items-center justify-center gap-2 shadow-lg shadow-blue-500/20 active:scale-95 group"
      >
        <FileText size={15} />
        Request a Proposal
        <ArrowUpRight
          size={14}
          className="opacity-60 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
        />
      </button>

      <button
        onClick={handleCheckMyWork}
        className="cursor-target w-full sm:w-auto px-7 py-3.5 rounded-2xl bg-white/90 dark:bg-zinc-900/85 backdrop-blur-md border border-gray-300 dark:border-white/20 text-gray-900 dark:text-gray-100 font-bold text-xs uppercase tracking-widest transition-all flex items-center justify-center gap-2 shadow-sm hover:shadow-md hover:bg-white dark:hover:bg-zinc-800/90 hover:border-gray-400 dark:hover:border-white/30 active:scale-95 group"
      >
        <FolderCode size={16} />
        Check My Work
        <ArrowUpRight
          size={14}
          className="opacity-60 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
        />
      </button>

      <a
        href="mailto:rexshimura.tech.jp@gmail.com"
        className="cursor-target w-full sm:w-auto px-7 py-3.5 rounded-2xl bg-white/90 dark:bg-zinc-900/85 backdrop-blur-md border border-gray-300 dark:border-white/20 text-gray-900 dark:text-gray-100 font-bold text-xs uppercase tracking-widest transition-all flex items-center justify-center gap-2 shadow-sm hover:shadow-md hover:bg-white dark:hover:bg-zinc-800/90 hover:border-gray-400 dark:hover:border-white/30 active:scale-95"
      >
        <Send size={14} />
        Say Hi
      </a>
    </div>
  );

  return (
    <motion.section
      layout
      transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
      className={`rigid-panel rigid-hero-panel relative overflow-hidden rounded-[40px] border border-gray-200 dark:border-white/10 bg-white dark:bg-zinc-950/40 shadow-xl transition-colors duration-300 ${
        isCentered
          ? 'px-6 pt-6 sm:px-8 sm:pt-8 md:px-14 md:pt-14 pb-0'
          : 'p-6 sm:p-8 md:p-14'
      }`}
    >
      {/* Upper-Right Hero Layout Switcher */}
      <div className="absolute top-4 right-4 sm:top-6 sm:right-6 z-30 group/hero-toggle">
        <button
          type="button"
          onClick={toggleHeroLayout}
          aria-label={`Switch hero layout to ${isCentered ? 'Classic' : 'Centerpiece'}`}
          aria-pressed={isCentered}
          title={`Hero Layout: ${isCentered ? 'Centerpiece' : 'Classic'}`}
          className={`cursor-target sfx-bop p-2 sm:p-2.5 rounded-xl border transition-all duration-300 cursor-pointer flex items-center justify-center ${
            isCentered
              ? 'border-blue-500/40 bg-blue-500/10 text-blue-600 dark:text-blue-400'
              : 'border-gray-200 dark:border-white/15 bg-white/85 dark:bg-zinc-900/85 hover:border-blue-500/40 text-gray-600 dark:text-gray-300 hover:text-blue-500 dark:hover:text-blue-400'
          }`}
        >
          {isCentered ? <Columns2 size={16} /> : <AlignCenter size={16} />}
        </button>

        {/* Tooltip */}
        <div className="pointer-events-none absolute top-full right-0 mt-2 px-2.5 py-1.5 rounded-xl border border-gray-200 dark:border-white/15 bg-white/95 dark:bg-zinc-900/95 shadow-lg opacity-0 translate-y-1 group-hover/hero-toggle:opacity-100 group-hover/hero-toggle:translate-y-0 transition-all duration-200 whitespace-nowrap z-50">
          <div className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest">
            <span className="text-gray-400 dark:text-gray-500">Hero</span>
            <span className="text-gray-300 dark:text-zinc-600">/</span>
            <span className="text-blue-600 dark:text-blue-400">
              {isCentered ? 'Centerpiece' : 'Classic'}
            </span>
          </div>
        </div>
      </div>

      {/* Background Ambient Glows */}
      <div className="rigid-ambient-blob absolute -top-24 -left-24 w-96 h-96 bg-blue-500/10 dark:bg-blue-500/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="rigid-ambient-blob absolute -bottom-24 -right-24 w-96 h-96 bg-blue-500/10 dark:bg-blue-500/5 blur-[120px] rounded-full pointer-events-none" />

      {/* Bottom-Right Palette-Dynamic Pinoy Tribal Pattern */}
      <TribalPattern />

      <AnimatePresence mode="wait" initial={false}>
        {!isCentered ? (
          /* ===============================================================
             LAYOUT 1: CLASSIC (Side-by-Side Avatar + Details)
             =============================================================== */
          <motion.div
            key="hero-classic"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex flex-col lg:flex-row items-center lg:items-start xl:items-center gap-10 xl:gap-14"
          >
            {renderProfileAvatar('w-36 h-36 md:w-44 md:h-44 lg:w-52 lg:h-52')}

            <div className="text-center lg:text-left space-y-5 flex-1 w-full max-w-2xl">
              {renderSocialPill(false)}

              {/* NAME & ANIMATED TITLE */}
              <div className="space-y-1">
                <div className="flex items-center justify-center lg:justify-start gap-2 sm:gap-3">
                  <h1 className="text-2xl sm:text-4xl md:text-5xl font-black text-gray-900 dark:text-white tracking-tight leading-tight">
                    <span>John Paul P. Mahilom</span>
                    <BadgeCheck
                      className="inline-block ml-1.5 sm:ml-2.5 -mt-1 w-5 h-5 sm:w-7 sm:h-7 text-blue-500 fill-blue-500/10 align-middle"
                      strokeWidth={2.5}
                    />
                  </h1>
                </div>

                <div className="flex items-center justify-center lg:justify-start gap-2 min-h-8 sm:h-10 w-full">
                  <Code2 size={18} className="text-blue-500 shrink-0" />
                  <TextType
                    text={[
                      'Full Stack Dev & UI/UX',
                      'Aspiring AI Engineer',
                      'Automation & Systems Architect'
                    ]}
                    typingSpeed={65}
                    deletingSpeed={35}
                    pauseDuration={1200}
                    className="text-sm sm:text-xl font-bold text-blue-500 dark:text-blue-400 tracking-tight"
                    cursorClassName="text-blue-500 dark:text-blue-400"
                  />
                </div>
              </div>

              {/* INTRO */}
              <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 font-medium leading-relaxed">
                Hello! I&apos;m a simple CTU student who literally codes for food. I mostly spend my time messing around with{' '}
                <span className="text-gray-900 dark:text-white font-bold">UI/UX prototyping</span>, building clean{' '}
                <span className="text-gray-900 dark:text-white font-bold">frontend interfaces</span>, and mapping out{' '}
                <span className="text-gray-900 dark:text-white font-bold">system architectures and flows</span> — constantly exploring AI tools and desktop automation along the way.
              </p>

              {renderLocationBadge(false)}
              {renderCTAs(false)}
            </div>
          </motion.div>
        ) : (
          /* ===============================================================
             LAYOUT 2: EDITORIAL CENTERPIECE (Poster Layout + Frameless PNG)
             =============================================================== */
          <motion.div
            key="hero-centered"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex flex-col items-center text-center pt-1 sm:pt-2"
          >
            {/* Top Row: Social Pill on Left + Compact Single-Row CTA Buttons Centered */}
            <div className="w-full flex flex-col lg:flex-row items-center lg:justify-between gap-4">
              <div className="shrink-0">
                {renderSocialPill(false)}
              </div>

              <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 lg:mr-14">
                <button
                  onClick={() => navigate('/inquire')}
                  className="cursor-target px-4 sm:px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-[10px] sm:text-[11px] uppercase tracking-widest transition-all flex items-center justify-center gap-1.5 shadow-md shadow-blue-500/20 active:scale-95 group"
                >
                  <FileText size={13} />
                  Request a Proposal
                  <ArrowUpRight
                    size={12}
                    className="opacity-65 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                  />
                </button>

                <button
                  onClick={handleCheckMyWork}
                  className="cursor-target px-4 sm:px-5 py-2.5 rounded-xl bg-white/90 dark:bg-zinc-900/85 border border-gray-300 dark:border-white/20 text-gray-900 dark:text-gray-100 font-bold text-[10px] sm:text-[11px] uppercase tracking-widest transition-all flex items-center justify-center gap-1.5 shadow-sm hover:bg-white dark:hover:bg-zinc-800/90 hover:border-gray-400 dark:hover:border-white/30 active:scale-95 group"
                >
                  <FolderCode size={14} />
                  Check My Work
                  <ArrowUpRight
                    size={12}
                    className="opacity-65 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                  />
                </button>

                <a
                  href="mailto:rexshimura.tech.jp@gmail.com"
                  className="cursor-target px-4 sm:px-5 py-2.5 rounded-xl bg-white/90 dark:bg-zinc-900/85 border border-gray-300 dark:border-white/20 text-gray-900 dark:text-gray-100 font-bold text-[10px] sm:text-[11px] uppercase tracking-widest transition-all flex items-center justify-center gap-1.5 shadow-sm hover:bg-white dark:hover:bg-zinc-800/90 hover:border-gray-400 dark:hover:border-white/30 active:scale-95"
                >
                  <Send size={12} />
                  Say Hi
                </a>
              </div>
            </div>

            {/* Mobile/Tablet Stacked Name & Bio (visible below lg) */}
            <div className="lg:hidden mt-5 space-y-2.5 max-w-md mx-auto">
              <div>
                <h1 className="text-xl sm:text-2xl font-black text-gray-900 dark:text-white tracking-tight leading-tight">
                  <span>John Paul P. Mahilom</span>
                  <BadgeCheck
                    className="inline-block ml-1.5 -mt-0.5 w-4 h-4 sm:w-5 sm:h-5 text-blue-500 fill-blue-500/10 align-middle"
                    strokeWidth={2.5}
                  />
                </h1>
                <div className="flex items-center justify-center gap-1.5 mt-0.5 min-h-6">
                  <Code2 size={14} className="text-blue-500 shrink-0" />
                  <TextType
                    text={[
                      'Full Stack Dev & UI/UX',
                      'Aspiring AI Engineer',
                      'Automation & Systems Architect'
                    ]}
                    typingSpeed={65}
                    deletingSpeed={35}
                    pauseDuration={1200}
                    className="text-xs sm:text-sm font-bold text-blue-500 dark:text-blue-400 tracking-tight"
                    cursorClassName="text-blue-500 dark:text-blue-400"
                  />
                </div>
              </div>
              <p className="text-[11px] sm:text-xs text-gray-600 dark:text-gray-300 font-medium leading-relaxed">
                CTU student crafting{' '}
                <span className="text-gray-900 dark:text-white font-bold">UI/UX prototypes</span>, clean{' '}
                <span className="text-gray-900 dark:text-white font-bold">frontend interfaces</span>, and{' '}
                <span className="text-gray-900 dark:text-white font-bold">AI-powered systems</span> — built to run smoothly and scale.
              </p>
            </div>

            {/* Middle Centerpiece Frameless PNG Portrait anchored flush to bottom + 3D Orbiting Cards */}
            <div className="hero-orbit-stage relative w-full mx-auto mt-4 sm:mt-6 flex items-end justify-center min-h-[300px] sm:min-h-[400px] md:min-h-[470px]">
              {/* 4 Orbiting Glass Cards spinning in 3D around the portrait */}
              {[
                {
                  title: 'UI/UX & Frontend',
                  desc: 'Clean screens & design systems',
                  Icon: Sparkles,
                  delay: '0s'
                },
                {
                  title: 'AI & Systems',
                  desc: 'Smart workflows & integrations',
                  Icon: Cpu,
                  delay: '-4.5s'
                },
                {
                  title: 'Full-Stack Builds',
                  desc: 'End-to-end web & desktop apps',
                  Icon: Layers,
                  delay: '-9s'
                },
                {
                  title: 'Automation',
                  desc: 'Architectures built to scale',
                  Icon: Workflow,
                  delay: '-13.5s'
                }
              ].map((card) => {
                const CardIcon = card.Icon;
                return (
                  <div
                    key={card.title}
                    style={{ animationDelay: card.delay }}
                    className="hero-orbit-card absolute left-1/2 top-[48%] -ml-[78px] sm:-ml-[96px] -mt-[38px] w-[156px] sm:w-[192px] flex items-start gap-2.5 text-left p-3 sm:p-3.5 rounded-2xl border border-gray-200/90 dark:border-white/15 bg-white/95 dark:bg-zinc-900/95 shadow-lg pointer-events-auto select-none"
                  >
                    <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-lg bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0">
                      <CardIcon size={13} />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-[10px] sm:text-xs font-extrabold text-gray-900 dark:text-white leading-tight truncate">
                        {card.title}
                      </h3>
                      <p className="text-[9px] sm:text-[10px] text-gray-500 dark:text-gray-400 leading-snug mt-0.5 line-clamp-2">
                        {card.desc}
                      </p>
                    </div>
                  </div>
                );
              })}

              {/* Frameless Center PNG Portrait — attached flush to the very bottom */}
              <div
                className="relative flex items-end justify-center cursor-pointer group cursor-target"
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
                onClick={onOpenCurious}
                title="Click to check me out!"
              >
                {/* Spinning Sun Aura behind PNG (CSS-animated so it always spins cleanly) */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 sm:w-[380px] sm:h-[380px] md:w-[460px] md:h-[460px] z-[2]"
                >
                  <div
                    className="w-full h-full dark:opacity-45 opacity-25 blur-md will-change-transform animate-sun-spin"
                    style={{
                      background: 'linear-gradient(135deg, var(--color-blue-400), var(--color-blue-600))',
                      maskImage: 'url(/banner/sun.png)',
                      maskSize: 'contain',
                      maskRepeat: 'no-repeat',
                      maskPosition: 'center',
                      WebkitMaskImage: 'url(/banner/sun.png)',
                      WebkitMaskSize: 'contain',
                      WebkitMaskRepeat: 'no-repeat',
                      WebkitMaskPosition: 'center'
                    }}
                  />
                </div>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 sm:w-[380px] sm:h-[380px] md:w-[460px] md:h-[460px] z-[2]"
                >
                  <div
                    className="w-full h-full dark:opacity-75 opacity-60 will-change-transform animate-sun-spin"
                    style={{
                      background: 'linear-gradient(135deg, var(--color-blue-400), var(--color-blue-600))',
                      maskImage: 'url(/banner/sun.png)',
                      maskSize: 'contain',
                      maskRepeat: 'no-repeat',
                      maskPosition: 'center',
                      WebkitMaskImage: 'url(/banner/sun.png)',
                      WebkitMaskSize: 'contain',
                      WebkitMaskRepeat: 'no-repeat',
                      WebkitMaskPosition: 'center'
                    }}
                  />
                </div>

                {/* Standalone Frameless Cutout PNG flush to the bottom */}
                <img
                  src="/id/me.png"
                  alt="John Paul P. Mahilom"
                  onError={(e) => {
                    if (!e.currentTarget.dataset.fallback) {
                      e.currentTarget.dataset.fallback = 'true';
                      e.currentTarget.src = '/id/me.jpg';
                    }
                  }}
                  className="relative z-20 block h-72 sm:h-[380px] md:h-[460px] w-auto object-contain object-bottom select-none drop-shadow-[0_14px_26px_rgba(0,0,0,0.22)] transition-transform duration-500 origin-bottom group-hover:scale-[1.03]"
                />
              </div>

              {/* Bottom-Left Editorial Identity (Desktop) */}
              <div className="hidden lg:flex flex-col items-start text-left gap-1.5 absolute bottom-6 left-0 z-20 max-w-[270px]">
                <h1 className="text-xl xl:text-2xl font-black text-gray-900 dark:text-white tracking-tight leading-tight">
                  <span>John Paul P. Mahilom</span>
                  <BadgeCheck
                    className="inline-block ml-1.5 -mt-0.5 w-4 h-4 xl:w-5 xl:h-5 text-blue-500 fill-blue-500/10 align-middle"
                    strokeWidth={2.5}
                  />
                </h1>
                <div className="flex items-center gap-1.5 min-h-5">
                  <Code2 size={14} className="text-blue-500 shrink-0" />
                  <TextType
                    text={[
                      'Full Stack Dev & UI/UX',
                      'Aspiring AI Engineer',
                      'Automation & Systems Architect'
                    ]}
                    typingSpeed={65}
                    deletingSpeed={35}
                    pauseDuration={1200}
                    className="text-xs font-bold text-blue-500 dark:text-blue-400 tracking-tight"
                    cursorClassName="text-blue-500 dark:text-blue-400"
                  />
                </div>
                <div className="pt-1">
                  {renderLocationBadge(false)}
                </div>
              </div>

              {/* Bottom-Right Editorial Bio (Desktop) */}
              <div className="hidden lg:block absolute bottom-6 right-0 z-20 max-w-[270px] text-right">
                <p className="text-[11px] xl:text-xs text-gray-600 dark:text-gray-300 font-medium leading-relaxed">
                  CTU student crafting{' '}
                  <span className="text-gray-900 dark:text-white font-bold">UI/UX prototypes</span>, clean{' '}
                  <span className="text-gray-900 dark:text-white font-bold">frontend interfaces</span>, and{' '}
                  <span className="text-gray-900 dark:text-white font-bold">AI-powered systems</span> — built to run smoothly and scale.
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
}
