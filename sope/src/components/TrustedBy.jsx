
export default function TrustedBy() {
  const partners = [
    {
      name: 'Frame Blox',
      icon: (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" strokeWidth="2.5" />
        </svg>
      ),
    },
    {
      name: 'Supa Blox',
      icon: (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="8" fill="currentColor" />
        </svg>
      ),
    },
    {
      name: 'Hype Blox',
      icon: (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
          <path d="M6 4h12l-6 8 6 8H6l6-8z" />
        </svg>
      ),
    },
    {
      name: 'Ultra Blox',
      icon: (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
          <path d="M12 4a8 8 0 0 0 0 16v-16z" />
          <circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" strokeWidth="2" />
        </svg>
      ),
    },
    {
      name: 'Ship Blox',
      icon: (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
          <path d="M5 5l7 7-7 7V5zm7 0l7 7-7 7V5z" />
        </svg>
      ),
    },
    {
      name: 'Mono Lab',
      icon: (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
          <rect x="4" y="4" width="16" height="16" rx="3" fill="none" stroke="currentColor" strokeWidth="2.5" />
        </svg>
      ),
    },
    {
      name: 'Flow State',
      icon: (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
          <circle cx="8" cy="12" r="4" fill="currentColor" />
          <circle cx="16" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2" />
        </svg>
      ),
    },
    {
      name: 'Hyper Studio',
      icon: (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
          <polygon points="12,2 22,22 2,22" fill="none" stroke="currentColor" strokeWidth="2.5" />
        </svg>
      ),
    },
  ];

  return (
    <section className="py-16 border-b border-[#141414]/15 bg-[#D4D3CB]">
      <div className="container mx-auto px-4 md:px-8 max-w-7xl">
        
        {/* Header Row */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
          <h2 className="font-bold text-2xl uppercase tracking-wider text-[#141414]">
            TRUSTED BY
          </h2>
          <p className="text-xs sm:text-sm text-[#5A5954] max-w-sm">
            Selected clients &amp; collaborative studio partners.
          </p>
        </div>

        {/* Logos Grid (2 rows x 4 columns) */}
        <div className="grid grid-cols-2 sm:grid-cols-4 border border-[#141414]/15 rounded-2xl overflow-hidden divide-x divide-y divide-[#141414]/15 bg-[#C8C7BF]/30">
          {partners.map((p, idx) => (
            <div
              key={idx}
              className="py-6 px-6 flex items-center justify-center gap-3 hover:bg-[#C8C7BF]/60 transition-all duration-300 group cursor-default"
            >
              <span className="text-[#141414]/70 group-hover:text-[#141414] group-hover:scale-110 transition-all">
                {p.icon}
              </span>
              <span className="font-bold text-xs sm:text-sm tracking-wide text-[#3A3935] group-hover:text-[#141414] transition-colors">
                {p.name}
              </span>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
