import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { TESTIMONIALS } from "../data.js";
import { EASE, Eyebrow, Reveal } from "./ui.jsx";

export default function Testimonials() {
  const [[index, dir], setState] = useState([0, 1]);
  const [paused, setPaused] = useState(false);
  const n = TESTIMONIALS.length;
  const go = (d) => setState(([i]) => [(i + d + n) % n, d]);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => go(1), 5500);
    return () => clearInterval(t);
  }, [paused, index]);

  const t = TESTIMONIALS[index];

  return (
    <section
      className="relative overflow-hidden py-16 sm:py-24 md:py-36"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="pointer-events-none absolute top-1/2 left-1/2 size-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-saffron/10 blur-[120px]" />
      <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 md:px-8">
        <Reveal>
          <Eyebrow>Kind words</Eyebrow>
        </Reveal>
        <Quote className="mx-auto mt-3 sm:mt-4 text-saffron" size={40} />

        <div className="relative mt-6 sm:mt-8 min-h-[220px] sm:min-h-[200px] md:min-h-[220px]">
          <AnimatePresence mode="wait" custom={dir}>
            <motion.figure
              key={index}
              custom={dir}
              initial={{ opacity: 0, x: dir * 60, filter: "blur(8px)" }}
              animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, x: dir * -60, filter: "blur(8px)" }}
              transition={{ duration: 0.6, ease: EASE }}
            >
              <blockquote className="font-display text-xl leading-snug font-light sm:text-2xl md:text-4xl">“{t.quote}”</blockquote>
              <figcaption className="mt-6 sm:mt-8 flex flex-col items-center gap-1.5 sm:gap-2">
                <div className="flex gap-0.5 text-saffron">
                  {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
                </div>
                <span className="font-semibold">{t.name}</span>
                <span className="text-sm text-cream/50">{t.place}</span>
              </figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>

        <div className="mt-8 sm:mt-10 flex items-center justify-center gap-4 sm:gap-6">
          <button onClick={() => go(-1)} aria-label="Previous" className="grid size-11 sm:size-12 place-items-center rounded-full border border-cream/15 transition hover:border-saffron hover:text-saffron">
            <ChevronLeft size={20} />
          </button>
          <div className="flex gap-2">
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                aria-label={`Review ${i + 1}`}
                onClick={() => setState([i, i > index ? 1 : -1])}
                className={`h-2 rounded-full transition-all duration-500 ${i === index ? "w-8 bg-saffron" : "w-2 bg-cream/25"}`}
              />
            ))}
          </div>
          <button onClick={() => go(1)} aria-label="Next" className="grid size-11 sm:size-12 place-items-center rounded-full border border-cream/15 transition hover:border-saffron hover:text-saffron">
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </section>
  );
}
