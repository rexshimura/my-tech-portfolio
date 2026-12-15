import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Check, ChevronDown, ChevronLeft, ChevronRight, ArrowUpRight, Layout, Code2, Layers, Server } from 'lucide-react';
import useSFX from '../hooks/useSFX';

const SERVICES = [
  {
    id: 'landing-pages',
    badge: '01 / Web Presence',
    title: 'Custom Landing Pages / Portfolio Website',
    subtitle: 'High-converting, responsive sites tailored to your brand.',
    icon: Layout,
    tiers: [
      { name: 'Starter', price: { PHP: '₱8k – ₱15k', USD: '$150 – $275' }, note: 'Single-page responsive build' },
      { name: 'Standard', price: { PHP: '₱15k – ₱30k', USD: '$275 – $550' }, note: 'Multi-section + animations & contact' },
      { name: 'Pro', price: { PHP: '₱30k – ₱50k', USD: '$550 – $900' }, note: 'Custom motion, SEO & analytics setup' },
    ],
    features: [
      'Responsive mobile-first layout across all screens',
      'Smooth scroll & subtle micro-interactions',
      'SEO-ready structure & fast page load speed',
      'Contact form or direct lead capture setup',
      'Free Vercel deployment setup (client-owned account)',
    ],
    hostingAddon: {
      price: { PHP: '+₱1,500/mo', USD: '+$30/mo' },
      defaultNote: 'Default: Free Vercel hosting (client provides account/domain)',
      addonNote: 'I procure & manage your hosting + monthly maintenance',
    },
  },
  {
    id: 'frontend-dev',
    badge: '02 / UI Engineering',
    title: 'Frontend Development (Figma or Custom)',
    subtitle: 'Pixel-accurate interfaces built from your Figma or from scratch.',
    icon: Code2,
    tiers: [
      { name: 'Starter', price: { PHP: '₱10k – ₱20k', USD: '$180 – $360' }, note: 'Key UI screens or landing sections' },
      { name: 'Standard', price: { PHP: '₱20k – ₱45k', USD: '$360 – $800' }, note: 'Multi-page React / Tailwind frontend' },
      { name: 'Pro', price: { PHP: '₱45k – ₱80k', USD: '$800 – $1,450' }, note: 'Design system + complex state & APIs' },
    ],
    features: [
      'Clean Figma-to-code implementation (React / Tailwind)',
      'Reusable, maintainable component architecture',
      'Dark & light mode with accessible contrast',
      'API integration & smooth state management',
      'Free Vercel deployment setup (client-owned account)',
    ],
    hostingAddon: {
      price: { PHP: '+₱1,500/mo', USD: '+$30/mo' },
      defaultNote: 'Default: Free Vercel hosting (client provides account/domain)',
      addonNote: 'I procure & manage your hosting + monthly maintenance',
    },
  },
  {
    id: 'fullstack-custom',
    badge: '03 / End-to-End',
    title: 'Full-Stack Custom Project (Frontend & Backend)',
    subtitle: 'Complete custom web systems built from database to UI.',
    icon: Layers,
    tiers: [
      { name: 'MVP', price: { PHP: '₱35k – ₱75k', USD: '$650 – $1,350' }, note: 'Core features, auth & database' },
      { name: 'Growth', price: { PHP: '₱75k – ₱150k', USD: '$1,350 – $2,700' }, note: 'Admin dashboard, roles & integrations' },
      { name: 'Enterprise', price: { PHP: '₱150k+', USD: '$2,700+' }, note: 'Custom workflows, AI & scale' },
    ],
    features: [
      'End-to-end UI, REST/API & database schema design',
      'Authentication, user roles & secure data flow',
      'Custom admin dashboard & business workflows',
      'Third-party API, payment or AI automation setup',
      'Free Vercel frontend deploy (client-owned hosting)',
    ],
    hostingAddon: {
      price: { PHP: '+₱2,500/mo', USD: '+$45/mo' },
      defaultNote: 'Default: Free Vercel / client-provided server & database',
      addonNote: 'I procure & manage your hosting, server + monthly maintenance',
    },
  },
];

