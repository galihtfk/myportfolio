import React, { useEffect, useState } from 'react';
import { portfolioData } from '../../data/portfolioData';

const PILL_LINKS = [
  { id: 'top', label: 'Home', href: '#top' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export function Masthead() {
  const [activeId, setActiveId] = useState('top');

  useEffect(() => {
    const sections = PILL_LINKS.map((item) => document.getElementById(item.id)).filter(Boolean);
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-30% 0px -45% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* Minimal Top Bar (Wordmark Only) */}
      <header className="relative z-40 mx-auto flex max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12 pt-6 pb-2">
        <a
          href="#top"
          className="font-serif-editorial text-lg sm:text-[1.35rem] font-bold tracking-[-0.025em] leading-none text-[#171615] transition-opacity hover:opacity-75"
        >
          {portfolioData.meta.name}
        </a>
      </header>

      {/* Decoupled Floating Bottom Pill Navigation (Karolina Hess Clean Style) */}
      <nav
        aria-label="Primary navigation"
        className="fixed bottom-5 left-1/2 z-50 -translate-x-1/2"
      >
        <div className="flex items-center gap-1 rounded-full border border-[#171615]/10 bg-[#faf8f3]/92 p-1.5 shadow-[0_12px_32px_rgba(23,22,21,0.12)] backdrop-blur-md">
          {PILL_LINKS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={() => setActiveId(item.id)}
                className={`rounded-full px-3.5 sm:px-4 py-2 text-xs font-semibold tracking-wide transition-colors duration-150 ${
                  isActive
                    ? 'bg-[#f2b705] text-[#171615]'
                    : 'text-[#686259] hover:text-[#171615]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </div>
      </nav>
    </>
  );
}
