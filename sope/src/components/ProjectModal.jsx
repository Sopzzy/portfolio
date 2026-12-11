import { useEffect } from 'react';
import { HugeiconsIcon } from '@hugeicons/react';
import BrowserMockup from './BrowserMockup';
import {
  Cancel01Icon,
  ArrowUpRight01Icon,
  ArrowLeft01Icon,
  ArrowRight01Icon,
  CheckmarkCircle01Icon,
} from '@hugeicons/core-free-icons';

export default function ProjectModal({ project, onClose, onOpenContact }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (project) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 md:p-8 overflow-hidden">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#141414]/75 backdrop-blur-md animate-modal-backdrop"
        onClick={onClose}
      />

      {/* Modal Container */}
      <div className="relative w-full max-w-4xl bg-[#E5E3DC] text-[#141414] rounded-2xl sm:rounded-3xl p-5 sm:p-8 md:p-10 z-10 my-auto shadow-2xl border border-white/40 max-h-[92vh] overflow-y-auto modal-scrollbar animate-modal-pop">
        
        {/* Top Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 sm:top-5 right-4 sm:right-5 w-9 h-9 rounded-full bg-[#141414] text-white flex items-center justify-center hover:bg-[#333333] hover:rotate-90 hover:scale-110 active:scale-90 transition-all duration-300 cursor-pointer shadow-md z-20"
          aria-label="Close modal"
        >
          <HugeiconsIcon icon={Cancel01Icon} size={16} />
        </button>

        {/* Metadata Header */}
        <div className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#5A5954] mb-2 sm:mb-3 pr-10">
          <span>{project.year}</span>
          <span>•</span>
          <span>{project.category}</span>
          <span>•</span>
          <span className="text-emerald-700 font-semibold">{project.details.metrics}</span>
        </div>

        {/* Title & Subtitle */}
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-3 sm:gap-4 mb-1 sm:mb-2">
          <h2 className="font-bold text-2xl sm:text-4xl md:text-5xl uppercase tracking-tight text-[#141414]">
            {project.title}
          </h2>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#141414] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#333] transition-all self-start sm:self-auto"
            >
              <span>Launch on Vercel</span>
              <HugeiconsIcon icon={ArrowUpRight01Icon} size={13} className="text-white" />
            </a>
          )}
        </div>

        <p className="text-base sm:text-xl text-[#5A5954] mb-6 sm:mb-8 font-normal">
          {project.subtitle}
        </p>

        {/* Hero Visual Preview */}
        <div className="w-full h-[200px] sm:h-[320px] md:h-[400px] rounded-xl sm:rounded-2xl overflow-hidden mb-6 sm:mb-8 bg-[#151515] relative shadow-lg">
          <div className="absolute inset-x-3 top-3 -bottom-2 sm:inset-x-6 sm:top-6 md:inset-x-8 md:top-8">
            <BrowserMockup
              shot={project.shot}
              url={project.liveUrl}
              title={project.title}
              loading="eager"
              sizes="(min-width: 1024px) 880px, calc(100vw - 64px)"
              className="rounded-t-lg"
            />
          </div>
        </div>

        {/* Quick Specs Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 py-6 border-y border-[#141414]/15 mb-8">
          <div>
            <h4 className="text-[11px] uppercase tracking-widest text-[#7A7870] font-bold mb-1">
              Client / Project
            </h4>
            <p className="font-bold text-sm sm:text-base text-[#141414]">
              {project.details.client}
            </p>
          </div>
          <div>
            <h4 className="text-[11px] uppercase tracking-widest text-[#7A7870] font-bold mb-1">
              Role &amp; Frontend Scope
            </h4>
            <p className="font-bold text-sm sm:text-base text-[#141414]">
              {project.details.role}
            </p>
          </div>
          <div>
            <h4 className="text-[11px] uppercase tracking-widest text-[#7A7870] font-bold mb-1">
              Key Metric
            </h4>
            <p className="font-bold text-sm sm:text-base text-emerald-700">
              {project.details.metrics}
            </p>
          </div>
        </div>

        {/* Challenge & Solution Architecture */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          <div className="p-5 rounded-2xl bg-[#DCD9D0]/70 border border-[#141414]/10">
            <h3 className="font-bold text-sm uppercase tracking-wider text-[#141414] mb-2 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-amber-500" />
              The Frontend Challenge
            </h3>
            <p className="text-sm text-[#4A4944] leading-relaxed">
              {project.challenge || project.summary}
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-[#DCD9D0]/70 border border-[#141414]/10">
            <h3 className="font-bold text-sm uppercase tracking-wider text-[#141414] mb-2 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              The Technical Solution &amp; UI/UX
            </h3>
            <p className="text-sm text-[#4A4944] leading-relaxed">
              {project.solution || project.summary}
            </p>
          </div>
        </div>

        {/* Deliverables Checklist */}
        <div className="mb-8">
          <h4 className="text-xs uppercase tracking-widest text-[#7A7870] font-bold mb-3">
            Frontend Architecture &amp; Deliverables
          </h4>
          <div className="flex flex-wrap gap-2">
            {project.details.deliverables.map((item, idx) => (
              <span
                key={idx}
                className="px-3.5 py-1.5 rounded-full bg-[#DCD9D0] text-xs font-bold text-[#141414] border border-[#141414]/10 flex items-center gap-1.5"
              >
                <HugeiconsIcon icon={CheckmarkCircle01Icon} size={14} className="text-emerald-700" />
                <span>{item}</span>
              </span>
            ))}
          </div>
        </div>

        {/* Design System Swatches & Typography */}
        {project.details.colors && (
          <div className="mb-10 p-5 rounded-2xl bg-[#DCD9D0]/50 border border-[#141414]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h4 className="text-[11px] uppercase tracking-widest text-[#7A7870] font-bold mb-2">
                Color Palette
              </h4>
              <div className="flex items-center gap-2">
                {project.details.colors.map((color) => (
                  <div
                    key={color}
                    className="w-7 h-7 rounded-full border border-black/20 shadow-sm"
                    style={{ backgroundColor: color }}
                    title={color}
                  />
                ))}
              </div>
            </div>

            {project.details.fonts && (
              <div>
                <h4 className="text-[11px] uppercase tracking-widest text-[#7A7870] font-bold mb-2">
                  Typography Pairing
                </h4>
                <div className="flex items-center gap-2">
                  {project.details.fonts.map((f) => (
                    <span
                      key={f}
                      className="px-3 py-1 rounded-md bg-[#C8C7BF] text-[11px] font-semibold text-[#141414]"
                    >
                      {f}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 sm:gap-4 pt-6 border-t border-[#141414]/15">
          <button
            onClick={onClose}
            className="w-full sm:w-auto px-6 py-3 rounded-full border border-[#141414]/20 text-xs font-bold uppercase tracking-wider hover:bg-[#141414] hover:text-white transition-all cursor-pointer flex items-center justify-center gap-2"
          >
            <HugeiconsIcon icon={ArrowLeft01Icon} size={15} />
            <span>Back to Projects</span>
          </button>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3 w-full sm:w-auto">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-6 py-3.5 rounded-full bg-[#141414] text-white text-xs font-bold uppercase tracking-widest hover:bg-[#333] transition-all text-center inline-flex items-center justify-center gap-2"
              >
                <span>Launch Live App</span>
                <HugeiconsIcon icon={ArrowUpRight01Icon} size={14} className="text-white" />
              </a>
            )}

            <button
              onClick={() => {
                onClose();
                onOpenContact();
              }}
              className="w-full sm:w-auto btn-primary cursor-pointer flex items-center justify-center gap-2"
            >
              <span>Discuss Similar Project</span>
              <span className="arrow-circle">
                <HugeiconsIcon icon={ArrowRight01Icon} size={14} />
              </span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
