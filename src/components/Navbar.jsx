import React, { useState, useRef, useEffect } from 'react';
import { User, Terminal, FolderCode, Award, Camera, Mail, Sun, Moon, Palette, Check, Gauge, Crosshair } from 'lucide-react';
import { PALETTES } from '../constants/palettes';

// 5 visible slots along the curved quarter-arc hugging the bottom-right of the navbar
const ARC_RADIUS = 76;
const ARC_ANGLES = [-22, 10, 42, 74, 106];
const VISIBLE_SLOTS = ARC_ANGLES.length;

const polarToXY = (radius, angleDeg) => {
  const rad = (angleDeg * Math.PI) / 180;
  return {
    x: Math.cos(rad) * radius,
    y: Math.sin(rad) * radius
  };
};

const ARC_START = polarToXY(ARC_RADIUS, -26);
const ARC_END = polarToXY(ARC_RADIUS, 112);
const ARC_PATH = `M ${ARC_START.x.toFixed(2)} ${ARC_START.y.toFixed(2)} A ${ARC_RADIUS} ${ARC_RADIUS} 0 0 1 ${ARC_END.x.toFixed(2)} ${ARC_END.y.toFixed(2)}`;

export default function Navbar({
  theme,
  toggleTheme,
  palette,
  setPalette,
  layoutMode = 'seamless',
  toggleLayoutMode,
  bgQuality = 'low',
  cycleBgQuality,
  targetCursorEnabled = false,
  toggleTargetCursor,
  activeSection = 'about',
  onSelectSection
}) {
  const [isPaletteOpen, setIsPaletteOpen] = useState(false);
  const [rotation, setRotation] = useState(0);
  const paletteRef = useRef(null);
  const isRigid = layoutMode === 'rigid';

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (paletteRef.current && !paletteRef.current.contains(event.target)) {
        setIsPaletteOpen(false);
      }
    };

    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        setIsPaletteOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  useEffect(() => {
    const container = paletteRef.current;
    if (!isPaletteOpen || !container) return undefined;

    const handleWheel = (event) => {
      event.preventDefault();
      if (event.deltaY === 0 && event.deltaX === 0) return;
      const direction = (event.deltaY || event.deltaX) > 0 ? 1 : -1;
      setRotation((prevRotation) => {
        const nextRotation = (prevRotation + direction + PALETTES.length) % PALETTES.length;
        const activeIndex = (2 - nextRotation + PALETTES.length) % PALETTES.length;
        setPalette(PALETTES[activeIndex].id);
        return nextRotation;
      });
    };

    container.addEventListener('wheel', handleWheel, { passive: false });
    return () => container.removeEventListener('wheel', handleWheel);
  }, [isPaletteOpen, setPalette]);
  const menuItems = [
    { id: 'about', label: 'About', icon: <User className="w-4 h-4 sm:w-[18px] sm:h-[18px]" /> },
    { id: 'tech-stack', label: 'Tech Stack', icon: <Terminal className="w-4 h-4 sm:w-[18px] sm:h-[18px]" /> },
    { id: 'projects', label: 'Projects', icon: <FolderCode className="w-4 h-4 sm:w-[18px] sm:h-[18px]" /> },
    { id: 'certificates', label: 'Certificates', icon: <Award className="w-4 h-4 sm:w-[18px] sm:h-[18px]" /> },
    { id: 'gallery', label: 'Gallery', icon: <Camera className="w-4 h-4 sm:w-[18px] sm:h-[18px]" /> },
    { id: 'inquire', label: 'Contact', icon: <Mail className="w-4 h-4 sm:w-[18px] sm:h-[18px]" /> }
  ];

  return (
    <header className="app-navbar sticky top-6 z-[100] w-full mb-8 animate-in fade-in slide-in-from-top-4 duration-500">
      <div className="app-navbar-inner flex flex-row items-center justify-between gap-1 sm:gap-3 bg-white/70 dark:bg-zinc-950/70 backdrop-blur-xl border border-gray-200 dark:border-white/10 px-2 py-1.5 sm:px-5 sm:py-2 rounded-[2rem] shadow-md transition-all">
        
        {/* Logo Section */}
        <button
          type="button"
          onClick={() => onSelectSection?.('about')}
          className="flex items-center gap-2 shrink-0 cursor-pointer text-left"
          aria-label="Scroll to top"
        >
          <img 
            src="/logos/ravenlabs.png" 
            alt="Logo" 
            className="w-6 h-6 sm:w-8 sm:h-8 object-contain dark:brightness-125"
            onError={(e) => {
              e.target.style.display = 'none';
              if (e.target.parentNode) {
                e.target.parentNode.innerHTML = '<div class="w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-blue-500/20 border border-blue-500/30 flex items-center justify-center text-blue-500 font-bold text-[10px] sm:text-xs">JP</div>';
              }
            }}
          />
          <div className="text-left hidden md:block">
            <h2 className="text-[11px] sm:text-xs font-black uppercase tracking-widest text-gray-900 dark:text-white leading-none">
              Rexshimura
            </h2>
            <p className="text-[7px] sm:text-[8px] font-bold text-gray-400 uppercase tracking-widest mt-0.5">
              Portfolio 2026
            </p>
          </div>
        </button>

        {/* Navigation Stepper & Theme Toggle */}
        <div className="flex items-center gap-1 sm:gap-2 shrink-0">
          <nav className="flex items-center gap-0.5 sm:gap-1.5" aria-label="Section stepper">
            {menuItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectSection?.(item.id)}
                  title={item.label}
                  aria-current={isActive ? 'step' : undefined}
                  className={`app-nav-link cursor-target flex items-center gap-1.5 p-1.5 sm:px-3.5 sm:py-2 rounded-xl sm:rounded-2xl transition-all duration-300 shrink-0 whitespace-nowrap text-[11px] font-bold uppercase tracking-wider cursor-pointer ${
                    isActive
                      ? 'app-nav-link-active bg-blue-600 text-white shadow-lg shadow-blue-500/20 -translate-y-0.5'
                      : 'text-gray-500 dark:text-gray-400 hover:bg-gray-200/50 dark:hover:bg-white/5 hover:text-gray-900 dark:hover:text-white'
                  }`}
                >
                  {item.icon}
                  {/* Shows text on lg screens and up, hides on smaller screens */}
                  <span className="hidden lg:inline">{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Divider */}
          <div className="hidden sm:block h-6 w-[1px] bg-gray-200 dark:bg-white/10 mx-1" />

          {/* Theme Switcher Button */}
          <button
            onClick={toggleTheme}
            aria-label="Toggle Theme"
            className="cursor-target shrink-0 p-1.5 sm:p-2.5 rounded-xl sm:rounded-2xl border border-gray-200 dark:border-white/10 bg-gray-100/80 dark:bg-zinc-900/80 hover:bg-gray-200 dark:hover:bg-zinc-800 text-blue-500 dark:text-blue-400 transition-all duration-300 group sfx-bop"
          >
            {theme === 'dark' ? (
              <Moon className="w-4 h-4 sm:w-[18px] sm:h-[18px] group-hover:rotate-12 transition-transform duration-300" />
            ) : (
              <Sun className="w-4 h-4 sm:w-[18px] sm:h-[18px] group-hover:rotate-45 transition-transform duration-300" />
            )}
          </button>

          {/* Layout Toggle Button (Seamless / Rigid) */}
          <div className="relative group/layout-tip shrink-0">
            <button
              type="button"
              onClick={toggleLayoutMode}
              aria-label={`Layout mode: ${isRigid ? 'Rigid' : 'Seamless'}. Switch to ${isRigid ? 'Seamless' : 'Rigid'}`}
              aria-pressed={isRigid}
              title={`Layout: ${isRigid ? 'Rigid' : 'Seamless'}`}
              className={`cursor-target shrink-0 p-1.5 sm:p-2.5 rounded-xl sm:rounded-2xl border transition-all duration-300 group sfx-bop ${
                isRigid
                  ? 'border-blue-500/40 bg-blue-500/10 text-blue-500 dark:text-blue-400'
                  : 'border-gray-200 dark:border-white/10 bg-gray-100/80 dark:bg-zinc-900/80 hover:bg-gray-200 dark:hover:bg-zinc-800 text-gray-600 dark:text-gray-300'
              }`}
            >
              {isRigid ? (
                /* Sharp 90-degree Rigid Grid Icon */
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="square"
                  strokeLinejoin="miter"
                  className="w-4 h-4 sm:w-[18px] sm:h-[18px] transition-transform duration-300 group-hover:scale-105"
                  aria-hidden="true"
                >
                  <rect x="3" y="3" width="18" height="18" rx="0" />
                  <line x1="12" y1="3" x2="12" y2="21" />
                  <line x1="3" y1="12" x2="21" y2="12" />
                </svg>
              ) : (
                /* Smooth Rounded Seamless Grid Icon */
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-4 h-4 sm:w-[18px] sm:h-[18px] transition-transform duration-300 group-hover:scale-105"
                  aria-hidden="true"
                >
                  <rect x="3" y="3" width="7.5" height="7.5" rx="2.5" />
                  <rect x="13.5" y="3" width="7.5" height="7.5" rx="2.5" />
                  <rect x="3" y="13.5" width="7.5" height="7.5" rx="2.5" />
                  <rect x="13.5" y="13.5" width="7.5" height="7.5" rx="2.5" />
                </svg>
              )}
            </button>

            {/* Hover Mode Indicator Tooltip */}
            <div className="pointer-events-none absolute top-full left-1/2 -translate-x-1/2 mt-2.5 px-2.5 py-1.5 rounded-xl border border-gray-200 dark:border-white/15 bg-white/95 dark:bg-zinc-900/95 shadow-lg opacity-0 translate-y-1 group-hover/layout-tip:opacity-100 group-hover/layout-tip:translate-y-0 transition-all duration-200 whitespace-nowrap z-50">
              <div className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest">
                <span className="text-gray-400 dark:text-gray-500">Layout</span>
                <span className="text-gray-300 dark:text-zinc-600">/</span>
                <span className="text-blue-600 dark:text-blue-400">
                  {isRigid ? 'Rigid' : 'Seamless'}
                </span>
              </div>
            </div>
          </div>

          {/* Background Quality Toggle (Low / Normal / High) */}
          <div className="relative group/bg-tip shrink-0">
            <button
              type="button"
              onClick={cycleBgQuality}
              aria-label={`Background quality: ${bgQuality}. Click to switch.`}
              title={`Background: ${bgQuality.toUpperCase()}`}
              className={`cursor-target shrink-0 p-1.5 sm:p-2.5 rounded-xl sm:rounded-2xl border transition-all duration-300 group sfx-bop relative ${
                bgQuality !== 'low'
                  ? 'border-blue-500/40 bg-blue-500/10 text-blue-500 dark:text-blue-400'
                  : 'border-gray-200 dark:border-white/10 bg-gray-100/80 dark:bg-zinc-900/80 hover:bg-gray-200 dark:hover:bg-zinc-800 text-gray-600 dark:text-gray-300'
              }`}
            >
              <Gauge
                className={`w-4 h-4 sm:w-[18px] sm:h-[18px] transition-transform duration-300 ${
                  bgQuality === 'high'
                    ? 'rotate-45'
                    : bgQuality === 'normal'
                      ? 'rotate-12'
                      : ''
                }`}
              />
              {bgQuality !== 'low' && (
                <span
                  className={`absolute top-1 right-1 w-1.5 h-1.5 rounded-full ${
                    bgQuality === 'high' ? 'bg-blue-500' : 'bg-blue-400/80'
                  }`}
                />
              )}
            </button>

            <div className="pointer-events-none absolute top-full left-1/2 -translate-x-1/2 mt-2.5 px-2.5 py-1.5 rounded-xl border border-gray-200 dark:border-white/15 bg-white/95 dark:bg-zinc-900/95 shadow-lg opacity-0 translate-y-1 group-hover/bg-tip:opacity-100 group-hover/bg-tip:translate-y-0 transition-all duration-200 whitespace-nowrap z-50">
              <div className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest">
                <span className="text-gray-400 dark:text-gray-500">BG</span>
                <span className="text-gray-300 dark:text-zinc-600">/</span>
                <span className="text-blue-600 dark:text-blue-400">
                  {bgQuality === 'high' ? 'High' : bgQuality === 'normal' ? 'Normal' : 'Low'}
                </span>
              </div>
            </div>
          </div>

          {/* Target Hover Cursor Toggle (Default: Normal / Off) */}
          <div className="relative group/cursor-tip hidden sm:block shrink-0">
            <button
              type="button"
              onClick={toggleTargetCursor}
              aria-label={`Hover cursor: ${targetCursorEnabled ? 'Target' : 'Normal'}`}
              aria-pressed={targetCursorEnabled}
              title={`Cursor: ${targetCursorEnabled ? 'Target' : 'Normal'}`}
              className={`cursor-target shrink-0 p-1.5 sm:p-2.5 rounded-xl sm:rounded-2xl border transition-all duration-300 group sfx-bop ${
                targetCursorEnabled
                  ? 'border-blue-500/40 bg-blue-500/10 text-blue-500 dark:text-blue-400'
                  : 'border-gray-200 dark:border-white/10 bg-gray-100/80 dark:bg-zinc-900/80 hover:bg-gray-200 dark:hover:bg-zinc-800 text-gray-600 dark:text-gray-300'
              }`}
            >
              <Crosshair className="w-4 h-4 sm:w-[18px] sm:h-[18px] transition-transform duration-300 group-hover:rotate-45" />
            </button>

            <div className="pointer-events-none absolute top-full left-1/2 -translate-x-1/2 mt-2.5 px-2.5 py-1.5 rounded-xl border border-gray-200 dark:border-white/15 bg-white/95 dark:bg-zinc-900/95 shadow-lg opacity-0 translate-y-1 group-hover/cursor-tip:opacity-100 group-hover/cursor-tip:translate-y-0 transition-all duration-200 whitespace-nowrap z-50">
              <div className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest">
                <span className="text-gray-400 dark:text-gray-500">Cursor</span>
                <span className="text-gray-300 dark:text-zinc-600">/</span>
                <span className="text-blue-600 dark:text-blue-400">
                  {targetCursorEnabled ? 'Target' : 'Normal'}
                </span>
              </div>
            </div>
          </div>

          {/* Palette Button & Spiral Selector */}
          <div ref={paletteRef} className="relative shrink-0">
            <button
              onClick={() => setIsPaletteOpen((prev) => !prev)}
              aria-label="Color Palette"
              aria-expanded={isPaletteOpen}
              className={`cursor-target shrink-0 p-1.5 sm:p-2.5 rounded-xl sm:rounded-2xl border transition-all duration-300 group sfx-bop ${
                isPaletteOpen
                  ? 'border-blue-500/40 bg-blue-500/10 text-blue-500 dark:text-blue-400'
                  : 'border-gray-200 dark:border-white/10 bg-gray-100/80 dark:bg-zinc-900/80 hover:bg-gray-200 dark:hover:bg-zinc-800 text-gray-600 dark:text-gray-300'
              }`}
            >
              <Palette
                className="w-4 h-4 sm:w-[18px] sm:h-[18px] group-hover:rotate-12 transition-transform duration-300"
              />
            </button>

            {/* Curved Quarter-Arc Color Track with Visible Scrollable Backdrop */}
            {isPaletteOpen && (
              <div
                role="menu"
                aria-label="Color Palette Arc"
                className="absolute top-1/2 left-1/2 -translate-x-16 sm:translate-x-0 z-50 pointer-events-none animate-in fade-in zoom-in-95 duration-200"
              >
                {/* Curved glassmorphic track SVG */}
                <svg
                  width="240"
                  height="240"
                  viewBox="-120 -120 240 240"
                  className="absolute -left-[120px] -top-[120px] overflow-visible pointer-events-none drop-shadow-2xl"
                >
                  {/* Outer border stroke */}
                  <path
                    d={ARC_PATH}
                    fill="none"
                    strokeWidth="44"
                    strokeLinecap="round"
                    className="stroke-gray-200 dark:stroke-white/15 pointer-events-auto"
                  />
                  {/* Inner surface fill */}
                  <path
                    d={ARC_PATH}
                    fill="none"
                    strokeWidth="42"
                    strokeLinecap="round"
                    className="stroke-white/95 dark:stroke-zinc-900/95 pointer-events-auto"
                  />
                </svg>

                {/* Color Swatches along the curved track */}
                {PALETTES.map((item, index) => {
                  const slotIndex = (index + rotation) % PALETTES.length;
                  const isVisible = slotIndex < VISIBLE_SLOTS;
                  const angle = isVisible
                    ? ARC_ANGLES[slotIndex]
                    : slotIndex === PALETTES.length - 1
                      ? ARC_ANGLES[0] - 20
                      : ARC_ANGLES[VISIBLE_SLOTS - 1] + 20;
                  const { x, y } = polarToXY(ARC_RADIUS, angle);
                  const isSelected = palette === item.id;

                  return (
                    <button
                      key={item.id}
                      type="button"
                      data-no-target-cursor="true"
                      role="menuitemradio"
                      aria-checked={isSelected}
                      aria-label={item.label}
                      title={`${item.label} (scroll or hover to switch)`}
                      onMouseEnter={() => isVisible && setPalette(item.id)}
                      onFocus={() => isVisible && setPalette(item.id)}
                      onClick={() => {
                        if (!isVisible) return;
                        setPalette(item.id);
                        setIsPaletteOpen(false);
                      }}
                      style={{
                        transform: `translate(calc(-50% + ${x.toFixed(1)}px), calc(-50% + ${y.toFixed(1)}px)) scale(${
                          isVisible ? (isSelected ? 1.18 : 1) : 0.4
                        })`,
                        opacity: isVisible ? 1 : 0,
                        pointerEvents: isVisible ? 'auto' : 'none',
                        background: item.swatch
                      }}
                      className={`absolute w-[26px] h-[26px] rounded-full flex items-center justify-center shadow-md border border-black/15 dark:border-white/25 cursor-pointer transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:scale-125 ${
                        isSelected
                          ? 'ring-2 ring-offset-2 ring-offset-white dark:ring-offset-zinc-900 ring-gray-900 dark:ring-white z-10'
                          : ''
                      }`}
                    >
                      {isSelected && (
                        <Check
                          size={12}
                          strokeWidth={3}
                          className={item.id === 'eklipto' ? 'text-blue-500 drop-shadow' : 'text-white drop-shadow'}
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>

      </div>
    </header>
  );
}