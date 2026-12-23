import React, { useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { portfolioData } from '../../data/portfolioData';
import { EditorialArtwork } from '../editorial/EditorialArtwork';

export function WorksArchive({ onSelectProject }) {
  const { works } = portfolioData;
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return works.projects;
    return works.projects.filter((p) => p.category === activeCategory);
  }, [activeCategory, works.projects]);

  return (
    <section id="projects" className="relative pt-24 pb-12 sm:pt-36 sm:pb-16 px-5 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-[1380px]">
        {/* Quiet Section Top Bar: Title + Subtle Text Filter Pills (No Boxy Chrome) */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14 sm:mb-20">
          <h2 className="font-sans-editorial text-4xl sm:text-6xl lg:text-7xl font-bold tracking-[-0.035em] text-[#171615]">
            {works.heading}
          </h2>

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-1.5"
          >
            {works.categories.map((cat) => {
              const active = cat === activeCategory;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(cat)}
                  className={`rounded-full px-3.5 py-1.5 text-xs sm:text-sm font-medium transition-colors duration-150 cursor-pointer active:scale-[0.97] ${
                    active
                      ? 'bg-[#171615] text-[#f3efe7]'
                      : 'text-[#686259] hover:bg-[#171615]/6 hover:text-[#171615]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Borderless Asymmetric Staggered Gallery (Zero Boxy Cards!) */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-y-16 sm:gap-y-24 md:gap-x-10 lg:gap-x-14 items-start">
          {filteredProjects.map((project, idx) => {
            // Balanced 3-project asymmetric rhythm (7 left / 5 offset right / 8 centered flagship)
            const layoutClass =
              filteredProjects.length === 1
                ? 'md:col-span-8 md:col-start-3'
                : idx === 0
                  ? 'md:col-span-7'
                  : idx === 1
                    ? 'md:col-span-5 md:mt-24'
                    : 'md:col-span-8 md:col-start-3';

            return (
              <article
                key={project.id}
                data-reveal-card="true"
                className={`${layoutClass} group`}
              >
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  aria-label={`Open case study: ${project.title}`}
                  className="block w-full text-left cursor-pointer focus-visible:outline-2"
                >
                  {/* Pure Borderless Rounded Project Video / Editorial Collage */}
                  <div
                    className={`relative overflow-hidden rounded-[16px] sm:rounded-[20px] ${
                      project.aspect || 'aspect-[4/3]'
                    } bg-[#eae4d8] shadow-[0_14px_34px_-16px_rgba(23,22,21,0.16)]`}
                  >
                    <EditorialArtwork
                      project={project}
                      className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                    />

                    {/* Subtle Floating View Cue on Hover Only */}
                    <span className="pointer-events-none absolute right-4 bottom-4 inline-flex items-center gap-1 rounded-full bg-[#171615]/88 px-3.5 py-1.5 text-xs font-medium text-[#f3efe7] opacity-0 translate-y-1 transition-all duration-200 group-hover:opacity-100 group-hover:translate-y-0">
                      <span>Inspect</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </div>

                  {/* Single Quiet Micro-Footer Line Directly Beneath Artwork */}
                  <div className="mt-4 flex items-baseline justify-between gap-4 px-0.5">
                    <h3 className="font-sans-editorial text-base sm:text-lg font-semibold tracking-[-0.015em] text-[#171615] group-hover:opacity-75 transition-opacity">
                      {project.title}
                    </h3>
                    <span className="shrink-0 text-xs sm:text-sm text-[#8b8479]">
                      {project.subtitleTag}
                    </span>
                  </div>
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
