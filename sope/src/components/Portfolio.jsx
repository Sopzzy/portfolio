import { useState } from 'react';
import { HugeiconsIcon } from '@hugeicons/react';
import {
  ArrowRight01Icon,
  ArrowUpRight01Icon,
  CodeIcon,
} from '@hugeicons/core-free-icons';
import {
  wanderlustShot,
  luxebeautyShot,
  skycastShot,
  spotlessShot,
  plusoneShot,
} from '../assetsData';
import BrowserMockup from './BrowserMockup';
import { profileData } from '../profileData';

export default function Portfolio({ onSelectProject }) {
  const [activeFilter, setActiveFilter] = useState('ALL');

  const projects = [
    {
      id: 'plusone',
      title: 'PLUSONE',
      subtitle: 'Companion Booking Platform for Lagos',
      year: '2026',
      category: 'Full-Stack Web App',
      filter: 'WEB APPS',
      liveUrl: 'https://plusone-xi.vercel.app/',
      shot: plusoneShot,
      summary:
        'A full-stack booking platform where guests find a friendly, platonic companion for weddings, dinners, birthdays and film nights in Lagos, with companion, customer and admin dashboards.',
      challenge:
        'Booking a stranger as company needs trust: verified identities, clear availability, safe public venues and a review team that can step in, all on top of an existing live database.',
      solution:
        'Built a Next.js 16 app on Supabase with row-level security and database functions: ID verification, weekly companion availability enforced in the database, booking requests, reviews, reports and an admin console.',
      details: {
        client: 'PlusOne (own product)',
        role: 'Full-Stack Developer & UI/UX',
        deliverables: [
          'Next.js 16 App Router + TypeScript',
          'Supabase Auth, RLS & Postgres Functions',
          'Companion ID Verification & Availability',
          'Customer, Companion & Admin Dashboards',
        ],
        metrics: 'Live Database • 3 Dashboards',
        colors: ['#3B0F2E', '#1D0716', '#FDFAF5', '#FF7A6B', '#FFFFFF'],
        fonts: ['Gloock', 'Figtree'],
      },
    },
    {
      id: 'wanderlust',
      title: 'WANDERLUST',
      subtitle: 'Adventure Tours & Expeditions Platform',
      year: '2025',
      category: 'Frontend Development',
      filter: 'FRONTEND',
      liveUrl: 'https://wanderlust-phi-bay.vercel.app/',
      shot: wanderlustShot,
      summary:
        'A high-performance, responsive adventure travel web application built with clean frontend architecture, interactive trip filters, dynamic video hero backgrounds, and booking funnels.',
      challenge:
        'Travelers require fast, responsive exploration with rich media and interactive booking filters that work seamlessly across all mobile viewports.',
      solution:
        'Developed a fluid frontend layout with dynamic video playback, modular trip packages, interactive destination filters, and an accessible booking modal flow.',
      details: {
        client: 'Wanderlust Travels',
        role: 'Frontend Developer & UI/UX',
        deliverables: [
          'Interactive Web App Frontend',
          'Responsive Booking Modal & Form',
          'Dynamic Destination Search & Filters',
          'Mobile-First Layout & Component System',
        ],
        metrics: '60+ Destinations • 4.8★ Rating',
        colors: ['#0B1B18', '#166534', '#EAB308', '#F3F4F6', '#111827'],
        fonts: ['Plus Jakarta Sans'],
      },
    },
    {
      id: 'luxebeauty',
      title: 'LUXE BEAUTY',
      subtitle: 'High-Performance Beauty & Skincare E-Commerce',
      year: '2025',
      category: 'Frontend Development',
      filter: 'FRONTEND',
      liveUrl: 'https://luxebeauty-sand.vercel.app/',
      shot: luxebeautyShot,
      summary:
        'A modern e-commerce storefront web application engineered with client-side shopping cart state, dynamic category filters, persistent wishlist, and quick-view modals.',
      challenge:
        'Shoppers need instant access to product details, skin concerns, and immediate basket management without sluggish page reloads.',
      solution:
        'Built a lightweight, responsive storefront utilizing LocalStorage-backed cart logic, instant item counters, dynamic modal overlays, and a luxurious editorial UI.',
      details: {
        client: 'Luxe Beauty Essentials',
        role: 'Frontend Developer & UI/UX',
        deliverables: [
          'E-Commerce Frontend Architecture',
          'Client-Side Cart & Wishlist Logic',
          'Interactive Quick-View Modals',
          'Responsive UI & Component Tokens',
        ],
        metrics: '12 Curated Picks • Instant Cart',
        colors: ['#FDF2F8', '#EC4899', '#831843', '#1F2937', '#FFFFFF'],
        fonts: ['Plus Jakarta Sans'],
      },
    },
    {
      id: 'skycast',
      title: 'SKYCAST WEATHER',
      subtitle: 'Real-Time Forecasts & Rain Alert Application',
      year: '2025',
      category: 'Frontend Web App',
      filter: 'WEB APPS',
      liveUrl: 'https://skycastweather-sooty.vercel.app/',
      shot: skycastShot,
      summary:
        'A real-time weather web application engineered with dynamic forecast states, interactive radar views, predictive rain alerts, and browser notifications.',
      challenge:
        'Conventional weather platforms overwhelm users with dense tables rather than actionable, glanceable forecast insights and live alerts.',
      solution:
        'Developed an ultra-fast dark-mode web application featuring animated precipitation alert bars, day-and-time planning components, and crisp responsive layout structures.',
      details: {
        client: 'SkyCast Weather',
        role: 'Frontend Developer & UI/UX',
        deliverables: [
          'Live Weather Dashboard App',
          'Dynamic Precipitation Alert UI',
          'Interactive Day & Time Planner',
          'Modular Frontend Components',
        ],
        metrics: 'Live Radar • Instant Rain Alerts',
        colors: ['#0F172A', '#0284C7', '#38BDF8', '#F8FAFC', '#F59E0B'],
        fonts: ['Plus Jakarta Sans'],
      },
    },
    {
      id: 'spotless',
      title: 'SPOTLESS LAUNDRY',
      subtitle: 'On-Demand Wash, Fold & Delivery Web Platform',
      year: '2024',
      category: 'Frontend Development',
      filter: 'FRONTEND',
      liveUrl: 'https://spotless-flax.vercel.app/',
      shot: spotlessShot,
      summary:
        'An on-demand service web application featuring a streamlined 3-step pickup booking scheduler, interactive pricing calculator, and clean responsive interface.',
      challenge:
        'Urban customers require a transparent, hassle-free booking experience with clear per-pound price estimations and time-slot scheduling.',
      solution:
        'Coded an accessible, mobile-first frontend flow with interactive date-time selection, dynamic price computation, and a reassuring, spotless visual design system.',
      details: {
        client: 'Spotless Laundry Co.',
        role: 'Frontend Developer & UI/UX',
        deliverables: [
          'Multi-Step Booking Scheduler',
          'Interactive Pricing Calculator',
          'Mobile-First Responsive Layout',
          'Clean UI/UX Design System',
        ],
        metrics: 'Same-Day Turnaround • 99% Spotless',
        colors: ['#0C4A6E', '#0284C7', '#E0F2FE', '#0F172A', '#FFFFFF'],
        fonts: ['Plus Jakarta Sans'],
      },
    },
  ];

  const categories = ['ALL', 'FRONTEND', 'WEB APPS'];

  const filteredProjects =
    activeFilter === 'ALL'
      ? projects
      : projects.filter((p) => p.filter === activeFilter);

  return (
    <section id="portfolio" className="py-16 sm:py-20 md:py-24 border-b border-[#141414]/15 bg-[#D4D3CB]">
      <div className="container mx-auto px-4 md:px-8 max-w-7xl">
        {/* Header Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12 reveal reveal-delay-100">
          <div>
            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 mb-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#141414]">
                <HugeiconsIcon icon={CodeIcon} size={14} className="text-emerald-700" />
                <span>Frontend Development Work</span>
              </span>
              <a
                href={profileData.behanceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#141414] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#333] transition-all hover:scale-105 active:scale-95"
              >
                <span>Behance Profile</span>
                <HugeiconsIcon icon={ArrowUpRight01Icon} size={13} className="text-[#0057FF]" />
              </a>
            </div>
            <h2 className="font-bold text-3xl sm:text-4xl md:text-5xl uppercase tracking-tight text-[#141414]">
              FRONTEND PROJECTS
            </h2>
          </div>

          <div className="flex flex-col md:flex-row md:items-center gap-4 sm:gap-6">
            <p className="text-xs sm:text-sm text-[#5A5954] max-w-sm">
              All projects are live frontend web applications deployed on Vercel. Tap any project to inspect technical architecture or launch the live site.
            </p>

            {/* Filter Pills */}
            <div className="flex flex-wrap items-center gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveFilter(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-bold tracking-wider uppercase transition-all duration-200 cursor-pointer active:scale-95 hover:scale-105 ${
                    activeFilter === cat
                      ? 'bg-[#141414] text-white shadow-md'
                      : 'bg-[#C8C7BF] text-[#5A5954] hover:bg-[#BCBBAF] hover:text-[#141414]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Project Cards Showcase List */}
        <div className="flex flex-col gap-10 sm:gap-14">
          {filteredProjects.map((project, idx) => (
            <div
              key={project.id}
              className={`group reveal is-visible reveal-delay-${(idx % 3 + 1) * 100}`}
            >
              {/* Media Card Preview */}
              <div
                onClick={() => onSelectProject(project)}
                className="w-full h-[250px] sm:h-[380px] md:h-[460px] lg:h-[560px] rounded-2xl sm:rounded-3xl overflow-hidden relative bg-[#151515] bg-[radial-gradient(120%_80%_at_50%_0%,rgba(255,255,255,0.10),transparent_60%)] mb-4 sm:mb-5 shadow-sm hover:shadow-2xl transition-all duration-500 cursor-pointer"
              >
                {/* Desktop browser mockup of the live site, bleeding off the card's bottom edge */}
                <div className="absolute inset-x-4 top-4 -bottom-3 sm:inset-x-8 sm:top-8 md:inset-x-12 md:top-10 lg:inset-x-16 lg:top-12 group-hover:-translate-y-1.5 transition-transform duration-700 ease-out will-change-transform">
                  <BrowserMockup
                    shot={project.shot}
                    url={project.liveUrl}
                    title={project.title}
                    sizes="(min-width: 1280px) 1090px, (min-width: 768px) calc(100vw - 160px), calc(100vw - 64px)"
                    className="rounded-t-lg sm:rounded-t-xl"
                  />
                </div>

                {/* Desktop Hover Action Pills */}
                <div className="hidden sm:flex absolute inset-0 bg-black/25 opacity-0 group-hover:opacity-100 pointer-events-none group-hover:pointer-events-auto transition-opacity duration-300 items-center justify-center gap-3 p-4">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectProject(project);
                    }}
                    className="translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 px-6 py-3 rounded-full bg-white text-black text-xs font-bold uppercase tracking-widest shadow-2xl hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer inline-flex items-center gap-2"
                  >
                    <span>View Project Specs</span>
                    <HugeiconsIcon icon={ArrowRight01Icon} size={14} />
                  </button>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 px-6 py-3 rounded-full bg-[#141414] text-white text-xs font-bold uppercase tracking-widest shadow-2xl hover:scale-105 active:scale-95 transition-all duration-300 [transition-delay:50ms] inline-flex items-center gap-1.5"
                  >
                    <span>Launch on Vercel</span>
                    <HugeiconsIcon icon={ArrowUpRight01Icon} size={14} className="text-white" />
                  </a>
                </div>
              </div>

              {/* Info Footer Row */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 sm:gap-4 px-1">
                <div
                  onClick={() => onSelectProject(project)}
                  className="cursor-pointer"
                >
                  <h3 className="font-bold text-2xl sm:text-3xl text-[#141414] tracking-tight group-hover:translate-x-1.5 transition-transform duration-300">
                    {project.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#5A5954] font-normal mt-0.5">
                    {project.subtitle}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2 sm:gap-2.5 self-start md:self-auto pt-1 md:pt-0">
                  <span className="px-3 py-1 rounded-full bg-[#BCBBAF] text-xs font-medium text-[#141414]">
                    {project.year}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-[#141414] text-white text-xs font-bold uppercase tracking-wider">
                    {project.category}
                  </span>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/pill px-3.5 py-1.5 rounded-full bg-emerald-500/15 hover:bg-emerald-600 text-emerald-800 hover:text-white text-xs font-bold uppercase tracking-wider transition-all duration-200 hover:scale-105 active:scale-95 inline-flex items-center gap-1 shadow-xs"
                    title="Launch Vercel application"
                  >
                    <span>Live App</span>
                    <HugeiconsIcon icon={ArrowUpRight01Icon} size={12} className="group-hover/pill:translate-x-0.5 group-hover/pill:-translate-y-0.5 transition-transform duration-200" />
                  </a>
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="px-3.5 py-1.5 rounded-full border border-[#141414]/25 hover:bg-[#141414] hover:text-white text-xs font-bold uppercase tracking-wider transition-all duration-200 cursor-pointer inline-flex items-center gap-1 active:scale-95"
                  >
                    <span>Specs</span>
                    <HugeiconsIcon icon={ArrowRight01Icon} size={13} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Behance Callout Bar at Bottom of Portfolio */}
        <div className="mt-12 sm:mt-16 p-6 sm:p-8 rounded-3xl bg-[#C8C7BF]/60 border border-[#141414]/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 hover:shadow-lg transition-shadow duration-300 reveal reveal-delay-200">
          <div>
            <h4 className="font-bold text-lg sm:text-xl uppercase text-[#141414] tracking-tight">
              Looking for more technical case studies &amp; design systems?
            </h4>
            <p className="text-xs sm:text-sm text-[#5A5954] mt-1">
              Explore the full Behance portfolio for interactive UI component systems, workflows, and frontend prototypes.
            </p>
          </div>
          <a
            href={profileData.behanceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3.5 rounded-full bg-[#141414] text-white text-xs font-bold uppercase tracking-widest hover:bg-[#333] transition-all hover:scale-105 shrink-0 inline-flex items-center gap-2 active:scale-95"
          >
            <span>Visit Mosope on Behance</span>
            <HugeiconsIcon icon={ArrowUpRight01Icon} size={15} className="text-[#0057FF]" />
          </a>
        </div>
      </div>
    </section>
  );
}
