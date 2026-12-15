import React, { useState, useEffect, useCallback, useRef, lazy, Suspense } from 'react';
import {
  useLocation,
  useNavigate
} from 'react-router-dom';

// --- Components & Utilities ---
import Loader from './components/Loader';
import Navbar from './components/Navbar';
import ShapeGrid from './components/ShapeGrid';
import GradientASCII from './components/GradientASCII';
import TargetCursor from './components/TargetCursor';
import Cursor from './components/Cursor';
import SFXManager from './components/SFXManager';
import Curious from './components/Curious';
import OpenForWorkPopup from './components/OpenForWorkPopup';
import ScrollToTop from './components/ScrollToTop';

// --- Lazy-Loaded Pages (Code Splitting) ---
const About = lazy(() => import('./pages/About'));
const TechStack = lazy(() => import('./pages/TechStack'));
const Projects = lazy(() => import('./pages/Projects'));
const Certificates = lazy(() => import('./pages/Certificates'));
const Gallery = lazy(() => import('./pages/Gallery'));
const Inquire = lazy(() => import('./pages/Inquire'));
const NotFound = lazy(() => import('./pages/NotFound'));

// --- Sections ---
import FooterSection from './sections/Footer-Section';

// --- Constants ---
import { DEFAULT_PALETTE, getPaletteConfig } from './constants/palettes';

const PROJECT_CATEGORIES = [
  'Websites',
  'Integrated AI',
  'Desktop',
  'Mobile',
  'Extensions',
  'IoT',
  'Games'
];

const SECTION_ROUTE_MAP = {
  '/': 'about',
  '/about': 'about',
  '/tech-stack': 'tech-stack',
  '/projects': 'projects',
  '/certificates': 'certificates',
  '/gallery': 'gallery',
  '/inquire': 'inquire'
};

