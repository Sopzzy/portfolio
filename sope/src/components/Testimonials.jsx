import { HugeiconsIcon } from '@hugeicons/react';
import { CheckmarkCircle01Icon, QuoteUpIcon } from '@hugeicons/core-free-icons';

export default function Testimonials() {
  const reviews = [
    {
      quote:
        'Sope transformed our adventure tour booking experience. The interface clarity and high-impact visual storytelling drove significant growth in expedition reservations.',
      author: 'Elena Rostova',
      role: 'Head of Product',
      company: 'Wanderlust Travels',
      metric: '60+ Destinations',
    },
    {
      quote:
        'Rarely do you find a designer who commands both luxury e-commerce aesthetics and seamless basket checkout flow with such effortless precision. A visionary partner.',
      author: 'Marcus Vance',
      role: 'Founder & CEO',
      company: 'Luxe Beauty Essentials',
      metric: 'Instant Cart & Wishlist',
    },
    {
      quote:
        'The live weather dashboard and dynamic precipitation alert system designed by Sope delivered intuitive, glanceable intelligence our users rave about daily.',
      author: 'Dr. Aris Chen',
      role: 'Product Lead',
      company: 'SkyCast Weather',
      metric: 'Real-Time Alert Engine',
    },
  ];

  return (
    <section id="testimonials" className="py-16 sm:py-20 md:py-24 border-b border-[#141414]/15 bg-[#D4D3CB]">
      <div className="container mx-auto px-4 md:px-8 max-w-7xl">
        
        {/* Header Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 mb-10 sm:mb-14 reveal reveal-delay-100">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#141414] block mb-2">
              CLIENT TESTIMONIALS
            </span>
            <h2 className="font-bold text-3xl sm:text-4xl md:text-5xl uppercase tracking-tight text-[#141414]">
              WHAT FOUNDERS SAY
            </h2>
          </div>
          <p className="text-xs sm:text-sm md:text-base text-[#5A5954] max-w-md">
            Delivering measurable outcomes across brand recognition, conversion velocity, and user delight.
          </p>
        </div>

        {/* Testimonials Responsive Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-8">
          {reviews.map((rev, idx) => (
            <div
              key={idx}
              className={`bg-[#C8C7BF]/45 rounded-3xl p-6 sm:p-7 border border-[#141414]/10 hover:border-[#141414]/30 hover:bg-[#C8C7BF]/70 hover:-translate-y-1.5 hover:shadow-xl transition-all duration-300 flex flex-col justify-between shadow-sm group reveal reveal-delay-${(idx + 1) * 150} ${
                idx === 2 ? 'md:col-span-2 lg:col-span-1' : ''
              }`}
            >
              <div>
                {/* Metric Outcome Badge */}
                <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#141414] text-white text-[11px] font-bold uppercase tracking-wider mb-5 sm:mb-6 group-hover:scale-105 transition-transform duration-200 shadow-xs">
                  <HugeiconsIcon icon={CheckmarkCircle01Icon} size={14} className="text-emerald-400" />
                  <span>{rev.metric}</span>
                </div>

                <p className="text-sm sm:text-base md:text-lg text-[#141414] leading-relaxed mb-6 font-medium">
                  "{rev.quote}"
                </p>
              </div>

              {/* Author Footer */}
              <div className="pt-4 border-t border-[#141414]/10 flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-sm uppercase text-[#141414] tracking-wide group-hover:translate-x-1 transition-transform duration-200">
                    {rev.author}
                  </h4>
                  <p className="text-xs text-[#5A5954]">
                    {rev.role} • <span className="font-semibold text-[#141414]">{rev.company}</span>
                  </p>
                </div>
                <span className="w-8 h-8 rounded-full bg-[#BCBBAF] flex items-center justify-center text-[#141414] group-hover:bg-[#141414] group-hover:text-white group-hover:scale-110 group-hover:rotate-12 transition-all duration-300 shadow-xs shrink-0">
                  <HugeiconsIcon icon={QuoteUpIcon} size={15} />
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
