import { useState, useEffect } from 'react';
import { HugeiconsIcon } from '@hugeicons/react';
import {
  ArrowRight01Icon,
  ArrowUpRight01Icon,
  ArrowUp01Icon,
  Behance01Icon,
  Github01Icon,
  Linkedin01Icon,
  NewTwitterIcon,
  InstagramIcon,
} from '@hugeicons/core-free-icons';
import { profileData } from '../profileData';

export default function Footer({ onOpenContact }) {
  const [time, setTime] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString('en-US', {
          hour: '2-digit',
          minute: '2-digit',
          timeZone: 'Africa/Lagos',
        })
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 10000);
    return () => clearInterval(interval);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const getSocialIcon = (name) => {
    if (name.includes('Behance')) return Behance01Icon;
    if (name.includes('GitHub')) return Github01Icon;
    if (name.includes('LinkedIn')) return Linkedin01Icon;
    if (name.includes('Twitter')) return NewTwitterIcon;
    if (name.includes('Instagram')) return InstagramIcon;
    return null;
  };

  return (
    <footer id="contact" className="bg-[#141414] text-[#F8F7F4] pt-14 sm:pt-20 pb-10 sm:pb-12 relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-8 max-w-7xl">
        
        {/* Main CTA Section */}
        <div className="pb-12 sm:pb-16 border-b border-white/10 flex flex-col lg:flex-row lg:items-center justify-between gap-8 reveal reveal-delay-100">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-zinc-400 block mb-2">
              LOOKING FOR A FRONTEND DEVELOPER &amp; UI/UX DESIGNER?
            </span>
            <h2 className="font-bold text-3xl sm:text-5xl lg:text-6xl uppercase tracking-tight text-white leading-[1.08] break-words">
              LET'S BUILD SOMETHING <br className="hidden sm:inline" />
              <span className="text-zinc-400 font-semibold">
                EXTRAORDINARY.
              </span>
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 w-full sm:w-auto">
            <button
              onClick={onOpenContact}
              className="group px-7 py-3.5 sm:py-4 rounded-full bg-white text-black text-xs font-bold uppercase tracking-widest hover:bg-zinc-200 transition-all duration-300 cursor-pointer shadow-lg hover:scale-105 active:scale-95 flex items-center justify-center gap-2"
            >
              <span>Get In Touch</span>
              <HugeiconsIcon icon={ArrowRight01Icon} size={15} className="group-hover:translate-x-1 transition-transform duration-300" />
            </button>
            <a
              href={profileData.behanceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-7 py-3.5 sm:py-4 rounded-full border border-white/25 text-white text-xs font-bold uppercase tracking-widest hover:bg-white hover:text-black hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer inline-flex items-center justify-center gap-2 group"
            >
              <HugeiconsIcon icon={Behance01Icon} size={16} />
              <span>Behance</span>
              <HugeiconsIcon icon={ArrowUpRight01Icon} size={15} className="text-[#0057FF] group-hover:text-black group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300" />
            </a>
          </div>
        </div>

        {/* Big Typographic Watermark */}
        <div className="py-8 sm:py-10 border-b border-white/10 text-center overflow-hidden reveal reveal-delay-200">
          <span className="font-bold text-[12vw] sm:text-[10vw] leading-none tracking-tighter text-white/5 uppercase select-none block transition-opacity duration-700 hover:text-white/10">
            {profileData.brandName}
          </span>
        </div>

        {/* Footer Meta Row */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-5 sm:gap-6 text-xs text-zinc-400 text-center md:text-left">
          
          <div className="flex items-center gap-2.5">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="tracking-wide">
              LAGOS, NIGERIA ({time || '03:00 PM'} WAT) • WORLDWIDE REMOTE
            </span>
          </div>

          {/* Social Links with Hugeicons */}
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-5">
            {profileData.socials.map((s) => {
              const Icon = getSocialIcon(s.name);
              return (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white hover:-translate-y-0.5 transition-all duration-200 flex items-center gap-1.5 py-1"
                >
                  {Icon && <HugeiconsIcon icon={Icon} size={15} />}
                  <span>{s.name}</span>
                </a>
              );
            })}
          </div>

          {/* Copyright & Back to Top */}
          <div className="flex items-center justify-center gap-4 sm:gap-5">
            <span>© {new Date().getFullYear()} {profileData.fullName}. All rights reserved.</span>
            <button
              onClick={scrollToTop}
              className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-black hover:-translate-y-1 active:scale-90 transition-all duration-300 cursor-pointer shadow-sm shrink-0"
              title="Back to Top"
              aria-label="Back to Top"
            >
              <HugeiconsIcon icon={ArrowUp01Icon} size={16} />
            </button>
          </div>

        </div>

      </div>
    </footer>
  );
}
