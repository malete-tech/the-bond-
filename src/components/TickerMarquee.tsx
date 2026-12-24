import { TICKER_ITEMS } from '../data/festivalData';

export function TickerMarquee() {
  const repeated = [...TICKER_ITEMS, ...TICKER_ITEMS];

  return (
    <div
      aria-label="Festival Highlights"
      className="bg-ink text-canvas overflow-hidden py-3.5 select-none border-y border-ink-10"
    >
      <div className="animate-marquee flex items-center gap-10">
        {repeated.map((item, idx) => (
          <span
            key={`${item}-${idx}`}
            className="flex items-center gap-10 whitespace-nowrap font-display font-medium text-[14px] tracking-[0.01em]"
          >
            <span>{item}</span>
            <span className="w-1.5 h-1.5 rounded-full bg-mint" aria-hidden="true" />
          </span>
        ))}
      </div>
    </div>
  );
}
