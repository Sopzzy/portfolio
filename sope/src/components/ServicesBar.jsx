import { HugeiconsIcon } from '@hugeicons/react';
import {
  CodeIcon,
  Layout01Icon,
  SmartPhone01Icon,
  Rocket01Icon,
} from '@hugeicons/core-free-icons';

export default function ServicesBar() {
  const services = [
    {
      icon: CodeIcon,
      title: 'FRONTEND DEVELOPMENT',
      desc: 'Clean, modular, and performant code built with modern web standards.',
    },
    {
      icon: Layout01Icon,
      title: 'UI/UX DESIGN & PROTOTYPING',
      desc: 'Intuitive user flows, wireframes, and design systems crafted for high conversion.',
    },
    {
      icon: SmartPhone01Icon,
      title: 'RESPONSIVE & MODERN UI',
      desc: 'Pixel-perfect layouts optimized seamlessly across mobile, tablet, and desktop.',
    },
    {
      icon: Rocket01Icon,
      title: 'INTERACTIVE WEB APPS',
      desc: 'Dynamic client-side state, smooth micro-interactions, and frictionless experiences.',
    },
  ];

  return (
    <section id="services" className="py-12 sm:py-14 border-t border-b border-[#141414]/15 bg-[#D4D3CB]">
      <div className="container mx-auto px-4 md:px-8 max-w-7xl">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {services.map((service, idx) => (
            <div
              key={idx}
              className={`p-5 sm:p-6 rounded-2xl bg-[#C8C7BF]/30 hover:bg-[#C8C7BF]/60 border border-[#141414]/10 hover:border-[#141414]/25 transition-all duration-300 group flex flex-col justify-between shadow-xs reveal reveal-delay-${(idx + 1) * 100}`}
            >
              <div>
                <div className="w-11 h-11 rounded-xl bg-[#C8C7BF]/80 flex items-center justify-center text-[#141414] mb-3.5 group-hover:bg-[#141414] group-hover:text-white group-hover:scale-110 group-hover:-rotate-6 transition-all duration-300 shadow-xs group-hover:shadow-md">
                  <HugeiconsIcon icon={service.icon} size={20} />
                </div>
                <h3 className="font-bold text-sm sm:text-base uppercase tracking-wider text-[#141414] mb-2 group-hover:translate-x-1 transition-transform duration-200">
                  {service.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#5A5954] leading-relaxed group-hover:text-[#2A2924] transition-colors duration-200">
                  {service.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
