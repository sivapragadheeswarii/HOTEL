import { Heart } from "lucide-react";
import { INSTA } from "../data.js";
import { Reveal, SmartImage } from "./ui.jsx";

/** Auto-scrolling photo strip, Instagram-feed style. */
export default function InstaStrip() {
  const items = [...INSTA, ...INSTA];
  return (
    <section className="overflow-hidden py-14 sm:py-20 md:py-28">
      <Reveal className="mx-auto mb-8 sm:mb-10 flex max-w-7xl flex-col items-start justify-between gap-4 px-4 sm:flex-row sm:items-end sm:px-6 md:px-8">
        <h2 className="font-display text-3xl sm:text-4xl md:text-5xl">
          Fresh from <em className="text-saffron">@vaasanai</em>
        </h2>
        <a href="#" className="rounded-full border border-cream/20 px-5 py-2.5 text-sm transition hover:border-saffron hover:text-saffron">
          Follow on Instagram
        </a>
      </Reveal>

      <div className="group flex">
        <div className="flex w-max animate-marquee gap-3 sm:gap-4 pr-3 sm:pr-4 group-hover:[animation-play-state:paused]">
          {items.map((p, i) => (
            <a
              key={i}
              href="#"
              className={`group/item relative block size-40 sm:size-52 shrink-0 overflow-hidden rounded-2xl sm:rounded-3xl md:size-64 ${i % 2 ? "mt-6 sm:mt-8" : ""}`}
            >
              <SmartImage src={p.img} alt="Vaasanai on Instagram" hue={p.hue} className="size-full transition-transform duration-700 group-hover/item:scale-110" />
              <span className="absolute inset-0 grid place-items-center bg-ink/50 opacity-0 transition-opacity duration-300 group-hover/item:opacity-100">
                <Heart className="text-cream" size={30} fill="currentColor" />
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
