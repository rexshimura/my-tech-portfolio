import React, { useState, useEffect } from 'react';
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from 'motion/react';
import { Briefcase, Tag, Milestone } from 'lucide-react';
import HeroSection from '../sections/Hero-Section';
import AboutSection from '../sections/About-Section';
import ServicesSidePanel from '../sections/Services-SidePanel';
import ExperienceSidePanel from '../sections/Experience-SidePanel';
import useSFX from '../hooks/useSFX';

const ABOUT_TABS = [
  { id: 'offer', label: 'What I Offer', icon: Briefcase },
  { id: 'pricing', label: 'Pricing', icon: Tag },
  { id: 'path', label: 'Path', icon: Milestone }
];

export default function About({ onOpenCurious }) {
  const { playHoverMini } = useSFX();
  const [isLoaded, setIsLoaded] = useState(false);
  const [activeTab, setActiveTab] = useState('offer');

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoaded(true);
    }, 50);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      className={`rigid-page-stack space-y-8 transition-all duration-700 ease-out transform ${
        isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
      }`}
    >
      {/* HERO */}
      <div
        className={`rigid-section-slot transition-all duration-700 delay-100 ease-out transform ${
          isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
        }`}
      >
        <HeroSection onOpenCurious={onOpenCurious} />
      </div>

      {/* TABBED LOWER SECTION: What I Offer | Pricing | Path */}
      <div
        className={`rigid-about-tabs-wrap space-y-4 transition-all duration-700 delay-200 ease-out transform ${
          isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
        }`}
      >
        {/* Tab Bar */}
        <div
          role="tablist"
          aria-label="About details"
          className="rigid-about-tabs-bar grid grid-cols-3 gap-1.5 p-1.5 rounded-2xl border border-gray-200 dark:border-white/10 bg-white/70 dark:bg-zinc-950/60 shadow-sm"
        >
          {ABOUT_TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;

            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  if (playHoverMini) playHoverMini();
                  setActiveTab(tab.id);
                }}
                className={`rigid-about-tab-btn relative cursor-target sfx-bop flex items-center justify-center gap-1.5 sm:gap-2 py-2.5 sm:py-3 px-2 sm:px-5 rounded-xl text-[10px] sm:text-xs font-extrabold uppercase tracking-wider transition-colors duration-200 cursor-pointer ${
                  isActive
                    ? 'text-white'
                    : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100/70 dark:hover:bg-white/5'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="aboutSectionActiveTab"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-xl bg-blue-600 shadow-md shadow-blue-500/20"
                  />
                )}
                <Icon size={14} className="relative z-10 shrink-0" />
                <span className="relative z-10 truncate">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Active Tab Content */}
        <div role="tabpanel" className="rigid-about-tab-content">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            >
              {activeTab === 'offer' && <AboutSection />}
              {activeTab === 'pricing' && <ServicesSidePanel />}
              {activeTab === 'path' && <ExperienceSidePanel />}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
