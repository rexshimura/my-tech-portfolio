import React, { useState, useRef, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { User, Terminal, FolderCode, Award, Camera, Mail, Sun, Moon, Palette, Check } from 'lucide-react';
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

export default function Navbar({ theme, toggleTheme, palette, setPalette }) {
  const [isPaletteOpen, setIsPaletteOpen] = useState(false);
  const [rotation, setRotation] = useState(0);
  const paletteRef = useRef(null);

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
    { path: '/about', label: 'About', icon: <User size={18} /> },
    { path: '/tech-stack', label: 'Tech Stack', icon: <Terminal size={18} /> },
    { path: '/projects', label: 'Projects', icon: <FolderCode size={18} /> },
    { path: '/certificates', label: 'Certificates', icon: <Award size={18} /> },
    { path: '/gallery', label: 'Gallery', icon: <Camera size={18} /> },
    { path: '/inquire', label: 'Contact', icon: <Mail size={18} /> }
  ];

  return (
    <header className="sticky top-6 z-[100] w-full mb-8 animate-in fade-in slide-in-from-top-4 duration-500">
      <div className="flex flex-row items-center justify-between gap-2 sm:gap-4 bg-white/70 dark:bg-zinc-950/70 backdrop-blur-xl border border-gray-200 dark:border-white/10 p-3 sm:px-6 rounded-[2rem] shadow-md transition-all">
        
        {/* Logo Section */}
        <div className="flex items-center gap-3 shrink-0">
          <img 
            src="/logos/ravenlabs.png" 
            alt="Logo" 
            className="w-9 h-9 sm:w-10 sm:h-10 object-contain dark:brightness-125"
            onError={(e) => {
              e.target.style.display = 'none';
              if (e.target.parentNode) {
                e.target.parentNode.innerHTML = '<div class="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-blue-500/20 border border-blue-500/30 flex items-center justify-center text-blue-500 font-bold text-xs sm:text-sm">JP</div>';
              }
            }}
          />
          <div className="text-left hidden min-[400px]:block">
            <h2 className="text-xs sm:text-sm font-black uppercase tracking-widest text-gray-900 dark:text-white leading-none">
              Rexshimura
            </h2>
            <p className="text-[8px] sm:text-[9px] font-bold text-gray-400 uppercase tracking-widest mt-1">
              Portfolio 2026
            </p>
          </div>
        </div>

        {/* Navigation Menu & Theme Toggle */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <nav className="flex items-center gap-1 sm:gap-2">
            {menuItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                title={item.label}
                className={({ isActive }) =>
                  `flex items-center gap-2 p-2.5 sm:px-4 sm:py-3 rounded-2xl transition-all duration-300 shrink-0 whitespace-nowrap text-xs font-bold uppercase tracking-wider ${
                    isActive
                      ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20 -translate-y-0.5'
                      : 'text-gray-500 dark:text-gray-400 hover:bg-gray-200/50 dark:hover:bg-white/5 hover:text-gray-900 dark:hover:text-white'
                  }`
                }
              >
                {item.icon}
                {/* Shows text on lg screens and up, hides on smaller screens */}
                <span className="hidden lg:inline">{item.label}</span>
              </NavLink>
            ))}
          </nav>

          {/* Divider */}
          <div className="h-6 w-[1px] bg-gray-200 dark:bg-white/10 mx-1" />

          {/* Theme Switcher Button */}
          <button
            onClick={toggleTheme}
            aria-label="Toggle Theme"
            className="cursor-target shrink-0 p-2.5 rounded-2xl border border-gray-200 dark:border-white/10 bg-gray-100/80 dark:bg-zinc-900/80 hover:bg-gray-200 dark:hover:bg-zinc-800 text-blue-500 dark:text-blue-400 transition-all duration-300 group sfx-bop"
          >
            {theme === 'dark' ? (
              <Moon size={18} className="group-hover:rotate-12 transition-transform duration-300" />
            ) : (
              <Sun size={18} className="group-hover:rotate-45 transition-transform duration-300" />
            )}
          </button>

          {/* Palette Button & Spiral Selector */}
          <div ref={paletteRef} className="relative shrink-0">
            <button
              onClick={() => setIsPaletteOpen((prev) => !prev)}
              aria-label="Color Palette"
              aria-expanded={isPaletteOpen}
              className={`cursor-target shrink-0 p-2.5 rounded-2xl border transition-all duration-300 group sfx-bop ${
                isPaletteOpen
                  ? 'border-blue-500/40 bg-blue-500/10 text-blue-500 dark:text-blue-400'
                  : 'border-gray-200 dark:border-white/10 bg-gray-100/80 dark:bg-zinc-900/80 hover:bg-gray-200 dark:hover:bg-zinc-800 text-gray-600 dark:text-gray-300'
              }`}
            >
              <Palette
                size={18}
                className="group-hover:rotate-12 transition-transform duration-300"
              />
            </button>

            {/* Curved Quarter-Arc Color Track with Visible Scrollable Backdrop */}
            {isPaletteOpen && (
              <div
                role="menu"
                aria-label="Color Palette Arc"
                className="absolute top-1/2 left-1/2 z-50 pointer-events-none animate-in fade-in zoom-in-95 duration-200"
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