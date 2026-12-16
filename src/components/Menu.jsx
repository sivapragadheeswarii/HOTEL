import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Flame } from "lucide-react";
import { CATEGORIES, MENU } from "../data.js";
import { EASE, Eyebrow, Reveal, SmartImage, VegMark } from "./ui.jsx";

export default function Menu() {
  const [active, setActive] = useState(CATEGORIES[0]);
  const [vegOnly, setVegOnly] = useState(false);
  const items = MENU.filter((m) => m.cat === active && (!vegOnly || m.veg));

  return (
    <section id="menu" className="relative bg-coal py-16 sm:py-24 md:py-36">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8">
        <Reveal className="text-center">
          <Eyebrow>The menu</Eyebrow>
          <h2 className="font-display text-3xl sm:text-4xl md:text-6xl">
            Cooked slow, <em className="text-saffron">served warm</em>
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-8 sm:mt-12 flex flex-col items-center gap-5">
            <div className="flex max-w-full flex-wrap justify-center gap-1 rounded-3xl border border-cream/10 bg-ink/60 p-1.5 sm:flex-nowrap sm:rounded-full">
              {CATEGORIES.map((c) => (
                <button
                  key={c}
                  onClick={() => setActive(c)}
                  className="relative shrink-0 rounded-full px-3.5 py-2 text-xs font-medium sm:px-5 sm:py-2.5 sm:text-sm md:px-6"
                >
                  {active === c && (
                    <motion.span
                      layoutId="menu-pill"
                      className="absolute inset-0 rounded-full bg-saffron"
                      transition={{ type: "spring", bounce: 0.25, duration: 0.6 }}
                    />
                  )}
                  <span className={`relative z-10 transition-colors ${active === c ? "text-ink" : "text-cream/65 hover:text-cream"}`}>
                    {c}
                  </span>
                </button>
              ))}
            </div>

            <label className="flex cursor-pointer items-center gap-3 text-sm text-cream/70 select-none">
              <button
                role="switch"
                aria-checked={vegOnly}
                onClick={() => setVegOnly((v) => !v)}
                className={`relative h-6 w-11 rounded-full transition ${vegOnly ? "bg-green-600" : "bg-cream/15"}`}
              >
                <motion.span layout className={`absolute top-1 size-4 rounded-full bg-cream ${vegOnly ? "right-1" : "left-1"}`} />
              </button>
              Veg only
            </label>
          </div>
        </Reveal>

        <motion.div layout className="mt-10 sm:mt-14 grid min-h-[300px] gap-4 sm:gap-5 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {items.map((item, i) => (
              <motion.article
                key={item.name}
                layout
                initial={{ opacity: 0, y: 30, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
                transition={{ duration: 0.6, delay: i * 0.06, ease: EASE }}
                className="group flex gap-3.5 sm:gap-5 rounded-2xl sm:rounded-3xl border border-cream/10 bg-ink/50 p-3.5 sm:p-4 transition-colors duration-500 hover:border-saffron/40 hover:bg-ink"
              >
                <div className="size-20 sm:size-24 shrink-0 overflow-hidden rounded-xl sm:rounded-2xl md:size-28">
                  <SmartImage
                    src={item.img}
                    alt={item.name}
                    hue={item.hue}
                    className="size-full transition-transform duration-700 group-hover:scale-110 group-hover:rotate-3"
                  />
                </div>
                <div className="flex min-w-0 flex-1 flex-col justify-center">
                  <div className="flex items-start justify-between gap-2 sm:items-baseline sm:gap-3">
                    <div className="flex min-w-0 items-start gap-2 sm:items-baseline sm:gap-3">
                      <span className="mt-1 shrink-0 sm:mt-0">
                        <VegMark veg={item.veg} />
                      </span>
                      <h3 className="font-display text-lg leading-snug sm:text-xl sm:leading-tight md:text-2xl">{item.name}</h3>
                    </div>
                    <span className="mb-1 hidden flex-1 border-b border-dotted border-cream/20 sm:block" />
                    <span className="shrink-0 font-display text-lg sm:text-xl text-saffron">₹{item.price}</span>
                  </div>
                  <p className="mt-1.5 sm:mt-2 text-xs sm:text-sm leading-relaxed text-cream/55">{item.desc}</p>
                  {item.tag && (
                    <span className="mt-3 inline-flex w-fit items-center gap-1 rounded-full bg-chili/15 px-3 py-1 text-xs text-chili">
                      {item.tag === "Spicy" && <Flame size={12} />}
                      {item.tag}
                    </span>
                  )}
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
          {items.length === 0 && (
            <p className="col-span-full py-16 text-center text-cream/50">No veg dishes in this section yet.</p>
          )}
        </motion.div>
      </div>
    </section>
  );
}
