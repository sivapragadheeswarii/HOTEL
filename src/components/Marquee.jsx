import { MARQUEE } from "../data.js";

function Row({ reverse, className }) {
  const items = [...MARQUEE, ...MARQUEE];
  return (
    <div className={`flex overflow-hidden ${className}`}>
      <div className={`flex w-max shrink-0 items-center ${reverse ? "animate-marquee-rev" : "animate-marquee"}`}>
        {items.map((t, i) => (
          <span key={i} className="flex items-center whitespace-nowrap">
            <span className={`px-4 font-display text-3xl sm:px-6 sm:text-4xl md:px-8 md:text-6xl ${i % 2 ? "text-outline italic" : ""}`}>{t}</span>
            <span className="text-xl sm:text-2xl text-saffron">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Marquee() {
  return (
    <section aria-label="Popular dishes" className="relative overflow-hidden py-10 sm:py-16">
      <div className="-rotate-2 bg-saffron py-3.5 sm:py-5 text-ink">
        <Row />
      </div>
      <div className="mt-[-10px] sm:mt-[-12px] rotate-1 border-y border-cream/10 bg-coal py-3.5 sm:py-5">
        <Row reverse />
      </div>
    </section>
  );
}
