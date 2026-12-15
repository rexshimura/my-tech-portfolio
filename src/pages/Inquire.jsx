import React, { useState, useMemo } from 'react';
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from 'motion/react';
import {
  Mail,
  Phone,
  FileText,
  ArrowUpRight,
  ArrowRight,
  MapPin,
  Linkedin,
  CheckCircle2,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import GlideSelect from '../components/GlideSelect';

const NEED_OPTIONS = [
  'Web Platform',
  'Mobile / Desktop App',
  'AI & Automation',
  'Booking / Clinic / ERP',
  'Chrome Extension',
  'Company Website',
  'Other'
];

const BUDGET_OPTIONS = [
  'Under ₱30k',
  '₱30k – ₱75k',
  '₱75k – ₱150k',
  '₱150k – ₱200k',
  'Over ₱200k',
  'Not sure yet'
];

const DEADLINE_OPTIONS = [
  'ASAP (2–3 weeks)',
  '1–2 months',
  '3+ months',
  'Flexible'
];

const CALL_TIMES = [
  '10:00 AM',
  '11:00 AM',
  '1:00 PM',
  '2:00 PM',
  '3:00 PM',
  '4:00 PM',
  '5:00 PM'
];

const WEEKDAYS = ['MO', 'TU', 'WE', 'TH', 'FR', 'SA', 'SU'];

const formatShortDate = (date) =>
  date.toLocaleDateString('en-GB', {
    weekday: 'short',
    day: 'numeric',
    month: 'short'
  });

const isSameDay = (a, b) =>
  a &&
  b &&
  a.getFullYear() === b.getFullYear() &&
  a.getMonth() === b.getMonth() &&
  a.getDate() === b.getDate();

export default function Inquire() {
  const [mode, setMode] = useState('inquiry'); // 'call' | 'inquiry'
  const [business, setBusiness] = useState('');
  const [need, setNeed] = useState('');
  const [budget, setBudget] = useState('');
  const [deadline, setDeadline] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  // Book a call state
  const today = useMemo(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), now.getDate());
  }, []);
  const initialSelectable = useMemo(() => {
    const d = new Date(today);
    if (d.getDay() === 0) d.setDate(d.getDate() + 1); // Skip Sunday
    return d;
  }, [today]);

  const [viewMonth, setViewMonth] = useState(
    () => new Date(initialSelectable.getFullYear(), initialSelectable.getMonth(), 1)
  );
  const [selectedDate, setSelectedDate] = useState(initialSelectable);
  const [selectedTime, setSelectedTime] = useState('');
  const [callPhone, setCallPhone] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const calendarCells = useMemo(() => {
    const year = viewMonth.getFullYear();
    const month = viewMonth.getMonth();
    const firstDayIndex = (new Date(year, month, 1).getDay() + 6) % 7; // Monday = 0
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const cells = Array.from({ length: firstDayIndex }, () => null);
    for (let day = 1; day <= daysInMonth; day++) {
      cells.push(new Date(year, month, day));
    }
    return cells;
  }, [viewMonth]);

  const isDark = document.documentElement.classList.contains('dark');
  const selectColors = isDark
    ? {
        surfaceColor: '#18181b',
        highlightColor: '#27272a',
        textColor: '#f4f4f5',
        accentColor: 'var(--color-blue-400)'
      }
    : {
        surfaceColor: '#f9fafb',
        highlightColor: '#f3f4f6',
        textColor: '#111827',
        accentColor: 'var(--color-blue-600)'
      };

  const handleInquirySubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Project Proposal Inquiry from ${name || business || 'Client'}`);
    const body = encodeURIComponent(
      [
        `Name: ${name || 'N/A'}`,
        `Email: ${email || 'N/A'}`,
        `Business: ${business || 'N/A'}`,
        `What I Need: ${need || 'N/A'}`,
        `Budget Range: ${budget || 'N/A'}`,
        `Deadline: ${deadline || 'N/A'}`
      ].join('\n')
    );
    window.location.href = `mailto:rexshimura.tech.jp@gmail.com?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  const handleCallSubmit = (e) => {
    e.preventDefault();
    if (!selectedDate || !selectedTime) return;
    const dateStr = formatShortDate(selectedDate);
    const subject = encodeURIComponent(`15-Min Call Booking: ${dateStr} at ${selectedTime}`);
    const body = encodeURIComponent(
      [
        `Name: ${name || 'N/A'}`,
        `Phone Number: ${callPhone || 'N/A'}`,
        `Email: ${email || 'N/A'}`,
        `Date: ${dateStr}`,
        `Time: ${selectedTime} (Philippine Time)`
      ].join('\n')
    );
    window.location.href = `mailto:rexshimura.tech.jp@gmail.com?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <section className="rigid-panel relative overflow-hidden rounded-[40px] border border-gray-200 dark:border-white/10 bg-white/80 dark:bg-zinc-950/50 backdrop-blur-xl p-8 md:p-14 shadow-xl transition-all duration-300 animate-in fade-in slide-in-from-bottom-4">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">

        {/* LEFT COLUMN */}
        <div className="lg:col-span-5 space-y-6">
          <div className="inline-flex items-center gap-2 text-[11px] font-black uppercase tracking-[0.2em] text-gray-500 dark:text-gray-400">
            <span>Contact</span>
            <span className="text-blue-500 dark:text-blue-400">/</span>
            <span className="text-gray-900 dark:text-white">Available for new projects</span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-black tracking-tight leading-[1.05] text-gray-900 dark:text-white">
            Let&apos;s talk about{' '}
            <span
              className="block text-transparent"
              style={{
                WebkitTextStroke: '1.5px var(--color-blue-500)'
              }}
            >
              your project.
            </span>
          </h1>

          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 font-medium leading-relaxed max-w-md">
            Book a call and I will reach out at that time, or answer four questions and I will reply within a working day.
          </p>

          {/* Email Box */}
          <a
            href="mailto:rexshimura.tech.jp@gmail.com"
            className="cursor-target flex items-center justify-between gap-4 p-4 rounded-2xl border border-gray-200 dark:border-white/10 bg-gray-50/80 dark:bg-white/[0.03] hover:border-blue-500/40 transition-all group"
          >
            <div className="flex items-center gap-3.5 min-w-0">
              <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center shrink-0">
                <Mail size={16} />
              </div>
              <div className="min-w-0">
                <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 dark:text-gray-500">
                  Email
                </p>
                <p className="text-xs sm:text-sm font-bold text-gray-900 dark:text-white truncate">
                  rexshimura.tech.jp@gmail.com
                </p>
              </div>
            </div>
            <ArrowUpRight
              size={16}
              className="text-gray-400 group-hover:text-blue-500 dark:group-hover:text-blue-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0"
            />
          </a>

          {/* Social Pills */}
          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href="https://github.com/rexshimura"
              target="_blank"
              rel="noopener noreferrer"
              className="cursor-target inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-gray-200 dark:border-white/10 bg-gray-50/80 dark:bg-white/[0.03] hover:border-blue-500/40 text-xs font-bold text-gray-800 dark:text-gray-200 transition-all"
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
              GitHub
            </a>

            <a
              href="https://www.linkedin.com/in/john-paul-mahilom-2557b7397/"
              target="_blank"
              rel="noopener noreferrer"
              className="cursor-target inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-gray-200 dark:border-white/10 bg-gray-50/80 dark:bg-white/[0.03] hover:border-blue-500/40 text-xs font-bold text-gray-800 dark:text-gray-200 transition-all"
            >
              <Linkedin size={14} strokeWidth={2.5} />
              LinkedIn
            </a>
          </div>

          {/* Location */}
          <div className="flex items-center gap-2 text-xs font-semibold text-gray-500 dark:text-gray-400 pt-1">
            <MapPin size={14} className="text-blue-500 dark:text-blue-400 shrink-0" />
            <span>Cebu, Philippines • Remote-friendly worldwide</span>
          </div>
        </div>

        {/* RIGHT COLUMN: FORM CARD */}
        <motion.div
          layout
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7 rounded-3xl border border-gray-200 dark:border-white/10 bg-white dark:bg-zinc-900/80 p-5 sm:p-7 shadow-lg"
        >

          {/* Mode Switcher */}
          <div className="grid grid-cols-2 gap-2 p-1.5 rounded-2xl bg-gray-100 dark:bg-zinc-950/70 border border-gray-200/70 dark:border-white/5 mb-6">
            <button
              type="button"
              onClick={() => {
                setMode('call');
                setSubmitted(false);
              }}
              className={`relative cursor-target flex items-center gap-3 p-2.5 sm:p-3 rounded-xl text-left transition-opacity ${
                mode === 'call' ? 'opacity-100' : 'opacity-70 hover:opacity-100'
              }`}
            >
              {mode === 'call' && (
                <motion.div
                  layoutId="inquireTabPill"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  className="absolute inset-0 rounded-xl bg-white dark:bg-zinc-900 shadow-sm border border-gray-200/80 dark:border-white/10"
                />
              )}
              <div
                className={`relative z-10 w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                  mode === 'call'
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-200 dark:bg-zinc-800 text-gray-600 dark:text-gray-400'
                }`}
              >
                <Phone size={15} />
              </div>
              <div className="relative z-10 min-w-0">
                <p className="text-xs font-bold text-gray-900 dark:text-white leading-tight">
                  Book a call
                </p>
                <p className="text-[10px] text-gray-500 dark:text-gray-400 truncate">
                  15 minutes, free
                </p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => {
                setMode('inquiry');
                setSubmitted(false);
              }}
              className={`relative cursor-target flex items-center gap-3 p-2.5 sm:p-3 rounded-xl text-left transition-opacity ${
                mode === 'inquiry' ? 'opacity-100' : 'opacity-70 hover:opacity-100'
              }`}
            >
              {mode === 'inquiry' && (
                <motion.div
                  layoutId="inquireTabPill"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  className="absolute inset-0 rounded-xl bg-white dark:bg-zinc-900 shadow-sm border border-gray-200/80 dark:border-white/10"
                />
              )}
              <div
                className={`relative z-10 w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                  mode === 'inquiry'
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-200 dark:bg-zinc-800 text-gray-600 dark:text-gray-400'
                }`}
              >
                <FileText size={15} />
              </div>
              <div className="relative z-10 min-w-0">
                <p className="text-xs font-bold text-gray-900 dark:text-white leading-tight">
                  Send an inquiry
                </p>
                <p className="text-[10px] text-gray-500 dark:text-gray-400 truncate">
                  Four questions
                </p>
              </div>
            </button>
          </div>

          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={submitted ? 'submitted' : mode}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            >

          {submitted ? (
            <div className="py-12 text-center space-y-3">
              <CheckCircle2 size={36} className="mx-auto text-blue-500 dark:text-blue-400" />
              <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                Ready to send in your mail app!
              </h3>
              <p className="text-xs text-gray-500 dark:text-gray-400 max-w-sm mx-auto">
                Your pre-filled details have been prepared for <span className="font-semibold text-gray-700 dark:text-gray-200">rexshimura.tech.jp@gmail.com</span>. I reply within a working day.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="cursor-target mt-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold uppercase tracking-wider transition-all"
              >
                Edit Details
              </button>
            </div>
          ) : mode === 'inquiry' ? (
            <form onSubmit={handleInquirySubmit} className="space-y-4">
              <p className="text-xs text-gray-600 dark:text-gray-400">
                <strong className="text-gray-900 dark:text-white">Four questions,</strong> enough for me to come back with a first estimate.
              </p>

              {/* 1. Your business */}
              <div>
                <label className="flex items-center gap-2 text-xs font-bold text-gray-900 dark:text-white mb-1.5">
                  <span className="w-4 h-4 rounded-full bg-blue-600 text-white text-[10px] flex items-center justify-center font-black">
                    1
                  </span>
                  Your business
                </label>
                <input
                  type="text"
                  required
                  value={business}
                  onChange={(e) => setBusiness(e.target.value)}
                  placeholder="Name and what it does"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-zinc-950/60 text-xs sm:text-sm text-gray-900 dark:text-white placeholder:text-gray-400 focus:outline-none focus:border-blue-500 transition-colors"
                />
              </div>

              {/* 2 & 3. What you need + Budget range */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="flex items-center gap-2 text-xs font-bold text-gray-900 dark:text-white mb-1.5">
                    <span className="w-4 h-4 rounded-full bg-blue-600 text-white text-[10px] flex items-center justify-center font-black">
                      2
                    </span>
                    What you need
                  </label>
                  <GlideSelect
                    options={NEED_OPTIONS}
                    value={need}
                    onChange={(val) => setNeed(val)}
                    placeholder="Choose one"
                    size="lg"
                    menuWidth={240}
                    ariaLabel="What you need"
                    {...selectColors}
                  />
                </div>

                <div>
                  <label className="flex items-center gap-2 text-xs font-bold text-gray-900 dark:text-white mb-1.5">
                    <span className="w-4 h-4 rounded-full bg-blue-600 text-white text-[10px] flex items-center justify-center font-black">
                      3
                    </span>
                    Budget range
                  </label>
                  <GlideSelect
                    options={BUDGET_OPTIONS}
                    value={budget}
                    onChange={(val) => setBudget(val)}
                    placeholder="Choose one"
                    size="lg"
                    menuWidth={220}
                    ariaLabel="Budget range"
                    {...selectColors}
                  />
                </div>
              </div>

              {/* 4. Deadline */}
              <div>
                <label className="flex items-center gap-2 text-xs font-bold text-gray-900 dark:text-white mb-1.5">
                  <span className="w-4 h-4 rounded-full bg-blue-600 text-white text-[10px] flex items-center justify-center font-black">
                    4
                  </span>
                  Deadline
                </label>
                <GlideSelect
                  options={DEADLINE_OPTIONS}
                  value={deadline}
                  onChange={(val) => setDeadline(val)}
                  placeholder="Choose one"
                  size="lg"
                  menuWidth={260}
                  ariaLabel="Deadline"
                  {...selectColors}
                />
              </div>

              {/* Your name & Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                <div>
                  <label className="block text-xs font-bold text-gray-900 dark:text-white mb-1.5">
                    Your name
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Juan Dela Cruz"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-zinc-950/60 text-xs sm:text-sm text-gray-900 dark:text-white placeholder:text-gray-400 focus:outline-none focus:border-blue-500 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-900 dark:text-white mb-1.5">
                    Email
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-zinc-950/60 text-xs sm:text-sm text-gray-900 dark:text-white placeholder:text-gray-400 focus:outline-none focus:border-blue-500 transition-colors"
                  />
                </div>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-3">
                <p className="text-[11px] text-gray-500 dark:text-gray-400">
                  I reply by email within a working day.
                </p>
                <button
                  type="submit"
                  className="cursor-target inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold tracking-wide transition-all shadow-lg shadow-blue-500/20 active:scale-95"
                >
                  <span>Send inquiry</span>
                  <ArrowRight size={14} />
                </button>
              </div>
            </form>
          ) : (
            <form onSubmit={handleCallSubmit} className="space-y-5">
              <p className="text-xs text-gray-600 dark:text-gray-400">
                <strong className="text-gray-900 dark:text-white">Monday to Saturday,</strong> Philippine time. Pick a day, then a time, and I will phone you.
              </p>

              {/* Calendar + Times Grid */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
                {/* Calendar */}
                <div className="md:col-span-7">
                  <div className="flex items-center justify-between mb-4">
                    <button
                      type="button"
                      onClick={() =>
                        setViewMonth(
                          (prev) => new Date(prev.getFullYear(), prev.getMonth() - 1, 1)
                        )
                      }
                      aria-label="Previous month"
                      className="cursor-target w-7 h-7 rounded-full border border-gray-200 dark:border-white/10 flex items-center justify-center text-gray-500 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-white/5 transition-colors"
                    >
                      <ChevronLeft size={14} />
                    </button>

                    <span className="text-xs font-bold text-gray-900 dark:text-white tracking-wide">
                      {viewMonth.toLocaleDateString('en-US', {
                        month: 'long',
                        year: 'numeric'
                      })}
                    </span>

                    <button
                      type="button"
                      onClick={() =>
                        setViewMonth(
                          (prev) => new Date(prev.getFullYear(), prev.getMonth() + 1, 1)
                        )
                      }
                      aria-label="Next month"
                      className="cursor-target w-7 h-7 rounded-full border border-gray-200 dark:border-white/10 flex items-center justify-center text-gray-500 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-white/5 transition-colors"
                    >
                      <ChevronRight size={14} />
                    </button>
                  </div>

                  {/* Weekday Labels */}
                  <div className="grid grid-cols-7 gap-1 text-center mb-2">
                    {WEEKDAYS.map((day) => (
                      <span
                        key={day}
                        className="text-[10px] font-bold uppercase tracking-wider text-gray-400 dark:text-gray-500"
                      >
                        {day}
                      </span>
                    ))}
                  </div>

                  {/* Calendar Days */}
                  <div className="grid grid-cols-7 gap-1 text-center">
                    {calendarCells.map((dateObj, idx) => {
                      if (!dateObj) {
                        return <span key={`empty-${idx}`} className="h-8" />;
                      }
                      const isSunday = dateObj.getDay() === 0;
                      const isPast = dateObj < today;
                      const isDisabled = isSunday || isPast;
                      const isSelected = isSameDay(dateObj, selectedDate);

                      return (
                        <button
                          key={dateObj.toISOString()}
                          type="button"
                          disabled={isDisabled}
                          onClick={() => setSelectedDate(dateObj)}
                          className={`mx-auto w-8 h-8 rounded-full text-xs font-semibold flex items-center justify-center transition-all ${
                            isDisabled
                              ? 'text-gray-300 dark:text-zinc-700 cursor-not-allowed'
                              : isSelected
                                ? 'bg-blue-600 text-white font-bold shadow-sm'
                                : 'text-gray-800 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-white/10 cursor-pointer'
                          }`}
                        >
                          {dateObj.getDate()}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Times Column */}
                <div className="md:col-span-5 md:border-l border-gray-200 dark:border-white/10 md:pl-5">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 dark:text-gray-500">
                    Times
                  </p>
                  <p className="text-xs font-bold text-gray-900 dark:text-white mt-0.5 mb-3">
                    {selectedDate ? formatShortDate(selectedDate) : 'Select a day'}
                  </p>

                  <div className="space-y-1.5">
                    {CALL_TIMES.map((time) => {
                      const isActiveTime = selectedTime === time;
                      return (
                        <button
                          key={time}
                          type="button"
                          onClick={() => setSelectedTime(time)}
                          className={`w-full py-2 px-3 rounded-xl border text-xs font-semibold transition-all cursor-pointer ${
                            isActiveTime
                              ? 'border-blue-500 bg-blue-500/10 text-blue-600 dark:text-blue-400 font-bold'
                              : 'border-gray-200 dark:border-white/10 text-gray-700 dark:text-gray-300 hover:border-blue-500/40'
                          }`}
                        >
                          {time}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* 3-Column Contact Inputs */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-3 border-t border-gray-200/80 dark:border-white/10">
                <div>
                  <label className="block text-[11px] font-bold text-gray-900 dark:text-white mb-1.5">
                    Your name
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-zinc-950/60 text-xs text-gray-900 dark:text-white focus:outline-none focus:border-blue-500 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-gray-900 dark:text-white mb-1.5">
                    Phone number to call
                  </label>
                  <input
                    type="tel"
                    required
                    value={callPhone}
                    onChange={(e) => setCallPhone(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-zinc-950/60 text-xs text-gray-900 dark:text-white focus:outline-none focus:border-blue-500 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-gray-900 dark:text-white mb-1.5">
                    Email
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-zinc-950/60 text-xs text-gray-900 dark:text-white focus:outline-none focus:border-blue-500 transition-colors"
                  />
                </div>
              </div>

              {/* Footer */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
                <p className="text-[11px] text-gray-500 dark:text-gray-400">
                  {selectedTime
                    ? `${formatShortDate(selectedDate)} at ${selectedTime} PHT`
                    : 'Now choose a time.'}
                </p>
                <button
                  type="submit"
                  disabled={!selectedTime}
                  className="cursor-target inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-blue-600 hover:bg-blue-500 disabled:opacity-50 disabled:pointer-events-none text-white text-xs font-bold tracking-wide transition-all shadow-lg shadow-blue-500/20 active:scale-95"
                >
                  <span>Book this call</span>
                  <ArrowRight size={14} />
                </button>
              </div>
            </form>
          )}
            </motion.div>
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}