export default function ServicesSidePanel() {
  const navigate = useNavigate();
  const { playHoverMini } = useSFX();
  const [activeIndex, setActiveIndex] = useState(0);
  const [currency, setCurrency] = useState('PHP');
  const [selectedTiers, setSelectedTiers] = useState({
    'landing-pages': 1,
    'frontend-dev': 1,
    'fullstack-custom': 0,
  });
  const [hostingAddons, setHostingAddons] = useState({
    'landing-pages': false,
    'frontend-dev': false,
    'fullstack-custom': false,
  });
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);

  const dragStartX = useRef(null);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? SERVICES.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === SERVICES.length - 1 ? 0 : prev + 1));
  };

  const handlePointerDown = (e) => {
    dragStartX.current = e.clientX;
  };

  const handlePointerUp = (e) => {
    if (dragStartX.current === null) return;
    const delta = e.clientX - dragStartX.current;
    dragStartX.current = null;
    if (Math.abs(delta) > 45) {
      if (delta < 0) handleNext();
      else handlePrev();
    }
  };

  const handleTierSelect = (serviceId, tierIndex) => {
    if (playHoverMini) playHoverMini();
    setSelectedTiers((prev) => ({ ...prev, [serviceId]: tierIndex }));
  };

  const handleToggleHosting = (serviceId) => {
    if (playHoverMini) playHoverMini();
    setHostingAddons((prev) => ({ ...prev, [serviceId]: !prev[serviceId] }));
  };

  return (
    <div className="rigid-panel rigid-about-services flex flex-col p-8 rounded-3xl border border-gray-200 dark:border-white/10 bg-white/40 dark:bg-zinc-950/20 backdrop-blur-md shadow-sm transition-all duration-300">
      {/* Header */}
      <div className="flex items-start justify-between gap-4 mb-6">
        <div className="flex flex-col gap-1">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white tracking-tight">
            Services &amp; Pricing
          </h2>
          <p className="text-[9px] font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-widest">
            Swipe or select a tier to explore
          </p>
        </div>

        {/* Currency & Carousel Controls */}
        <div className="flex items-center gap-2 shrink-0">
          <div
            role="group"
            aria-label="Currency selector"
            className="inline-flex items-center p-0.5 rounded-xl bg-gray-100/90 dark:bg-white/5 border border-gray-200/80 dark:border-white/10"
          >
            {['PHP', 'USD'].map((code) => {
              const isSelected = currency === code;
              return (
                <button
                  key={code}
                  type="button"
                  onClick={() => {
                    if (playHoverMini) playHoverMini();
                    setCurrency(code);
                  }}
                  aria-label={`Show prices in ${code}`}
                  className={`cursor-target h-7 px-2.5 rounded-[10px] text-[11px] font-bold transition-all active:scale-95 ${
                    isSelected
                      ? 'bg-blue-600 text-white shadow-sm'
                      : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                  }`}
                >
                  {code === 'PHP' ? '₱' : '$'}
                </button>
              );
            })}
          </div>

          <div className="inline-flex items-center p-0.5 rounded-xl bg-gray-100/90 dark:bg-white/5 border border-gray-200/80 dark:border-white/10">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous service"
              className="cursor-target w-7 h-7 rounded-[10px] text-gray-600 dark:text-gray-300 hover:bg-white dark:hover:bg-white/10 hover:text-gray-900 dark:hover:text-white flex items-center justify-center transition-all active:scale-95"
            >
              <ChevronLeft size={15} />
            </button>
            <span className="text-[11px] font-bold text-gray-500 dark:text-gray-400 px-2 select-none tabular-nums">
              {activeIndex + 1}/{SERVICES.length}
            </span>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next service"
              className="cursor-target w-7 h-7 rounded-[10px] text-gray-600 dark:text-gray-300 hover:bg-white dark:hover:bg-white/10 hover:text-gray-900 dark:hover:text-white flex items-center justify-center transition-all active:scale-95"
            >
              <ChevronRight size={15} />
            </button>
          </div>
        </div>
      </div>

      {/* Swipeable Viewport */}
      <div
        className="overflow-hidden touch-pan-y select-none"
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
      >
        <div
          className="flex transition-transform duration-500 ease-out"
          style={{ transform: `translateX(-${activeIndex * 100}%)` }}
        >
          {SERVICES.map((service) => {
            const ServiceIcon = service.icon;
            const tierIdx = selectedTiers[service.id] ?? 0;
            const activeTier = service.tiers[tierIdx];
            const isHostingAdded = !!hostingAddons[service.id];

            return (
              <div key={service.id} className="w-full shrink-0 pr-0.5">
                <div className="p-5 sm:p-6 rounded-2xl border border-gray-200/80 dark:border-white/10 bg-white/60 dark:bg-white/[0.03] flex flex-col gap-5">
                  {/* Card Top: Badge & Title */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1.5">
                      <span className="block text-[9px] font-extrabold uppercase tracking-widest text-blue-600 dark:text-blue-400">
                        {service.badge}
                      </span>
                      <h3 className="text-base sm:text-lg font-bold text-gray-900 dark:text-white leading-snug">
                        {service.title}
                      </h3>
                      <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
                        {service.subtitle}
                      </p>
                    </div>
                    <div className="w-9 h-9 rounded-xl bg-blue-600/10 dark:bg-blue-500/15 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0 border border-blue-500/20">
                      <ServiceIcon size={17} />
                    </div>
                  </div>

                  {/* Price Range Tier Selection */}
                  <div className="p-3.5 rounded-xl bg-gray-50/90 dark:bg-zinc-900/60 border border-gray-200/70 dark:border-white/[0.06] space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5">
                        {service.tiers.map((tier, idx) => {
                          const isSelected = idx === tierIdx;
                          return (
                            <button
                              key={tier.name}
                              type="button"
                              onClick={() => handleTierSelect(service.id, idx)}
                              className={`cursor-target px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-all ${
                                isSelected
                                  ? 'bg-blue-600 text-white shadow-sm shadow-blue-500/20'
                                  : 'bg-white dark:bg-white/5 text-gray-600 dark:text-gray-400 border border-gray-200 dark:border-white/10 hover:text-gray-900 dark:hover:text-white'
                              }`}
                            >
                              {tier.name}
                            </button>
                          );
                        })}
                      </div>
                      <span className="font-sans text-lg sm:text-xl font-extrabold tracking-tight text-gray-900 dark:text-white">
                        {activeTier.price[currency]}
                        {isHostingAdded && (
                          <span className="ml-1.5 text-xs font-bold text-blue-600 dark:text-blue-400">
                            {service.hostingAddon.price[currency]}
                          </span>
                        )}
                      </span>
                    </div>
                    <p className="text-[11px] font-medium text-gray-500 dark:text-gray-400">
                      {activeTier.note}
                    </p>
                  </div>

                  {/* Expandable Features & Hosting Add-On */}
                  <div className="rounded-xl border border-gray-200/80 dark:border-white/10 bg-gray-50/60 dark:bg-white/[0.02] overflow-hidden">
                    <button
                      type="button"
                      onClick={() => {
                        if (playHoverMini) playHoverMini();
                        setIsDetailsOpen((prev) => !prev);
                      }}
                      className="cursor-target w-full flex items-center justify-between gap-2 px-3.5 py-2.5 text-left hover:bg-blue-500/5 dark:hover:bg-blue-500/10 transition-colors cursor-pointer"
                    >
                      <span className="text-[11px] font-bold uppercase tracking-wider text-gray-700 dark:text-gray-200">
                        What&apos;s Included ({service.features.length}) &amp; Hosting Add-On
                      </span>
                      <ChevronDown
                        size={15}
                        className={`text-gray-400 transition-transform duration-300 ${isDetailsOpen ? 'rotate-180 text-blue-500' : ''}`}
                      />
                    </button>

                    <div
                      className={`grid transition-all duration-300 ease-in-out ${
                        isDetailsOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="px-3.5 pb-3.5 pt-2.5 space-y-3 border-t border-gray-200/60 dark:border-white/5">
                          {/* Checkmarks */}
                          <ul className="space-y-2">
                            {service.features.map((feat, fIdx) => (
                              <li
                                key={fIdx}
                                className="flex items-start gap-2.5 text-xs text-gray-700 dark:text-gray-300"
                              >
                                <span className="mt-0.5 w-4 h-4 rounded-full bg-blue-600/15 dark:bg-blue-500/20 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0">
                                  <Check size={10} strokeWidth={3} />
                                </span>
                                <span className="leading-snug font-medium">{feat}</span>
                              </li>
                            ))}
                          </ul>

                          {/* Deployment & Hosting Add-On */}
                          <button
                            type="button"
                            onClick={() => handleToggleHosting(service.id)}
                            className={`cursor-target w-full text-left p-3 rounded-xl border transition-all flex items-center justify-between gap-3 ${
                              isHostingAdded
                                ? 'border-blue-500/40 bg-blue-500/10 dark:bg-blue-500/15'
                                : 'border-gray-200/80 dark:border-white/10 bg-white/80 dark:bg-white/[0.02] hover:border-blue-500/30'
                            }`}
                          >
                            <div className="flex items-start gap-2.5 min-w-0">
                              <span
                                className={`mt-0.5 w-4 h-4 rounded flex items-center justify-center shrink-0 border transition-colors ${
                                  isHostingAdded
                                    ? 'bg-blue-600 border-blue-600 text-white'
                                    : 'border-gray-300 dark:border-white/20 bg-white dark:bg-zinc-900'
                                }`}
                              >
                                {isHostingAdded ? <Check size={10} strokeWidth={3} /> : <Server size={9} className="text-gray-400" />}
                              </span>
                              <div className="min-w-0">
                                <div className="text-[11px] font-bold text-gray-900 dark:text-white flex items-center gap-1.5">
                                  Managed Hosting &amp; Maintenance Add-On
                                </div>
                                <p className="text-[10px] text-gray-500 dark:text-gray-400 leading-snug mt-0.5">
                                  {isHostingAdded
                                    ? service.hostingAddon.addonNote
                                    : service.hostingAddon.defaultNote}
                                </p>
                              </div>
                            </div>
                            <span className="font-sans text-xs font-bold text-blue-600 dark:text-blue-400 shrink-0">
                              {service.hostingAddon.price[currency]}
                            </span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Card Footer Action */}
                  <div className="pt-1 flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => navigate('/inquire')}
                      className="cursor-target inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-[11px] font-bold uppercase tracking-wider transition-all shadow-md shadow-blue-500/15 active:scale-95 group"
                    >
                      Get a Quote
                      <ArrowUpRight
                        size={13}
                        className="opacity-75 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                      />
                    </button>
                    <span className="text-[10px] font-medium text-gray-400 dark:text-gray-500">
                      Swipe for more →
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Pagination Dots */}
      <div className="flex items-center justify-center gap-2 mt-4">
        {SERVICES.map((service, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={service.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`View ${service.title}`}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                isActive
                  ? 'w-6 bg-blue-600 dark:bg-blue-500'
                  : 'w-1.5 bg-gray-300 dark:bg-white/15 hover:bg-gray-400 dark:hover:bg-white/30'
              }`}
            />
          );
        })}
      </div>
    </div>
  );
}
