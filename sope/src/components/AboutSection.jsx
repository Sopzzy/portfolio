
import { HugeiconsIcon } from '@hugeicons/react';
import { ArrowRight01Icon, ArrowUpRight01Icon } from '@hugeicons/core-free-icons';
import { profileData } from '../profileData';

export default function AboutSection({ onOpenContact }) {
  return (
    <section id="about" className="py-16 sm:py-20 md:py-24 border-b border-[#141414]/15 bg-[#D4D3CB]">
      <div className="container mx-auto px-4 md:px-8 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start">
          
          {/* Left Column: Monumental Headline */}
          <div className="lg:col-span-6 reveal reveal-delay-100">
            <span className="text-xs font-bold uppercase tracking-widest text-[#141414] block mb-3">
              Frontend Development &amp; UI/UX
            </span>
            <h2 className="font-bold text-3xl sm:text-5xl lg:text-6xl text-[#141414] uppercase tracking-tight leading-[1.05]">
              CRAFTING MODERN <br className="hidden sm:inline" />
              WEB APPS &amp; INTUITIVE <br className="hidden sm:inline" />
              USER EXPERIENCES
            </h2>
          </div>

          {/* Right Column: Story & Narrative */}
          <div className="lg:col-span-6 flex flex-col space-y-5 sm:space-y-6 reveal reveal-delay-200">
            <p className="font-semibold text-lg sm:text-xl md:text-2xl text-[#141414] leading-snug">
              {profileData.bioLead}
            </p>

            <p className="text-sm sm:text-base md:text-lg text-[#5A5954] leading-relaxed">
              {profileData.bioBody}
            </p>

            <div className="pt-2 sm:pt-4 flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6">
              <button
                onClick={onOpenContact}
                className="btn-primary group cursor-pointer flex items-center gap-2 active:scale-95 transition-transform"
              >
                <span>WORK TOGETHER</span>
                <span className="arrow-circle group-hover:translate-x-1 transition-transform duration-300">
                  <HugeiconsIcon icon={ArrowRight01Icon} size={14} />
                </span>
              </button>

              <a
                href={profileData.behanceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group text-xs font-bold uppercase tracking-wider text-[#141414] hover:text-[#0057FF] transition-colors inline-flex items-center gap-1.5 active:scale-95 py-2"
              >
                <span>Explore Behance Showcase</span>
                <HugeiconsIcon icon={ArrowUpRight01Icon} size={14} className="text-[#0057FF] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
              </a>

              <div className="text-xs font-medium text-[#6A6962] flex items-center gap-2 py-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-pulse" />
                <span>{profileData.location}</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
