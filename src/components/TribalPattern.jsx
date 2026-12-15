import React from 'react';

export default function TribalPattern() {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 pointer-events-none overflow-hidden select-none"
      style={{
        maskImage: 'linear-gradient(to right, transparent 0%, rgba(0, 0, 0, 0.15) 38%, black 75%)',
        WebkitMaskImage: 'linear-gradient(to right, transparent 0%, rgba(0, 0, 0, 0.15) 38%, black 75%)'
      }}
    >
      {/* Light mode: black-on-white artwork tinted via screen, then white removed via multiply */}
      <div className="relative w-full h-full dark:hidden isolate mix-blend-multiply opacity-[0.07] sm:opacity-[0.11] transition-opacity duration-300">
        <img
          src="/banner/banner.png"
          alt=""
          className="w-full h-full object-cover object-right"
        />
        <div
          className="absolute inset-0 mix-blend-screen"
          style={{
            background: 'linear-gradient(135deg, var(--color-blue-500), var(--color-blue-600))'
          }}
        />
      </div>

      {/* Dark mode: inverted white-on-black artwork tinted via multiply, then black removed via screen */}
      <div className="relative w-full h-full hidden dark:block isolate mix-blend-screen opacity-[0.08] sm:opacity-[0.12] transition-opacity duration-300">
        <img
          src="/banner/banner.png"
          alt=""
          className="w-full h-full object-cover object-right invert"
        />
        <div
          className="absolute inset-0 mix-blend-multiply"
          style={{
            background: 'linear-gradient(135deg, var(--color-blue-400), var(--color-blue-600))'
          }}
        />
      </div>
    </div>
  );
}
