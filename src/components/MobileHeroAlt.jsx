import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Star, UtensilsCrossed } from "lucide-react";
import { BRAND, IMAGES, SPECIALS } from "../data.js";
import { EASE, SmartImage } from "./ui.jsx";

function CtaRow({ show, delay }) {
  return (
    <motion.div
      initial="hidden"
      animate={show}
      variants={{ hidden: { opacity: 0, y: 30 }, show: { opacity: 1, y: 0, transition: { delay, duration: 0.8, ease: EASE } } }}
      className="flex gap-3"
    >
      <a href="#reserve" className="flex flex-1 items-center justify-between rounded-full bg-saffron py-1.5 pr-1.5 pl-5 text-sm font-semibold text-ink shadow-lg shadow-saffron/30 active:scale-[0.98] sm:pl-6 sm:text-base">
        Reserve a table
        <span className="grid size-11 shrink-0 place-items-center rounded-full bg-ink text-saffron">
          <ArrowRight size={18} />
        </span>
      </a>
      <a href="#menu" aria-label="Explore menu" className="grid size-14 shrink-0 place-items-center rounded-full border border-cream/20 bg-cream/5 backdrop-blur active:scale-95">
        <UtensilsCrossed size={20} />
      </a>
    </motion.div>
  );
}

/* ───────────── Option A: Big typography poster ───────────── */
export function MobileHeroPoster({ ready }) {
  const show = ready ? "show" : "hidden";
  const { scrollY } = useScroll();
  const x1 = useTransform(scrollY, [0, 500], [0, -80]);
  const x2 = useTransform(scrollY, [0, 500], [0, 80]);
  const rot = useTransform(scrollY, [0, 500], [0, 120]);

  const Line = ({ children, delay, className = "", style }) => (
    <motion.div style={style} className={`overflow-hidden ${className}`}>
      <motion.div
        initial="hidden"
        animate={show}
        variants={{ hidden: { y: "105%" }, show: { y: 0, transition: { delay, duration: 1.1, ease: EASE } } }}
      >
        {children}
      </motion.div>
    </motion.div>
  );

  return (
    <section className="relative flex min-h-[100dvh] flex-col justify-between overflow-hidden px-4 pt-22 pb-6 sm:px-6 sm:pt-24 sm:pb-7 lg:hidden">
      {/* big gold sun behind */}
      <motion.div
        initial={{ scale: 0 }}
        animate={ready ? { scale: 1 } : {}}
        transition={{ duration: 1.6, ease: EASE }}
        className="pointer-events-none absolute top-[30%] left-1/2 size-[150vw] max-w-[900px] max-h-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(245,184,61,0.22),transparent_60%)]"
      />

      <div className="relative mx-auto flex w-full max-w-2xl flex-1 flex-col justify-center font-display leading-[0.86] tracking-tight uppercase">
        <Line delay={0.2} style={{ x: x1 }} className="relative z-10">
          <span className="block text-[clamp(3.25rem,21vw,8.5rem)] font-light text-cream drop-shadow-[0_6px_24px_rgba(6,32,26,0.9)]">Taste</span>
        </Line>

        <div className="-my-6 sm:-my-9 flex items-center justify-between gap-2">
          <Line delay={0.4} className="relative z-10">
            <span className="block pl-1 sm:pl-2 text-[clamp(2.25rem,11.5vw,4.75rem)] font-normal text-saffron normal-case italic drop-shadow-[0_4px_16px_rgba(6,32,26,0.9)]">of</span>
          </Line>
          <motion.div
            style={{ rotate: rot }}
            initial={{ scale: 0, rotate: -180 }}
            animate={ready ? { scale: 1 } : {}}
            transition={{ delay: 0.5, duration: 1.4, ease: EASE }}
            className="relative z-0 -mr-2 sm:-mr-4 size-[clamp(220px,62vw,380px)] shrink-0"
          >
            <div className="pointer-events-none absolute inset-[-6%] rounded-full bg-saffron/15 blur-2xl" />
            <div className="relative size-full overflow-hidden rounded-full border-2 border-saffron/45 shadow-[0_24px_70px_-10px_rgba(0,0,0,0.8)]">
              <SmartImage src={IMAGES.heroPlate} alt="Chettinad curry" hue={18} className="size-full animate-spin-slow brightness-90 contrast-105" />
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle,transparent_45%,rgba(6,32,26,0.55)_100%)]" />
            </div>
            <motion.span
              initial={{ opacity: 0, scale: 0 }}
              animate={ready ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 1.6, type: "spring" }}
              className="absolute bottom-6 -left-3 sm:bottom-8 sm:-left-4 z-20 rotate-[-12deg] whitespace-nowrap rounded-full bg-chili px-2.5 py-1 sm:px-3 sm:py-1.5 font-sans text-[10px] sm:text-[11px] font-bold tracking-normal text-cream normal-case shadow-lg"
            >
              Since {BRAND.since}
            </motion.span>
          </motion.div>
        </div>

        <Line delay={0.55} style={{ x: x2 }} className="relative z-10">
          <span className="block text-[clamp(3.25rem,21vw,8.5rem)] font-light text-cream/95 drop-shadow-[0_6px_24px_rgba(6,32,26,0.95)]">Tamil</span>
        </Line>
        <Line delay={0.7} className="relative z-10 text-right">
          <span className="block text-[clamp(3.25rem,21vw,8.5rem)] font-semibold text-saffron drop-shadow-[0_6px_24px_rgba(6,32,26,0.9)]">Nadu.</span>
        </Line>
      </div>

      <div className="relative mx-auto mt-6 w-full max-w-2xl space-y-5">
        <motion.div
          initial="hidden"
          animate={show}
          variants={{ hidden: { opacity: 0 }, show: { opacity: 1, transition: { delay: 1.1 } } }}
          className="flex items-end justify-between gap-3 sm:gap-4 border-t border-cream/15 pt-4"
        >
          <p className="flex-1 text-xs leading-relaxed text-cream/70 sm:text-sm">
            Chettinad masalas, Dindigul biryani &amp; filter coffee — the old way.
          </p>
          <div className="shrink-0 text-right">
            <div className="mb-1.5 sm:mb-2 flex justify-end -space-x-2.5 sm:-space-x-3">
              {IMAGES.heroDishes.map((src, k) => (
                <motion.div
                  key={k}
                  initial={{ scale: 0 }}
                  animate={ready ? { scale: 1 } : {}}
                  transition={{ delay: 1.3 + k * 0.1, type: "spring" }}
                  className="size-8 sm:size-9 overflow-hidden rounded-full border-2 border-ink"
                >
                  <SmartImage src={src} alt="" hue={[34, 40, 26][k]} className="size-full" />
                </motion.div>
              ))}
            </div>
            <p className="flex items-center justify-end gap-1 font-display text-xl sm:text-2xl">
              4.9 <Star size={14} className="text-saffron" fill="currentColor" />
            </p>
            <p className="text-[10px] sm:text-[11px] text-cream/50">2,400+ guests</p>
          </div>
        </motion.div>
        <CtaRow show={show} delay={1.25} />
      </div>
    </section>
  );
}

