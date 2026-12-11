// A desktop browser window around a real screenshot of a live project.
// The screenshot is anchored to the top, so the navigation and hero always show.
export default function BrowserMockup({ shot, url, title, sizes, loading = 'lazy', className = '' }) {
  const host = url ? new URL(url).host : '';

  return (
    <div
      className={`flex flex-col w-full h-full overflow-hidden bg-white ring-1 ring-black/10 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.6)] ${className}`}
    >
      {/* Window chrome */}
      <div className="flex items-center gap-2 sm:gap-3 shrink-0 h-7 sm:h-9 px-2.5 sm:px-4 bg-[#EDECE6] border-b border-black/10">
        <div className="flex items-center gap-1 sm:gap-1.5 shrink-0" aria-hidden="true">
          <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-[#FF5F57]" />
          <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-[#FEBC2E]" />
          <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-[#28C840]" />
        </div>
        <div className="flex-1 min-w-0 flex justify-center">
          <div className="flex items-center gap-1.5 min-w-0 max-w-[22rem] w-full h-5 sm:h-6 px-2.5 rounded-md bg-white/90 ring-1 ring-black/5 text-[10px] sm:text-xs text-[#5A5954]">
            <svg viewBox="0 0 16 16" className="w-2.5 h-2.5 sm:w-3 sm:h-3 shrink-0 text-[#7A7870]" fill="currentColor" aria-hidden="true">
              <path d="M8 1a3.5 3.5 0 0 0-3.5 3.5V6H4a1 1 0 0 0-1 1v7a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1V7a1 1 0 0 0-1-1h-.5V4.5A3.5 3.5 0 0 0 8 1Zm-2 5V4.5a2 2 0 1 1 4 0V6H6Z" />
            </svg>
            <span className="truncate">{host}</span>
          </div>
        </div>
        {/* Balances the traffic lights so the address bar stays centred */}
        <div className="w-[38px] sm:w-[52px] shrink-0 hidden sm:block" aria-hidden="true" />
      </div>

      {/* Real screenshot of the live site */}
      <div className="relative flex-1 min-h-0 bg-[#F4F3EE]">
        <img
          src={shot.lg}
          srcSet={`${shot.sm} 800w, ${shot.lg} 1600w`}
          sizes={sizes}
          width={1600}
          height={1000}
          alt={`${title} — screenshot of the live website${host ? ` at ${host}` : ''}`}
          loading={loading}
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover object-top"
        />
      </div>
    </div>
  );
}
