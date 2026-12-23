import React from 'react';
import { portfolioData } from '../../data/portfolioData';

export function CapabilitiesDesk() {
  const { about } = portfolioData;

  return (
    <section id="about" className="relative py-24 sm:py-36 px-5 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-5xl">
        {/* Quiet Editorial About Statement */}
        <p className="font-mono-archive text-xs uppercase tracking-widest text-[#8b8479]">
          {about.eyebrow}
        </p>

        <h2
          data-reveal-card="true"
          className="mt-6 font-sans-editorial text-2xl sm:text-4xl lg:text-[2.75rem] font-semibold leading-[1.2] tracking-[-0.025em] text-[#171615] max-w-[28ch]"
        >
          {about.statement}
        </h2>

        {/* Open-Canvas Borderless Floating Editorial Cutouts (User's Uploaded Stickers) */}
        <div
          aria-label="Editorial visual craft motifs"
          className="my-16 sm:my-24 flex flex-wrap items-center justify-between gap-6 sm:gap-8 py-4"
        >
          {about.floatingStickers.map((sticker, idx) => (
            <div
              key={sticker.src}
              data-sticker-float={idx % 2 === 0 ? '-14' : '14'}
              style={{ transform: `rotate(${sticker.rotate})` }}
              className="transition-transform duration-300 hover:scale-105"
            >
              <img
                src={sticker.src}
                alt={sticker.alt}
                loading="lazy"
                className={`${sticker.size} w-auto object-contain drop-shadow-[0_12px_18px_rgba(23,22,21,0.12)]`}
              />
            </div>
          ))}
        </div>

        {/* Clean Numbered Capabilities List (Zero Boxes — Hairlines Only) */}
        <div className="border-t border-[#171615]/12">
          {about.capabilities.map((cap) => (
            <div
              key={cap.num}
              data-reveal-card="true"
              className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 border-b border-[#171615]/12 py-7 sm:py-9 items-baseline"
            >
              <span className="md:col-span-2 font-mono-archive text-xs text-[#8b8479]">
                {cap.num}
              </span>
              <h3 className="md:col-span-4 font-sans-editorial text-lg sm:text-xl font-semibold tracking-[-0.015em] text-[#171615]">
                {cap.title}
              </h3>
              <p className="md:col-span-6 text-sm sm:text-base leading-relaxed text-[#686259]">
                {cap.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
