import React from 'react';
import { portfolioData } from '../../data/portfolioData';
import { LogoLoop } from '../editorial/LogoLoop';

export function ToolsLoop() {
  const { toolsStack } = portfolioData;

  return (
    <section
      id="tools"
      aria-label="Tools and AI Stack"
      className="relative pt-6 pb-16 sm:pt-8 sm:pb-20 px-5 sm:px-8 lg:px-12"
    >
      <div className="mx-auto max-w-5xl">
        <div className="mb-8 sm:mb-10 text-center">
          <p className="font-mono-archive text-xs uppercase tracking-widest text-[#8b8479]">
            {toolsStack.eyebrow}
          </p>
        </div>

        <div data-reveal-card="true" className="py-2">
          <LogoLoop
            logos={toolsStack.logos}
            speed={64}
            direction="left"
            logoHeight={48}
            gap={120}
            pauseOnHover
            scaleOnHover
            fadeOut
            fadeOutWidth={0.12}
            muted={0.28}
            labels="below"
            draggable
            scrollBoost={0.12}
            ariaLabel="AI Agents and engineering tools stack"
            className="text-[#171615]"
          />
        </div>
      </div>
    </section>
  );
}
