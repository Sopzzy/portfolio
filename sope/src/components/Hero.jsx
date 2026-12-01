
import { HugeiconsIcon } from '@hugeicons/react';
import {
  ArrowRight01Icon,
  ArrowUpRight01Icon,
  Award01Icon,
  Rocket01Icon,
  StarIcon,
  Globe02Icon,
} from '@hugeicons/core-free-icons';
import { heroPortrait } from '../assetsData';
import { profileData } from '../profileData';

export default function Hero({ onOpenContact }) {
  const statIcons = [Award01Icon, Rocket01Icon, StarIcon, Globe02Icon];

  return (
    <section className="pt-28 pb-16 md:pt-36 md:pb-20 overflow-hidden relative bg-[#D4D3CB]">
      <div className="container mx-auto px-4 md:px-8 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-6 lg:gap-6 items-center">
          
          {/* Left Column: Greeting, Headline & CTA */}
          <div className="md:col-span-7 lg:col-span-4 flex flex-col items-start pr-0 lg:pr-2 z-10">
            <span className="text-xl sm:text-2xl md:text-3xl text-[#141414] mb-2 tracking-tight font-medium animate-hero-fade [animation-delay:100ms]">
              {profileData.heroGreeting}
            </span>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[0.94] mb-5 sm:mb-6 text-[#141414] animate-hero-fade [animation-delay:200ms]">
              <span className="uppercase block transition-transform duration-300 hover:translate-x-1">
                {profileData.titleLines.line1}
              </span>
              <span className="font-semibold block my-1 text-[#4A4944] transition-transform duration-300 hover:translate-x-1">
                {profileData.titleLines.line2}
              </span>
              <span className="uppercase block transition-transform duration-300 hover:translate-x-1">
                {profileData.titleLines.line3}
              </span>
            </h1>

            <p className="text-[#4A4944] text-sm sm:text-base leading-relaxed mb-6 sm:mb-8 max-w-sm animate-hero-fade [animation-delay:300ms]">
              {profileData.tagline}
            </p>

            <div className="flex flex-wrap items-center gap-3 animate-hero-fade [animation-delay:400ms]">
              <button
                onClick={onOpenContact}
                className="btn-primary group cursor-pointer active:scale-95 transition-transform"
              >
                <span>CONTACT ME</span>
                <span className="arrow-circle group-hover:translate-x-1 transition-transform duration-300">
                  <HugeiconsIcon icon={ArrowRight01Icon} size={15} />
                </span>
              </button>

              <a
                href={profileData.behanceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group px-5 sm:px-6 py-3 sm:py-3.5 rounded-full border border-[#141414]/25 text-xs font-bold uppercase tracking-wider text-[#141414] hover:bg-[#141414] hover:text-white hover:border-[#141414] transition-all duration-300 inline-flex items-center gap-1.5 active:scale-95"
              >
                <span>Behance</span>
                <HugeiconsIcon icon={ArrowUpRight01Icon} size={14} className="text-[#0057FF] group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300" />
              </a>
            </div>
          </div>

          {/* Center Column: Clean Architectural Arch/Dome Frame */}
          <div className="md:col-span-5 lg:col-span-5 flex justify-center items-center relative my-2 md:my-0 animate-hero-fade [animation-delay:250ms]">
            <div className="hero-arch-bg flex items-center justify-center animate-hero-float shadow-xl hover:shadow-2xl transition-shadow duration-500">
              <div className="hero-arch-inner group">
                <img
                  src={heroPortrait}
                  alt={`${profileData.fullName} — ${profileData.role}`}
                  decoding="async"
                  fetchPriority="high"
                  className="w-full h-full object-cover object-[center_28%] scale-[1.08] transition-transform duration-700 ease-out group-hover:scale-[1.14] will-change-transform"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent pointer-events-none transition-opacity duration-500 group-hover:opacity-75" />
              </div>
            </div>
          </div>

          {/* Right Column / Bottom Banner on Tablet: Key Metric Stats */}
          <div className="md:col-span-12 lg:col-span-3 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-1 gap-3 sm:gap-4 lg:gap-0 lg:space-y-6 pt-6 md:pt-8 lg:pt-0 border-t border-[#141414]/15 lg:border-t-0 pl-0 lg:pl-8 text-left animate-hero-fade [animation-delay:350ms]">
            {profileData.stats.map((stat, idx) => {
              const StatIcon = statIcons[idx % statIcons.length];
              return (
                <div
                  key={idx}
                  className="group p-3.5 sm:p-4 lg:p-0 rounded-2xl lg:rounded-none bg-[#C8C7BF]/35 lg:bg-transparent lg:border-b lg:border-[#141414]/15 lg:pb-4 lg:last:border-b-0 cursor-default hover:bg-[#C8C7BF]/60 lg:hover:bg-transparent transition-all duration-300 border border-[#141414]/10 lg:border-0"
                >
                  <div className="flex items-center justify-between mb-1 lg:mb-0">
                    <div className="font-bold text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-[#141414] tracking-tight group-hover:translate-x-1 lg:group-hover:translate-x-2 transition-transform duration-300">
                      {stat.value}
                    </div>
                    <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#C8C7BF]/60 border border-[#141414]/15 flex items-center justify-center text-[#141414]/70 group-hover:text-white group-hover:bg-[#141414] group-hover:border-[#141414] group-hover:rotate-12 transition-all duration-300 shadow-sm shrink-0">
                      <HugeiconsIcon icon={StatIcon} size={15} />
                    </div>
                  </div>
                  <div className="text-[11px] sm:text-xs font-semibold text-[#5A5954] mt-0.5 tracking-wide uppercase group-hover:text-[#141414] transition-colors duration-200">
                    {stat.label}
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
