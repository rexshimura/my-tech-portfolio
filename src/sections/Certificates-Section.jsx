import React from 'react';
import { motion } from 'motion/react';
import { Award } from 'lucide-react';
import { certificatesData } from './Certificates-Data';

const PLACEHOLDER_IMG = "/images/projects/placeholder.png";

// Subtle UI Hover Sound Synthesizer
const playHoverSFX = () => {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(440, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.05);

    gain.gain.setValueAtTime(0.015, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.05);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start();
    osc.stop(ctx.currentTime + 0.05);
  } catch (e) {
    // Ignore audio context errors if blocked by browser policy
  }
};

export default function CertificatesSection() {
  return (
    <section className="space-y-6">
      {/* Header Banner */}
      <div className="flex items-center justify-between border-b border-gray-200/60 dark:border-white/10 pb-4">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-blue-500/10 text-blue-500">
            <Award size={20} />
          </div>
          <h2 className="text-base font-black text-gray-900 dark:text-white uppercase tracking-wider">
            Certifications
          </h2>
        </div>
        <span className="text-xs font-mono px-2.5 py-0.5 rounded-full bg-blue-500/10 text-blue-500 font-bold">
          {certificatesData.length}
        </span>
      </div>

      {/* 3-Column Display Grid */}
      <div className="rigid-cells-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {certificatesData.map((cert, idx) => (
          <motion.div
            key={cert.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: idx * 0.08 }}
            onMouseEnter={playHoverSFX}
            className="group relative rounded-3xl border border-gray-200 dark:border-white/10 bg-white/80 dark:bg-zinc-900/80 overflow-hidden flex flex-col hover:border-blue-500/40 hover:shadow-xl hover:shadow-blue-500/5 transition-all duration-300 pointer-events-auto"
          >
            {/* Banner Image */}
            <div className="w-full aspect-[16/9] bg-gray-100 dark:bg-zinc-800 relative overflow-hidden border-b border-gray-100 dark:border-white/5">
              <img
                src={cert.banner || PLACEHOLDER_IMG}
                alt={cert.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                onError={(e) => { e.currentTarget.src = PLACEHOLDER_IMG; }}
              />
              <span className="absolute top-3 right-3 text-[9px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 bg-black/60 backdrop-blur-md text-white rounded-md">
                {cert.date}
              </span>
            </div>

            {/* Info Container */}
            <div className="p-5 flex-1 flex flex-col justify-between gap-4">
              <div className="space-y-1.5">
                <span className="text-[10px] font-bold text-blue-500 uppercase tracking-wider block">
                  {cert.issuer}
                </span>
                <h3 className="text-sm font-bold text-gray-900 dark:text-white leading-snug line-clamp-1">
                  {cert.title}
                </h3>
                <p className="text-gray-500 dark:text-gray-400 text-xs leading-relaxed line-clamp-2">
                  {cert.desc}
                </p>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-1">
                {cert.tags?.map((tag) => (
                  <span
                    key={tag}
                    className="text-[8px] font-black uppercase tracking-widest px-2 py-0.5 bg-gray-100 dark:bg-white/5 text-gray-600 dark:text-gray-400 rounded-md border border-gray-200/50 dark:border-white/5"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}