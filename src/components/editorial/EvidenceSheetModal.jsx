import React, { useEffect } from 'react';
import { ExternalLink, X } from 'lucide-react';

export function EvidenceSheetModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="evidence-modal-title"
      className="fixed inset-0 z-[70] flex items-center justify-center bg-[#141416]/75 p-3 sm:p-6 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="surface-paper-clean relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-[20px] p-6 sm:p-10 shadow-[0_30px_80px_rgba(0,0,0,0.4)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Clean Minimal Header */}
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2
              id="evidence-modal-title"
              className="font-sans-editorial text-2xl sm:text-4xl font-bold tracking-[-0.025em] text-[#171615]"
            >
              {project.caseNo} · {project.title}
            </h2>
            <p className="mt-2 text-sm text-[#686259]">
              {project.client} — {project.role} ({project.duration})
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#171615]/15 text-[#171615] hover:bg-[#171615] hover:text-[#f3efe7] cursor-pointer transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Full-Resolution Scrubbable Demo Video */}
        {project.video && (
          <div className="mt-7 overflow-hidden rounded-[14px] border border-[#171615]/12 bg-[#141416] shadow-[0_18px_40px_rgba(23,22,21,0.18)]">
            <video
              src={project.video}
              poster={project.image}
              controls
              autoPlay
              muted
              loop
              playsInline
              className="block w-full aspect-video object-contain bg-[#141416]"
            />
          </div>
        )}

        {/* Clean Borderless 3-Column Editorial Notes */}
        <div className="mt-9 grid grid-cols-1 md:grid-cols-3 gap-7 border-t border-[#171615]/12 pt-7">
          <div>
            <div className="font-mono-archive text-[11px] uppercase tracking-wider text-[#8b8479]">
              01. Problem
            </div>
            <p className="mt-2 text-sm leading-relaxed text-[#38342f]">{project.problem}</p>
          </div>

          <div>
            <div className="font-mono-archive text-[11px] uppercase tracking-wider text-[#8b8479]">
              02. Approach
            </div>
            <p className="mt-2 text-sm leading-relaxed text-[#38342f]">{project.approach}</p>
          </div>

          <div>
            <div className="font-mono-archive text-[11px] uppercase tracking-wider text-[#8b8479]">
              03. Outcome
            </div>
            <p className="mt-2 text-sm leading-relaxed text-[#38342f]">{project.outcome}</p>
          </div>
        </div>

        {/* Clean Action Pills */}
        <div className="mt-8 flex items-center justify-end gap-2.5 border-t border-[#171615]/12 pt-6">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-pill btn-pill-dark !text-xs"
            >
              <span>Live Demo</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          )}
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noreferrer"
            className={`btn-pill !text-xs ${
              project.liveUrl ? 'btn-pill-ghost' : 'btn-pill-dark'
            }`}
          >
            <span>View on GitHub</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
}