/* ───────────── Option B: Swipeable dish card stack ───────────── */
export function MobileHeroStack({ ready }) {
  const show = ready ? "show" : "hidden";
  const [i, setI] = useState(0);
  const n = SPECIALS.length;
  const next = () => setI((v) => (v + 1) % n);

  useEffect(() => {
    if (!ready) return;
    const t = setInterval(next, 3800);
    return () => clearInterval(t);
  }, [ready, i]);

  const cards = [0, 1, 2].map((k) => ({ k, s: SPECIALS[(i + k) % n] }));

  return (
    <section className="relative flex min-h-[100dvh] flex-col overflow-hidden px-4 pt-22 pb-6 sm:px-6 sm:pt-24 sm:pb-7 lg:hidden">
      <div className="pointer-events-none absolute -top-20 -right-20 size-80 rounded-full bg-saffron/20 blur-[100px]" />
      <div className="pointer-events-none absolute bottom-10 -left-20 size-72 rounded-full bg-chili/15 blur-[100px]" />

      <div className="mx-auto flex w-full max-w-lg flex-1 flex-col">
        <motion.div
          initial="hidden"
          animate={show}
          variants={{ hidden: { opacity: 0, y: -10 }, show: { opacity: 1, y: 0, transition: { delay: 0.2 } } }}
          className="relative mb-5 flex items-center justify-between text-sm"
        >
          <span className="text-cream/60">Today's specials</span>
          <span className="font-display text-cream">
            <span className="text-saffron">{String(i + 1).padStart(2, "0")}</span> / {String(n).padStart(2, "0")}
          </span>
        </motion.div>

        {/* Card stack */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3, duration: 1, ease: EASE }}
          className="relative h-[48dvh] min-h-[300px] max-h-[460px]"
        >
          <AnimatePresence initial={false}>
            {cards
              .slice()
              .reverse()
              .map(({ k, s }) => (
                <motion.article
                  key={s.name}
                  drag={k === 0 ? "x" : false}
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.9}
                  onDragEnd={(_, info) => Math.abs(info.offset.x) > 70 && next()}
                  initial={{ scale: 0.8, y: -60, opacity: 0 }}
                  animate={{ scale: 1 - k * 0.07, y: -k * 22, rotate: k === 0 ? 0 : k % 2 ? 4 : -4, opacity: 1 - k * 0.25, zIndex: 3 - k }}
                  exit={{ x: -420, rotate: -22, opacity: 0, transition: { duration: 0.5 } }}
                  transition={{ duration: 0.6, ease: EASE }}
                  className="absolute inset-0 cursor-grab overflow-hidden rounded-[2rem] border border-cream/10 shadow-2xl shadow-black/50 active:cursor-grabbing"
                >
                  <SmartImage src={s.img} alt={s.name} hue={s.hue} className="pointer-events-none size-full" />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />
                  <span className="absolute top-4 left-4 rounded-full bg-ink/70 px-3 py-1 text-xs text-saffron backdrop-blur">Chef's special</span>
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 sm:p-5">
                    <h3 className="font-display text-[clamp(1.35rem,6.5vw,2.25rem)] leading-[1.05]">{s.name}</h3>
                    <span className="shrink-0 rounded-full bg-saffron px-3 py-1 sm:px-3.5 sm:py-1.5 font-display text-base sm:text-lg text-ink">
                      ₹{s.price.toLocaleString("en-IN")}
                    </span>
                  </div>
                </motion.article>
              ))}
          </AnimatePresence>
        </motion.div>

        {/* progress bars */}
        <div className="mt-4 flex gap-1.5">
          {SPECIALS.map((_, k) => (
            <button key={k} onClick={() => setI(k)} aria-label={`Special ${k + 1}`} className="h-1 flex-1 overflow-hidden rounded-full bg-cream/15">
              {k === i && (
                <motion.span
                  key={i}
                  className="block h-full bg-saffron"
                  initial={{ width: 0 }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 3.8, ease: "linear" }}
                />
              )}
              {k < i && <span className="block h-full bg-saffron/60" />}
            </button>
          ))}
        </div>

        <div className="mt-auto pt-6">
          <h1 className="font-display text-[clamp(2.25rem,10vw,4rem)] leading-[0.95] font-light tracking-tight">
            {["Where", "every", "spice", "tells", "a", "story."].map((w, k) => (
              <span key={k} className="mr-[0.2em] inline-block overflow-hidden pb-1 align-bottom">
                <motion.span
                  className={`inline-block ${w === "spice" ? "font-normal italic text-saffron" : ""}`}
                  initial="hidden"
                  animate={show}
                  variants={{ hidden: { y: "110%" }, show: { y: 0, transition: { delay: 0.6 + k * 0.07, duration: 0.9, ease: EASE } } }}
                >
                  {w}
                </motion.span>
              </span>
            ))}
          </h1>
          <div className="mt-5">
            <CtaRow show={show} delay={1.1} />
          </div>
        </div>
      </div>
    </section>
  );
}
