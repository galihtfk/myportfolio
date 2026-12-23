import React from 'react';
import { ArrowDown } from 'lucide-react';
import { portfolioData } from '../../data/portfolioData';

export function HeroDossier() {
  const { meta, hero } = portfolioData;

  return (
    <section
      id="top"
      className="relative flex min-h-[calc(100svh-80px)] flex-col justify-between overflow-hidden px-5 sm:px-8 lg:px-12 pt-8 pb-24 sm:pb-12"
      style={{ perspective: '1200px' }}
    >
      {/* Left-Side Monumental Angled B&W Building Backdrop Cutout */}
      <div
        data-hero-exit="building"
        aria-hidden="true"
        className="pointer-events-none select-none hidden md:block absolute -left-32 lg:-left-28 xl:-left-24 top-4 lg:top-6 w-[430px] lg:w-[530px] xl:w-[590px] z-0"
        style={{ transformStyle: 'preserve-3d' }}
      >
        <div data-hero-enter="building" className="origin-bottom-left -rotate-[2deg]">
          <img
            src={hero.buildingCutoutSrc}
            alt=""
            className="block w-full h-auto -scale-x-100 opacity-[0.88]"
            style={{
              filter:
                'drop-shadow(0 18px 26px rgba(23, 22, 21, 0.16)) drop-shadow(0 4px 8px rgba(23, 22, 21, 0.09))',
            }}
          />
        </div>
      </div>

      {/* Right-Side B&W UN Building with Full-Color Blue UN Flag Paper Cutout */}
      <div
        data-hero-exit="un-building"
        aria-hidden="true"
        className="pointer-events-none select-none hidden md:block absolute -right-24 lg:-right-20 xl:-right-12 top-2 lg:top-0 w-[300px] lg:w-[390px] xl:w-[440px] z-0"
        style={{ transformStyle: 'preserve-3d' }}
      >
        <div data-hero-enter="un-building" className="origin-bottom-right rotate-[2deg]">
          <img
            src={hero.unBuildingCutoutSrc}
            alt=""
            className="block w-full h-auto opacity-[0.94]"
            style={{
              filter:
                'drop-shadow(0 18px 26px rgba(23, 22, 21, 0.18)) drop-shadow(0 4px 8px rgba(23, 22, 21, 0.1))',
            }}
          />
        </div>
      </div>

      {/* Open-Canvas Centerpiece: Layered Paper-Cutout Entrance & Scroll-Exit */}
      <div className="relative z-20 mx-auto my-auto flex w-full max-w-6xl flex-col items-center justify-center py-6 sm:py-10">
        <h1 className="sr-only">
          {meta.name} — {hero.lineOne} {hero.lineTwo}
        </h1>

        <div className="relative flex w-full flex-col items-center justify-center">
          {/* Background Display Line 1 ("Global") */}
          <div
            aria-hidden="true"
            data-hero-exit="word-top"
            className="pointer-events-none select-none z-10 overflow-hidden py-1"
          >
            <div
              data-hero-enter="word-top"
              className="text-center font-sans-editorial text-[4rem] sm:text-[6.8rem] md:text-[8.5rem] lg:text-[10.5rem] font-extrabold leading-[0.86] tracking-[-0.045em] text-[#171615]"
            >
              {hero.lineOne}
            </div>
          </div>

          {/* Hand-Cut White Paper Silhouette Portrait Overlapping Type */}
          <div
            data-hero-exit="portrait"
            className="relative z-20 -mt-3 sm:-mt-8 md:-mt-10 lg:-mt-12 w-[240px] sm:w-[300px] md:w-[340px] lg:w-[375px]"
            style={{ transformStyle: 'preserve-3d' }}
          >
            <div data-hero-enter="portrait" className="origin-bottom">
              <img
                src={meta.portraitPaperCutColorSrc}
                alt={`${meta.name} hand-cut editorial color paper portrait`}
                className="block w-full h-auto"
                style={{
                  filter:
                    'drop-shadow(0 16px 22px rgba(23, 22, 21, 0.22)) drop-shadow(0 3px 6px rgba(23, 22, 21, 0.14))',
                }}
              />
            </div>
          </div>

          {/* Foreground Display Line 2 — Matching Hand-Cut White Paper Sticker Cutout */}
          <div
            aria-hidden="true"
            data-hero-exit="word-bottom"
            className="pointer-events-none select-none relative z-30 -mt-12 sm:-mt-16 md:-mt-20 lg:-mt-24 w-[min(94vw,780px)] flex justify-center"
            style={{ transformStyle: 'preserve-3d' }}
          >
            <div data-hero-enter="word-bottom" className="w-full origin-center">
              <svg
                viewBox="0 0 860 170"
                className="w-full h-auto overflow-visible"
                style={{
                  filter:
                    'drop-shadow(0 14px 18px rgba(23, 22, 21, 0.24)) drop-shadow(0 3px 6px rgba(23, 22, 21, 0.14))',
                }}
              >
                <defs>
                  <filter id="scissorPaperEdge" x="-8%" y="-15%" width="116%" height="130%">
                    <feTurbulence
                      type="fractalNoise"
                      baseFrequency="0.035"
                      numOctaves="2"
                      seed="7"
                      result="noise"
                    />
                    <feDisplacementMap
                      in="SourceGraphic"
                      in2="noise"
                      scale="3.2"
                      xChannelSelector="R"
                      yChannelSelector="G"
                    />
                  </filter>
                </defs>

                <g transform="rotate(-1.2 430 85)">
                  <g filter="url(#scissorPaperEdge)">
                    <text
                      x="430"
                      y="122"
                      textAnchor="middle"
                      fill="#e4ddd0"
                      stroke="#e4ddd0"
                      strokeWidth="32"
                      strokeLinejoin="round"
                      strokeLinecap="round"
                      style={{
                        fontFamily: "'Playfair Display', Georgia, serif",
                        fontStyle: 'italic',
                        fontWeight: 800,
                        fontSize: '116px',
                        letterSpacing: '-0.03em',
                      }}
                    >
                      {hero.lineTwo}
                    </text>
                    <text
                      x="430"
                      y="122"
                      textAnchor="middle"
                      fill="#fcfbf7"
                      stroke="#fcfbf7"
                      strokeWidth="28"
                      strokeLinejoin="round"
                      strokeLinecap="round"
                      style={{
                        fontFamily: "'Playfair Display', Georgia, serif",
                        fontStyle: 'italic',
                        fontWeight: 800,
                        fontSize: '116px',
                        letterSpacing: '-0.03em',
                      }}
                    >
                      {hero.lineTwo}
                    </text>
                  </g>

                  <text
                    x="430"
                    y="122"
                    textAnchor="middle"
                    fill="#171615"
                    style={{
                      fontFamily: "'Playfair Display', Georgia, serif",
                      fontStyle: 'italic',
                      fontWeight: 800,
                      fontSize: '116px',
                      letterSpacing: '-0.03em',
                    }}
                  >
                    {hero.lineTwo}
                  </text>
                </g>
              </svg>
            </div>
          </div>
        </div>

        {/* Single Quiet Editorial Subtitle */}
        <div data-hero-exit="meta">
          <p
            data-hero-enter="meta"
            className="mt-7 sm:mt-9 max-w-[44ch] text-center text-sm sm:text-base leading-relaxed text-[#686259]"
          >
            {hero.subtitle}
          </p>
        </div>
      </div>

      {/* Minimal Bottom-Left Scroll Cue */}
      <div
        data-hero-exit="meta"
        className="relative z-30 mx-auto flex w-full max-w-[1440px] items-center justify-start pt-4"
      >
        <div data-hero-enter="meta">
          <a
            href="#about"
            aria-label="Scroll to about section"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#171615]/20 bg-[#f3efe7]/92 text-[#171615] backdrop-blur-sm transition-colors hover:border-[#171615] hover:bg-[#171615] hover:text-[#f3efe7]"
          >
            <ArrowDown className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
