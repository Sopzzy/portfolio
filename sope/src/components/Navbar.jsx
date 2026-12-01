import { useState, useEffect } from 'react';
import { HugeiconsIcon } from '@hugeicons/react';
import {
  Menu01Icon,
  Cancel01Icon,
  ArrowRight01Icon,
  ArrowUpRight01Icon,
  Copy01Icon,
  Behance01Icon,
  Github01Icon,
  Linkedin01Icon,
  NewTwitterIcon,
  InstagramIcon,
} from '@hugeicons/core-free-icons';
import { profileData } from '../profileData';

export default function Navbar({ onOpenContact }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const isPast = window.scrollY > 20;
          setScrolled((prev) => (prev !== isPast ? isPast : prev));
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setIsMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(profileData.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getSocialIcon = (name) => {
    if (name.includes('Behance')) return Behance01Icon;
    if (name.includes('GitHub')) return Github01Icon;
    if (name.includes('LinkedIn')) return Linkedin01Icon;
    if (name.includes('Twitter')) return NewTwitterIcon;
    if (name.includes('Instagram')) return InstagramIcon;
    return null;
  };

  const navLinks = [
    { label: 'Frontend Projects', href: '#portfolio' },
    { label: 'Technical Services', href: '#services' },
    { label: 'About', href: '#about' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-[background-color,border-color,box-shadow,backdrop-filter] duration-200 py-4 ${
          scrolled
            ? 'bg-[#D4D3CB]/95 backdrop-blur-md border-b border-[#141414]/10 shadow-sm'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <div className="container mx-auto px-4 md:px-8 max-w-7xl flex items-center justify-between">
          {/* Logo with live circle dot */}
          <a
            href="#"
            className="flex items-center gap-2.5 text-[#141414] no-underline group"
          >
            <span className="w-2.5 h-2.5 rounded-full bg-[#141414] transition-transform duration-300 group-hover:scale-125" />
            <span className="font-bold text-lg md:text-xl tracking-wider uppercase text-[#141414]">
              {profileData.brandName}
            </span>
          </a>

          {/* Right Action: Behance link & Menu Capsule */}
          <div className="flex items-center gap-3">
            <a
              href={profileData.behanceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#141414]/25 text-[#141414] hover:bg-[#141414] hover:text-[#F8F7F4] text-xs font-bold uppercase tracking-wider transition-all"
            >
              <HugeiconsIcon icon={Behance01Icon} size={15} />
              <span>Behance</span>
              <HugeiconsIcon icon={ArrowUpRight01Icon} size={14} className="text-[#0057FF] group-hover:text-white transition-colors" />
            </a>

            <button
              onClick={() => setIsMenuOpen(true)}
              className="flex items-center gap-2 px-5 py-2 rounded-full bg-[#141414] text-[#F8F7F4] text-xs font-bold uppercase tracking-widest hover:bg-[#2C2C2C] hover:scale-105 active:scale-95 transition-all duration-200 shadow-sm hover:shadow-md cursor-pointer"
            >
              <span>MENU</span>
              <HugeiconsIcon icon={Menu01Icon} size={16} />
            </button>
          </div>
        </div>
      </header>

      {/* Slide-over Fullscreen Navigation Drawer */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-[#141414]/60 backdrop-blur-sm animate-modal-backdrop"
            onClick={() => setIsMenuOpen(false)}
          />

          {/* Drawer Content */}
          <div className="relative w-full max-w-md sm:max-w-lg h-full bg-[#151515] text-[#F8F7F4] p-6 sm:p-10 md:p-12 flex flex-col justify-between z-10 overflow-y-auto modal-scrollbar animate-slide-in-right shadow-2xl">
            {/* Drawer Header */}
            <div className="flex items-center justify-between border-b border-white/10 pb-5 sm:pb-6">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="font-bold text-xs tracking-widest text-zinc-400 uppercase">
                  Navigation
                </span>
              </div>
              <button
                onClick={() => setIsMenuOpen(false)}
                className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-black hover:rotate-90 hover:scale-110 active:scale-90 transition-all duration-300 cursor-pointer text-sm"
                aria-label="Close menu"
              >
                <HugeiconsIcon icon={Cancel01Icon} size={16} />
              </button>
            </div>

            {/* Navigation Links */}
            <nav className="my-6 sm:my-8 flex flex-col gap-3 sm:gap-4">
              {navLinks.map((link, idx) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setIsMenuOpen(false)}
                  className="group flex items-baseline justify-between py-2 border-b border-white/10 text-2xl sm:text-3xl md:text-4xl font-semibold text-zinc-300 hover:text-white no-underline transition-colors"
                >
                  <span className="group-hover:translate-x-3 transition-transform duration-300">
                    {link.label}
                  </span>
                  <span className="text-xs text-zinc-500">
                    0{idx + 1}
                  </span>
                </a>
              ))}
              <a
                href={profileData.behanceUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsMenuOpen(false)}
                className="group flex items-center justify-between py-2 border-b border-white/10 text-2xl sm:text-3xl md:text-4xl font-semibold text-[#0057FF] hover:text-white no-underline transition-colors"
              >
                <span className="group-hover:translate-x-3 transition-transform duration-300 flex items-center gap-2">
                  <HugeiconsIcon icon={Behance01Icon} size={22} className="sm:hidden" />
                  <HugeiconsIcon icon={Behance01Icon} size={26} className="hidden sm:inline" />
                  <span>Behance</span>
                  <HugeiconsIcon icon={ArrowUpRight01Icon} size={18} />
                </span>
                <span className="text-xs text-zinc-500">
                  05
                </span>
              </a>
            </nav>

            {/* Quick Contact & Info */}
            <div className="space-y-6 pt-6 border-t border-white/10">
              <div>
                <p className="text-[11px] text-zinc-400 uppercase tracking-widest mb-1.5 font-bold">
                  Direct Inquiries
                </p>
                <div className="flex items-center justify-between gap-3">
                  <a
                    href={`mailto:${profileData.email}`}
                    className="text-lg font-medium text-white hover:underline truncate"
                  >
                    {profileData.email}
                  </a>
                  <button
                    onClick={handleCopyEmail}
                    className="px-3 py-1 rounded-full bg-white/10 hover:bg-white hover:text-black text-xs transition-all cursor-pointer shrink-0 flex items-center gap-1.5"
                  >
                    <HugeiconsIcon icon={Copy01Icon} size={13} />
                    <span>{copied ? 'Copied ✓' : 'Copy'}</span>
                  </button>
                </div>
              </div>

              <div>
                <button
                  onClick={() => {
                    setIsMenuOpen(false);
                    onOpenContact();
                  }}
                  className="w-full py-3.5 rounded-full bg-white text-black text-xs font-bold uppercase tracking-widest hover:bg-zinc-200 transition-all cursor-pointer flex items-center justify-center gap-2"
                >
                  <span>Start a Project</span>
                  <HugeiconsIcon icon={ArrowRight01Icon} size={15} />
                </button>
              </div>

              {/* Socials with Hugeicons */}
              <div className="flex flex-wrap items-center gap-4 text-xs text-zinc-400">
                {profileData.socials.map((s) => {
                  const Icon = getSocialIcon(s.name);
                  return (
                    <a
                      key={s.name}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-white transition-colors flex items-center gap-1"
                    >
                      {Icon && <HugeiconsIcon icon={Icon} size={14} />}
                      <span>{s.name}</span>
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