const SECTION_IDS = [
  'about',
  'tech-stack',
  'projects',
  'certificates',
  'gallery',
  'inquire'
];

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [showCurious, setShowCurious] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(PROJECT_CATEGORIES[0]);
  const [activeSection, setActiveSection] = useState('about');

  const location = useLocation();
  const navigate = useNavigate();
  const isProgrammaticScrollRef = useRef(false);
  const scrollLockTimerRef = useRef(null);

  // --- Theme & Palette State ---
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') === 'dark' ? 'dark' : 'light';
  });

  const [palette, setPalette] = useState(() => {
    const saved = localStorage.getItem('palette');
    return getPaletteConfig(saved).id;
  });

  const [layoutMode, setLayoutMode] = useState(() => {
    return localStorage.getItem('layoutMode') === 'rigid' ? 'rigid' : 'seamless';
  });

  const [bgQuality, setBgQuality] = useState(() => {
    const saved = localStorage.getItem('bgQuality');
    return saved === 'normal' || saved === 'high' ? saved : 'low';
  });

  const [targetCursorEnabled, setTargetCursorEnabled] = useState(() => {
    return localStorage.getItem('targetCursorEnabled') === 'true';
  });

  const activePalette = getPaletteConfig(palette);
  const activeAccent = theme === 'dark' ? activePalette.accentDark : activePalette.accentLight;

  useEffect(() => {
    const root = document.documentElement;

    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }

    localStorage.setItem('theme', theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.dataset.palette = palette;
    localStorage.setItem('palette', palette);
  }, [palette]);

  useEffect(() => {
    document.documentElement.dataset.layout = layoutMode;
    localStorage.setItem('layoutMode', layoutMode);
  }, [layoutMode]);

  useEffect(() => {
    localStorage.setItem('bgQuality', bgQuality);
  }, [bgQuality]);

  useEffect(() => {
    localStorage.setItem('targetCursorEnabled', String(targetCursorEnabled));
  }, [targetCursorEnabled]);

  const toggleTheme = () => {
    setTheme((previousTheme) => (previousTheme === 'dark' ? 'light' : 'dark'));
  };

  const toggleLayoutMode = () => {
    setLayoutMode((prev) => (prev === 'rigid' ? 'seamless' : 'rigid'));
  };

  const cycleBgQuality = () => {
    setBgQuality((prev) =>
      prev === 'low' ? 'normal' : prev === 'normal' ? 'high' : 'low'
    );
  };

  const toggleTargetCursor = () => {
    setTargetCursorEnabled((prev) => !prev);
  };

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (
        event.altKey &&
        !event.ctrlKey &&
        !event.metaKey &&
        !event.shiftKey &&
        !event.repeat &&
        (event.code === 'KeyP' || event.key.toLowerCase() === 'p')
      ) {
        event.preventDefault();
        toggleTheme();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const validRoutes = Object.keys(SECTION_ROUTE_MAP);

  const isValidRoute = validRoutes.includes(location.pathname);

  const scrollToPageSection = useCallback((sectionId, updateUrl = true) => {
    const target = document.getElementById(`section-${sectionId}`);
    setActiveSection(sectionId);

    if (updateUrl) {
      const nextPath = `/${sectionId}`;
      if (location.pathname !== nextPath) {
        navigate(nextPath, { replace: true });
      }
    }

    if (!target) return;

    isProgrammaticScrollRef.current = true;
    if (scrollLockTimerRef.current) clearTimeout(scrollLockTimerRef.current);
    scrollLockTimerRef.current = setTimeout(() => {
      isProgrammaticScrollRef.current = false;
    }, 900);

    target.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });
  }, [location.pathname, navigate]);

  // Scroll to matching section when route changes via CTA buttons (e.g. navigate('/projects'), navigate('/inquire'))
  useEffect(() => {
    const mapped = SECTION_ROUTE_MAP[location.pathname];
    if (!mapped) return;
    setActiveSection(mapped);

    const timer = setTimeout(() => {
      const target = document.getElementById(`section-${mapped}`);
      if (target && !isProgrammaticScrollRef.current) {
        if (mapped === 'about' && window.scrollY < 40) return;
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 80);

    return () => clearTimeout(timer);
  }, [location.pathname]);

  // Scroll-spy: update active navbar stepper tab as user scrolls
  useEffect(() => {
    if (!isValidRoute) return undefined;

    let rafId = 0;
    const updateActiveOnScroll = () => {
      rafId = 0;
      if (isProgrammaticScrollRef.current) return;

      const triggerY = Math.min(220, window.innerHeight * 0.35);
      let current = SECTION_IDS[0];

      for (const id of SECTION_IDS) {
        const el = document.getElementById(`section-${id}`);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= triggerY) {
          current = id;
        }
      }

      // Snap to last section when scrolled near the bottom of the page
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 80) {
        current = SECTION_IDS[SECTION_IDS.length - 1];
      }

      setActiveSection(current);
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(updateActiveOnScroll);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [isValidRoute]);

  return (
    <div className="min-h-screen overflow-x-clip bg-gray-50 dark:bg-zinc-950 text-gray-900 dark:text-gray-100 font-sans selection:bg-blue-500/30 relative transition-colors duration-500">
      
      {/* INITIAL LOADER */}
      {isLoading && isValidRoute && (
        <Loader onComplete={() => setIsLoading(false)} />
      )}

      {/* AUTOMATIC SFX CONTROLLER */}
      <SFXManager />

      {/* FLOATING SCROLL TO TOP BUTTON */}
      {isValidRoute && <ScrollToTop />}

      {/* CUSTOM CURSORS */}
      {isValidRoute && (
        <>
          <Cursor theme={theme} />
          {targetCursorEnabled && (
            <TargetCursor
              targetSelector="button:not([data-no-target-cursor]), a, .cursor-target"
              cursorColor="#9ca3af"
              cursorColorOnTarget={activeAccent}
              spinDuration={2}
              hideDefaultCursor={false}
            />
          )}
        </>
      )}

      {/* DYNAMIC BACKGROUND (Low = off/static, Normal = 30fps, High = 60fps) */}
      {isValidRoute && bgQuality !== 'low' && (
        <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden opacity-40 dark:opacity-60 transition-opacity duration-700">
          {theme === 'dark' ? (
            <ShapeGrid
              shape="square"
              direction="diagonal"
              speed={bgQuality === 'high' ? 0.55 : 0.35}
              fps={bgQuality === 'high' ? 60 : 30}
              borderColor="rgba(255, 255, 255, 0.12)"
              hoverFillColor={activePalette.gridHover}
            />
          ) : (
            <GradientASCII
              colors={activePalette.asciiColors}
              shape="horizon"
              speed={bgQuality === 'high' ? 1 : 0.7}
              dpr={bgQuality === 'high' ? Math.min(window.devicePixelRatio || 1, 2) : 1}
              fps={bgQuality === 'high' ? 60 : 30}
              lightMode={true}
              gradientOpacity={0.85}
              glyphOpacity={0.85}
            />
          )}
        </div>
      )}

      {/* MAIN CONTENT */}
      <div className="app-shell relative z-10 w-full max-w-[1320px] mx-auto px-4 lg:px-8 xl:px-12 py-6">
        
        {/* NAVBAR */}
        {isValidRoute && (
          <Navbar
            theme={theme}
            toggleTheme={toggleTheme}
            palette={palette}
            setPalette={setPalette}
            layoutMode={layoutMode}
            toggleLayoutMode={toggleLayoutMode}
            bgQuality={bgQuality}
            cycleBgQuality={cycleBgQuality}
            targetCursorEnabled={targetCursorEnabled}
            toggleTargetCursor={toggleTargetCursor}
            activeSection={activeSection}
            onSelectSection={scrollToPageSection}
          />
        )}

        {/* PAGE CONTENT (Single-Page Scroll Flow) */}
        <main className="app-main w-full min-w-0 mt-8">
          <Suspense fallback={<div className="min-h-[60vh]" />}>
            {isValidRoute ? (
              <div className="rigid-onepage-stack space-y-16 sm:space-y-24">
                <section id="section-about" className="onepage-section scroll-mt-24 min-h-[calc(100vh-7rem)] flex flex-col justify-start">
                  <About onOpenCurious={() => setShowCurious(true)} />
                </section>

                <section id="section-tech-stack" className="onepage-section scroll-mt-24 min-h-[calc(100vh-7rem)] flex flex-col justify-start">
                  <TechStack />
                </section>

                <section id="section-projects" className="onepage-section scroll-mt-24 min-h-[calc(100vh-7rem)] flex flex-col justify-start">
                  <Projects
                    selectedCategory={selectedCategory}
                    onCategoryChange={setSelectedCategory}
                    categories={PROJECT_CATEGORIES}
                  />
                </section>

                <section id="section-certificates" className="onepage-section scroll-mt-24 min-h-[calc(100vh-7rem)] flex flex-col justify-start">
                  <Certificates />
                </section>

                <section id="section-gallery" className="onepage-section scroll-mt-24 min-h-[calc(100vh-7rem)] flex flex-col justify-start">
                  <Gallery />
                </section>

                <section id="section-inquire" className="onepage-section scroll-mt-24 min-h-[calc(100vh-7rem)] flex flex-col justify-start">
                  <Inquire />
                </section>
              </div>
            ) : (
              <NotFound />
            )}
          </Suspense>
        </main>

        {/* FOOTER */}
        {isValidRoute && (
          <div className="app-footer-wrap mt-20">
            <FooterSection />
          </div>
        )}

      </div>

      {/* CURIOUS PROFILE POPUP */}
      <Curious isOpen={showCurious} onClose={() => setShowCurious(false)} />

      {/* OPEN FOR WORK BOTTOM POPUP */}
      {isValidRoute && (
        <OpenForWorkPopup isLoading={isLoading} activeSection={activeSection} />
      )}

    </div>
  );
}