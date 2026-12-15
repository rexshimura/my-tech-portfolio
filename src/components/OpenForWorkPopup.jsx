import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { X, Mail, ArrowUpRight } from 'lucide-react';

export default function OpenForWorkPopup({ isLoading, activeSection }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [isVisible, setIsVisible] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);

  useEffect(() => {
    if (isLoading || isDismissed) return;

    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 650);

    return () => clearTimeout(timer);
  }, [isLoading, isDismissed]);

  const handleClose = () => {
    setIsVisible(false);
    setTimeout(() => {
      setIsDismissed(true);
    }, 400);
  };

  const handleBookCall = () => {
    handleClose();
    navigate('/inquire');
  };

  if (isDismissed || activeSection === 'inquire' || location.pathname === '/inquire') {
    return null;
  }

  return (
    <div
      role="dialog"
      aria-label="Open for new work"
      className={`fixed bottom-0 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-1.5rem)] max-w-5xl transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        isVisible
          ? 'translate-y-0 opacity-100 pointer-events-auto'
          : 'translate-y-full opacity-0 pointer-events-none'
      }`}
    >
      <div className="relative flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-4 px-3.5 sm:px-6 py-3 rounded-t-2xl rounded-b-none bg-white/95 dark:bg-zinc-900/95 backdrop-blur-xl border border-b-0 border-gray-200 dark:border-white/10 shadow-[0_-10px_40px_rgba(0,0,0,0.1)] dark:shadow-[0_-10px_40px_rgba(0,0,0,0.45)]">
        {/* Top Row (Mobile) / Left Side (Desktop): Status + Short Message + Mobile Close */}
        <div className="flex items-center justify-between sm:justify-start gap-2.5 sm:gap-3 min-w-0">
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            <span className="relative overflow-hidden inline-flex items-center px-2.5 sm:px-3 py-1 rounded-full bg-blue-600 text-white text-[9px] sm:text-[10px] font-extrabold uppercase tracking-wider shrink-0 shadow-[inset_0_1px_0_rgba(255,255,255,0.3)] border border-white/15">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/45 to-transparent animate-pill-shine"
              />
              <span className="relative z-10">Open for Work</span>
            </span>

            <p className="text-[11px] sm:text-[13px] font-medium text-gray-600 dark:text-gray-300 truncate">
              <span className="font-bold text-gray-900 dark:text-white">Need a website or app?</span>{' '}
              <span className="hidden md:inline">Built &amp; maintained directly by me.</span>
            </p>
          </div>

          <button
            type="button"
            onClick={handleClose}
            aria-label="Close popup"
            className="cursor-target sm:hidden shrink-0 w-7 h-7 rounded-lg flex items-center justify-center text-gray-400 hover:text-gray-700 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-white/10 transition-colors"
          >
            <X size={15} />
          </button>
        </div>

        {/* Bottom Row (Mobile: equal 2-col) / Right Side (Desktop): Actions + Close */}
        <div className="grid grid-cols-2 sm:flex sm:items-center gap-2 w-full sm:w-auto shrink-0">
          <a
            href="mailto:rexshimura.tech.jp@gmail.com"
            className="cursor-target inline-flex items-center justify-center gap-1.5 px-3 py-2 sm:py-1.5 rounded-xl border border-gray-200 dark:border-white/15 bg-gray-50 dark:bg-white/5 hover:bg-gray-100 dark:hover:bg-white/10 text-[11px] font-bold text-gray-800 dark:text-gray-200 transition-all active:scale-95"
          >
            <Mail size={12} />
            Email
          </a>

          <button
            type="button"
            onClick={handleBookCall}
            className="cursor-target inline-flex items-center justify-center gap-1 px-3.5 py-2 sm:py-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-[11px] font-bold tracking-wide transition-all shadow-sm shadow-blue-500/20 active:scale-95 group"
          >
            Book a Call
            <ArrowUpRight
              size={12}
              className="opacity-75 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
            />
          </button>

          <button
            type="button"
            onClick={handleClose}
            aria-label="Close popup"
            className="cursor-target hidden sm:flex w-7 h-7 rounded-lg items-center justify-center text-gray-400 hover:text-gray-700 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-white/10 transition-colors"
          >
            <X size={15} />
          </button>
        </div>
      </div>
    </div>
  );
}
