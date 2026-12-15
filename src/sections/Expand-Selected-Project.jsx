import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  Globe,
  Github,
  ZoomIn,
  Play,
  ArrowLeft,
  Download,
  ExternalLink,
  Maximize2
} from 'lucide-react';

const PLACEHOLDER_IMG = "/images/projects/placeholder.png";

export default function ExpandSelectedProject({ project, isOpen, onClose }) {
  const [shouldRender, setShouldRender] = useState(isOpen);
  const [animate, setAnimate] = useState(false);
  const [fullscreenMedia, setFullscreenMedia] = useState(null);

  useEffect(() => {
    if (isOpen) {
      setShouldRender(true);
      const timer = setTimeout(() => setAnimate(true), 10);
      return () => clearTimeout(timer);
    } else {
      setAnimate(false);
      const timer = setTimeout(() => setShouldRender(false), 320);
      const resetTimer = setTimeout(() => {
        setFullscreenMedia(null);
      }, 340);
      return () => {
        clearTimeout(timer);
        clearTimeout(resetTimer);
      };
    }
  }, [isOpen]);

  // Escape key support & body scroll lock
  useEffect(() => {
    if (!shouldRender) return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        if (fullscreenMedia) {
          setFullscreenMedia(null);
        } else {
          onClose();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [shouldRender, fullscreenMedia, onClose]);

  if (!shouldRender || !project) return null;

  const hasDemo = project.demo_link && project.demo_link !== "#" && project.demo_link.trim() !== "";
  const hasCode = project.github_link && project.github_link !== "#" && project.github_link.trim() !== "";
  const modalDesc = project.desc && project.desc.trim() !== "" ? project.desc : "No description available yet.";
  const hasValidThumbnail = project.thumbnail && project.thumbnail.trim() !== "";

  const validSupportingMedia = (project.supporting_images || []).filter(
    (url) => url && url.trim() !== ""
  );

  const isVideoFile = (url) => {
    if (!url) return false;
    return /\.(mp4|webm|ogg)$/i.test(url);
  };

  return createPortal(
    <>
      <div
        className="fixed inset-0 z-[120] flex justify-end"
        role="dialog"
        aria-modal="true"
        aria-label={project.title}
      >
        {/* Blurred Backdrop */}
        <div
          className={`absolute inset-0 bg-black/45 dark:bg-black/65 backdrop-blur-md transition-opacity duration-300 ease-out ${
            animate ? 'opacity-100' : 'opacity-0'
          }`}
          onClick={onClose}
        />

        {/* Subtle Left Backdrop Hint */}
        <div
          className={`pointer-events-none hidden lg:flex fixed left-8 top-1/2 -translate-y-1/2 z-10 items-center gap-2 px-3.5 py-2 rounded-full bg-zinc-900/80 text-gray-200 border border-white/10 backdrop-blur-md text-[11px] font-medium transition-opacity duration-300 ${
            animate ? 'opacity-90' : 'opacity-0'
          }`}
        >
          <span className="text-blue-400">✦</span>
          <span>Click anywhere outside to close</span>
        </div>

        {/* Right-Side Slide-Over Drawer */}
        <aside
          className={`relative z-10 h-full w-full max-w-[540px] flex flex-col bg-white dark:bg-zinc-950 border-l border-gray-200 dark:border-white/10 shadow-2xl transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            animate ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          {/* SCROLLABLE BODY */}
          <div className="flex-1 overflow-y-auto custom-scrollbar">
            {/* TOP FULL-BLEED HERO MEDIA BANNER */}
            <div
              onClick={() => hasValidThumbnail && setFullscreenMedia(project.thumbnail)}
              className={`relative w-full aspect-video bg-gray-100 dark:bg-zinc-900 border-b border-gray-200/80 dark:border-white/10 overflow-hidden group select-none ${
                hasValidThumbnail ? 'cursor-target sfx-mini cursor-zoom-in' : 'cursor-default flex items-center justify-center'
              }`}
            >
              {hasValidThumbnail ? (
                <>
                  <img
                    src={project.thumbnail || PLACEHOLDER_IMG}
                    alt={project.title}
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                    onError={(e) => { e.currentTarget.src = PLACEHOLDER_IMG; }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/25 pointer-events-none" />
                </>
              ) : (
                <span className="text-[10px] font-mono tracking-wider text-gray-400 dark:text-zinc-600 uppercase">
                  No Preview Thumbnail
                </span>
              )}

              {/* Floating Top-Right Controls */}
              <div
                className="absolute top-3.5 right-3.5 z-20 flex items-center gap-2"
                onClick={(e) => e.stopPropagation()}
              >
                {hasValidThumbnail && (
                  <button
                    type="button"
                    onClick={() => setFullscreenMedia(project.thumbnail)}
                    aria-label="Inspect thumbnail fullscreen"
                    className="cursor-target sfx-bop w-8 h-8 rounded-full bg-black/55 hover:bg-black/75 text-white border border-white/15 backdrop-blur-md flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <Maximize2 size={14} />
                  </button>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close project details"
                  className="cursor-target sfx-bop w-8 h-8 rounded-full bg-black/55 hover:bg-red-600 text-white border border-white/15 backdrop-blur-md flex items-center justify-center transition-colors cursor-pointer"
                >
                  <X size={15} strokeWidth={2.5} />
                </button>
              </div>

              {/* Floating Bottom-Left Category Pill */}
              <div className="absolute bottom-3 left-4 z-10 pointer-events-none">
                <span className="inline-flex items-center px-2.5 py-1 rounded-md bg-black/65 backdrop-blur-md border border-white/15 text-[10px] font-black uppercase tracking-widest text-white">
                  {project.category}
                </span>
              </div>
            </div>

            {/* DRAWER CONTENT */}
            <div className="p-5 sm:p-6 space-y-6">
              {/* Tags + Title */}
              <div className="space-y-3">
                <div className="flex flex-wrap gap-1.5">
                  {project.tags && project.tags.length > 0 ? (
                    project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[9px] font-black uppercase tracking-wider px-2.5 py-1 bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20 rounded-md"
                      >
                        {tag}
                      </span>
                    ))
                  ) : (
                    <span className="text-[9px] font-bold uppercase tracking-wider px-2.5 py-1 bg-gray-100 dark:bg-white/5 text-gray-400 dark:text-zinc-500 rounded-md border border-dashed border-gray-200 dark:border-white/10">
                      Uncategorized
                    </span>
                  )}
                </div>

                <h2 className="text-xl sm:text-2xl font-black text-gray-900 dark:text-white tracking-tight leading-snug">
                  {project.title}
                </h2>
              </div>

              {/* ABOUT THIS PROJECT BOX */}
              <div className="space-y-2">
                <h3 className="text-[10px] font-black uppercase tracking-widest text-gray-400 dark:text-zinc-500">
                  About This Project
                </h3>
                <div className="p-4 rounded-xl border border-gray-200/80 dark:border-white/10 bg-gray-50/70 dark:bg-white/[0.02]">
                  <p className="text-xs sm:text-[13px] text-gray-600 dark:text-gray-300 leading-relaxed font-medium">
                    {modalDesc}
                  </p>
                </div>
              </div>

              {/* SUPPORTING MEDIA GALLERY */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <h3 className="text-[10px] font-black uppercase tracking-widest text-gray-400 dark:text-zinc-500">
                    Supporting Media ({validSupportingMedia.length})
                  </h3>
                  {validSupportingMedia.length > 0 && (
                    <span className="text-[10px] font-medium text-gray-400 dark:text-zinc-500">
                      Click any screen to zoom
                    </span>
                  )}
                </div>

                {validSupportingMedia.length > 0 ? (
                  <div className="grid grid-cols-2 gap-2.5">
                    {validSupportingMedia.map((mediaUrl, idx) => {
                      const isVideo = isVideoFile(mediaUrl);

                      return (
                        <div
                          key={`${mediaUrl}-${idx}`}
                          onClick={() => setFullscreenMedia(mediaUrl)}
                          className="cursor-target sfx-mini aspect-video rounded-lg bg-gray-100 dark:bg-zinc-900 border border-gray-200/80 dark:border-white/10 overflow-hidden flex items-center justify-center relative group cursor-zoom-in hover:border-blue-500/40 transition-all duration-200"
                        >
                          {isVideo ? (
                            <>
                              <video
                                src={mediaUrl}
                                muted
                                className="w-full h-full object-cover"
                              />
                              <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                                <div className="bg-blue-600 p-2 rounded-full text-white shadow-md group-hover:scale-110 transition-transform duration-300">
                                  <Play size={13} fill="currentColor" />
                                </div>
                              </div>
                            </>
                          ) : (
                            <>
                              <img
                                src={mediaUrl || PLACEHOLDER_IMG}
                                className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                                alt={`Supporting snapshot ${idx + 1}`}
                                onError={(e) => { e.currentTarget.src = PLACEHOLDER_IMG; }}
                              />
                              <div className="absolute inset-0 bg-black/25 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center duration-200">
                                <div className="bg-black/55 backdrop-blur-md p-1.5 rounded-full border border-white/25 text-white">
                                  <ZoomIn size={13} />
                                </div>
                              </div>
                            </>
                          )}
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="p-4 rounded-xl border border-dashed border-gray-200 dark:border-white/10 text-center text-[11px] font-mono text-gray-400 dark:text-zinc-500">
                    No additional supporting screenshots yet.
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* PINNED BOTTOM ACTION BAR */}
          <div className="shrink-0 border-t border-gray-200 dark:border-white/10 p-4 sm:px-6 bg-white/95 dark:bg-zinc-950/95 backdrop-blur-md">
            <div className="flex items-center gap-2.5">
              {hasCode ? (
                <a
                  href={project.github_link}
                  target="_blank"
                  rel="noreferrer"
                  className="cursor-target sfx-bop py-2.5 px-4 rounded-xl border border-gray-200 dark:border-white/15 bg-gray-50 dark:bg-white/[0.03] hover:bg-gray-100 dark:hover:bg-white/10 text-gray-800 dark:text-gray-200 font-bold text-[11px] uppercase tracking-wider transition-colors flex items-center justify-center gap-1.5 shrink-0"
                >
                  <Github size={14} />
                  <span>Source</span>
                </a>
              ) : (
                <div className="py-2.5 px-4 rounded-xl border border-dashed border-gray-200 dark:border-white/10 text-gray-400 dark:text-zinc-600 font-bold text-[11px] uppercase tracking-wider text-center select-none shrink-0">
                  Private Source
                </div>
              )}

              {hasDemo ? (
                <a
                  href={project.demo_link}
                  target="_blank"
                  rel="noreferrer"
                  className="cursor-target sfx-bop flex-1 py-2.5 px-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-[11px] uppercase tracking-widest transition-colors flex items-center justify-center gap-2 shadow-lg shadow-blue-500/15"
                >
                  {project.demo_type === 'zip' ? (
                    <>
                      <Download size={14} /> Download Zip
                    </>
                  ) : project.demo_type === 'page' ? (
                    <>
                      <ExternalLink size={14} /> View Download Page
                    </>
                  ) : (
                    <>
                      <Globe size={14} /> Test Live Demo
                    </>
                  )}
                </a>
              ) : (
                <div className="flex-1 py-2.5 px-4 rounded-xl border border-dashed border-gray-200 dark:border-white/10 text-gray-400 dark:text-zinc-600 font-bold text-[11px] uppercase tracking-widest text-center select-none bg-gray-50/50 dark:bg-transparent">
                  Live Demo Unavailable
                </div>
              )}
            </div>
          </div>
        </aside>
      </div>

      {/* FULLSCREEN MEDIA LIGHTBOX OVERLAY */}
      <AnimatePresence>
        {fullscreenMedia && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setFullscreenMedia(null)}
            className="fixed inset-0 z-[140] bg-black/85 backdrop-blur-xl flex flex-col p-4 sm:p-8"
          >
            <div
              className="flex items-center justify-between pb-4 shrink-0"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setFullscreenMedia(null)}
                className="cursor-target sfx-bop flex items-center gap-1.5 px-3.5 py-2 text-[11px] font-bold uppercase tracking-wider text-gray-200 hover:text-white bg-white/10 hover:bg-white/15 border border-white/15 rounded-lg transition-colors cursor-pointer"
              >
                <ArrowLeft size={13} strokeWidth={2.5} /> Back to Project
              </button>

              <button
                type="button"
                onClick={() => setFullscreenMedia(null)}
                className="cursor-target sfx-bop p-2 rounded-full bg-white/10 hover:bg-red-600 text-white border border-white/15 transition-colors cursor-pointer"
                aria-label="Exit Full View"
              >
                <X size={16} strokeWidth={2.5} />
              </button>
            </div>

            <div
              className="flex-1 w-full flex items-center justify-center overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {isVideoFile(fullscreenMedia) ? (
                <video
                  src={fullscreenMedia}
                  controls
                  autoPlay
                  className="max-w-full max-h-full rounded-xl shadow-2xl border border-white/10 object-contain"
                />
              ) : (
                <img
                  src={fullscreenMedia || PLACEHOLDER_IMG}
                  alt="Full viewport project preview"
                  className="max-w-full max-h-full rounded-xl shadow-2xl border border-white/10 object-contain select-none"
                  onError={(e) => { e.currentTarget.src = PLACEHOLDER_IMG; }}
                />
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>,
    document.body
  );
}
