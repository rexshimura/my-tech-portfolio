import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function HardwareToolsSection() {
  const hardwareTools = [
    {
      name: 'ASUS TUF Gaming A15',
      type: 'Laptop',
      image: '/images/hardware/h1.png',
      link: 'https://www.asus.com/bn/laptops/for-gaming/tuf-gaming/asus-tuf-gaming-a15-2022/',
      tags: ['Ryzen 7', '144Hz', 'Gaming Laptop'],
      imageClass: 'w-[90%] h-[90%]'
    },
    {
      name: 'Hailan All-in-One PC',
      type: 'Desktop PC',
      image: '/images/hardware/h6.png',
      link: 'https://www.lazada.com.ph/products/tgpc-all-in-one-pc-hailan-22-monitor-ips-i5-7th-gen-8-gb-ram-256-gb-ssd-preloved-i4647991013.html',
      tags: ['All-in-One', '22" Display', 'Core i5'],
      imageClass: 'w-[90%] h-[90%]'
    },
    {
      name: 'Lenovo IdeaPad 330',
      type: 'Laptop',
      image: '/images/hardware/h3.png',
      link: 'https://www.complink.com.ph/products/lenovo-ideapad-330-17ich-81fl004vph',
      tags: ['Core i7', 'GTX 1050', '17.3" Display'],
      imageClass: 'w-[115%] h-[115%] max-w-none scale-110 translate-x-2'
    },
    {
      name: 'OPPO Pad SE',
      type: 'Tablet',
      image: '/images/hardware/h4.png',
      link: 'https://www.vteccomputer.com/en/product/45590-72023/oppo-pad-se-lte-11-4128gb',
      tags: ['Helio G100', 'Slim', 'ColorOS'],
      imageClass: 'w-[90%] h-[90%] scale-95'
    },
    {
      name: 'Razer Deathstalker Chroma',
      type: 'Keyboard',
      image: '/images/hardware/h2.png',
      link: 'https://mysupport.razer.com/app/answers/detail/a_id/3607/~/razer-deathstalker-chroma-%7C-rz03-01500-support-%26-faqs',
      tags: ['Membrane', 'Razer', 'Arm Rest'],
      imageClass: 'w-[80%] h-[80%] scale-90'
    },
    {
      name: 'VIVO Y35',
      type: 'Smartphone',
      image: '/images/hardware/h5.png',
      link: 'https://www.abenson.com/vivo-y35-dawn-gold.html',
      tags: ['50MP Cam', 'Gold', 'Snapdragon'],
      imageClass: 'w-[85%] h-[85%] scale-95'
    },
    {
      name: 'NVISION 144HZ Gaming Monitor',
      type: 'Monitor',
      image: '/images/hardware/h7.png',
      link: 'https://shopee.ph/NVISION-N2455GT-IPS-FRAMELESS-144HZ-GAMING-MONITOR-i.63196157.53901191888',
      tags: ['144Hz', 'IPS', 'Frameless'],
      imageClass: 'w-[90%] h-[90%]'
    }
  ];

  const viewportRef = useRef(null);
  const isDraggingRef = useRef(false);
  const startXRef = useRef(0);
  const startScrollLeftRef = useRef(0);
  const didDragRef = useRef(false);

  const scrollByCard = (direction) => {
    const el = viewportRef.current;
    if (!el) return;
    el.scrollBy({ left: direction * 340, behavior: 'smooth' });
  };

  const handleMouseDown = (e) => {
    const el = viewportRef.current;
    if (!el) return;
    isDraggingRef.current = true;
    didDragRef.current = false;
    startXRef.current = e.pageX;
    startScrollLeftRef.current = el.scrollLeft;
  };

  const handleMouseMove = (e) => {
    if (!isDraggingRef.current) return;
    const el = viewportRef.current;
    if (!el) return;
    const dx = e.pageX - startXRef.current;
    if (Math.abs(dx) > 6) {
      didDragRef.current = true;
    }
    el.scrollLeft = startScrollLeftRef.current - dx;
  };

  const stopDragging = () => {
    isDraggingRef.current = false;
    setTimeout(() => {
      didDragRef.current = false;
    }, 60);
  };

  return (
    <section className="rigid-panel p-4 sm:p-8 rounded-3xl border border-gray-200 dark:border-white/10 bg-white/40 dark:bg-zinc-950/20 backdrop-blur-md shadow-sm transition-all duration-300">

      {/* Header + Carousel Arrows */}
      <div className="flex items-center justify-between gap-3 mb-6 sm:mb-8">
        <div className="flex items-center gap-3">
          <div className="relative shrink-0 w-9 h-9 flex items-center justify-center">
            <img
              src="/3d/009.png"
              alt="Hardware Tools"
              className="w-11 h-11 object-contain"
              onError={(e) => {
                e.target.style.display = 'none';
              }}
            />
          </div>

          <div>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white tracking-tight">
              Hardware Tools
            </h2>

            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
              Swipe, drag, or use arrows to browse.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => scrollByCard(-1)}
            aria-label="Scroll hardware left"
            className="cursor-target sfx-bop w-8 h-8 rounded-xl border border-gray-200 dark:border-white/10 bg-gray-100/80 dark:bg-zinc-900/80 hover:bg-gray-200 dark:hover:bg-zinc-800 text-gray-600 dark:text-gray-300 flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronLeft size={16} />
          </button>
          <button
            type="button"
            onClick={() => scrollByCard(1)}
            aria-label="Scroll hardware right"
            className="cursor-target sfx-bop w-8 h-8 rounded-xl border border-gray-200 dark:border-white/10 bg-gray-100/80 dark:bg-zinc-900/80 hover:bg-gray-200 dark:hover:bg-zinc-800 text-gray-600 dark:text-gray-300 flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>

      {/* Hardware Cards - 1 Row Swipeable Carousel (zero background CPU) */}
      <div
        ref={viewportRef}
        onMouseLeave={stopDragging}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={stopDragging}
        className="hardware-marquee-viewport no-scrollbar relative w-full overflow-x-auto touch-pan-x cursor-grab active:cursor-grabbing select-none"
      >
        <div className="hardware-marquee-track flex w-max gap-4 sm:gap-6 py-1">
          {hardwareTools.map((hardware) => (
            <a
              key={hardware.name}
              href={hardware.link}
              target="_blank"
              rel="noopener noreferrer"
              draggable={false}
              onClick={(e) => {
                if (didDragRef.current) e.preventDefault();
              }}
              className="hardware-carousel-card group block w-[220px] sm:w-[290px] lg:w-[320px] shrink-0 rounded-2xl sm:rounded-3xl border border-gray-200 dark:border-white/10 bg-gray-50/70 dark:bg-white/[0.03] overflow-hidden hover:border-blue-500/40 hover:bg-blue-500/[0.03] dark:hover:bg-blue-500/[0.06] transition-all duration-300"
            >
              {/* Image Container */}
              <div className="relative w-full h-40 sm:h-56 md:h-60 flex items-center justify-center overflow-hidden bg-gray-100/50 dark:bg-black/20">
                <div className="w-full h-full flex items-center justify-center transition-transform duration-300 ease-out group-hover:scale-105">
                  <img
                    src={hardware.image}
                    alt={hardware.name}
                    draggable={false}
                    className={`object-contain ${
                      hardware.imageClass || 'w-[90%] h-[90%]'
                    }`}
                    onError={(e) => {
                      e.target.style.display = 'none';
                    }}
                  />
                </div>
              </div>

              {/* Card Content */}
              <div className="p-3.5 sm:p-5">
                <div className="flex items-start justify-between gap-2 sm:gap-4">
                  <div className="min-w-0">
                    <p className="text-[8px] sm:text-[10px] font-bold uppercase tracking-[0.15em] sm:tracking-[0.2em] text-gray-400 dark:text-gray-500 mb-0.5 sm:mb-1 truncate">
                      {hardware.type}
                    </p>

                    <h3 className="text-xs sm:text-sm font-bold text-gray-900 dark:text-white group-hover:text-blue-500 dark:group-hover:text-blue-400 transition-colors leading-snug truncate">
                      {hardware.name}
                    </h3>
                  </div>

                  <span className="text-xs sm:text-sm text-gray-400 dark:text-gray-500 group-hover:text-blue-500 transition-colors shrink-0">
                    ↗
                  </span>
                </div>

                {/* Gray Specification Tags */}
                <div className="flex flex-nowrap overflow-hidden gap-1 sm:gap-1.5 mt-2.5 sm:mt-3.5">
                  {hardware.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full bg-gray-200/70 dark:bg-white/10 border border-gray-300/70 dark:border-white/10 text-[8px] sm:text-[9px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider whitespace-nowrap"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>

    </section>
  );
}
