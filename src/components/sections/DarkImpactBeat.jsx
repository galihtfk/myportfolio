import React from 'react';
import { portfolioData } from '../../data/portfolioData';

export function DarkImpactBeat() {
  const { darkBeat } = portfolioData;

  return (
    <section className="relative py-28 sm:py-40 px-5 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-4xl text-center">
        <p className="font-mono-archive text-xs uppercase tracking-widest text-[#8b8479]">
          {darkBeat.eyebrow}
        </p>

        <h2
          data-reveal-card="true"
          className="mx-auto mt-6 font-sans-editorial text-2xl sm:text-4xl lg:text-[2.9rem] font-semibold leading-[1.24] tracking-[-0.025em] text-[#171615] max-w-[27ch]"
        >
          {darkBeat.manifestoParts.map((part, i) =>
            part.accent ? (
              <span
                key={i}
                className="relative inline-block font-serif-editorial italic font-bold px-1 -mx-0.5"
              >
                <span
                  aria-hidden="true"
                  data-highlight-bar="true"
                  className="absolute inset-x-0 bottom-[0.06em] top-[0.18em] origin-left rounded-[2px] bg-[#f2b705]/50 -rotate-[0.4deg]"
                />
                <span className="relative z-10">{part.text}</span>
              </span>
            ) : (
              <span key={i}>{part.text}</span>
            )
          )}
        </h2>
      </div>
    </section>
  );
}
