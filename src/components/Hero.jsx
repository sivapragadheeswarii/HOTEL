import { motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowRight, Flame, Star, UtensilsCrossed } from "lucide-react";
import { BRAND, IMAGES } from "../data.js";
import { EASE, SmartImage } from "./ui.jsx";
import { MobileHeroPoster, MobileHeroStack } from "./MobileHeroAlt.jsx";
import { MOBILE_HERO } from "../data.js";

const WORDS = [
  { t: "Where" }, { t: "every" }, { t: "spice", accent: true },
  { t: "tells" }, { t: "a" }, { t: "story." },
];

const STATS = [
  ["12+", "Years of recipes"],
  ["80+", "Dishes on the menu"],
  ["4.9", "Guest rating"],
];

function DesktopHero({ ready }) {
  // Mouse-follow tilt for the plate
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 15 });
  const sy = useSpring(my, { stiffness: 60, damping: 15 });
  const rotX = useTransform(sy, [-0.5, 0.5], [12, -12]);
  const rotY = useTransform(sx, [-0.5, 0.5], [-12, 12]);
  const shiftX = useTransform(sx, [-0.5, 0.5], [-25, 25]);
  const shiftY = useTransform(sy, [-0.5, 0.5], [-25, 25]);

  // Scroll parallax
  const { scrollY } = useScroll();
  const textY = useTransform(scrollY, [0, 700], [0, 140]);
  const plateY = useTransform(scrollY, [0, 700], [0, -80]);
  const fade = useTransform(scrollY, [0, 550], [1, 0]);

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };

  const show = ready ? "show" : "hidden";

  return (
    <section
      onMouseMove={onMove}
      className="relative hidden min-h-[100svh] lg:flex items-center overflow-hidden pt-24 pb-12 lg:pt-28 lg:pb-16"
    >
      {/* Ambient glows */}
      <div className="pointer-events-none absolute -top-40 right-[-10%] size-[700px] rounded-full bg-saffron/15 blur-[140px]" />
      <div className="pointer-events-none absolute bottom-[-20%] left-[-10%] size-[500px] rounded-full bg-chili/15 blur-[140px]" />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-8 px-5 md:px-8 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
        {/* Copy */}
        <motion.div style={{ y: textY, opacity: fade }} className="text-center lg:text-left">
          <motion.div
            initial="hidden"
            animate={show}
            variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { delay: 0.1, duration: 0.8 } } }}
            className="mb-7 inline-flex items-center gap-2 rounded-full border border-cream/15 bg-cream/5 px-4 py-2 text-sm text-cream/80 backdrop-blur"
          >
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-leaf opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-leaf" />
            </span>
            Open today · {BRAND.city} · since {BRAND.since}
          </motion.div>

          <h1 className="font-display text-[clamp(3rem,8vw,6.5rem)] leading-[0.95] font-light tracking-tight">
            {WORDS.map((w, i) => (
              <span key={i} className="mr-[0.22em] inline-block overflow-hidden pb-2 align-bottom">
                <motion.span
                  className={`inline-block ${w.accent ? "font-normal italic text-saffron" : ""}`}
                  initial="hidden"
                  animate={show}
                  variants={{
                    hidden: { y: "110%", rotate: 6 },
                    show: { y: 0, rotate: 0, transition: { delay: 0.2 + i * 0.09, duration: 1, ease: EASE } },
                  }}
                >
                  {w.t}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial="hidden"
            animate={show}
            variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { delay: 0.8, duration: 0.8 } } }}
            className="mx-auto mt-5 max-w-lg text-base leading-relaxed text-cream/70 md:text-lg lg:mx-0 lg:mt-7"
          >
            Slow-roasted Chettinad masalas, Dindigul dum biryani and filter coffee poured the
            old way — recipes carried from village kitchens to your table.
          </motion.p>

          <motion.div
            initial="hidden"
            animate={show}
            variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { delay: 1, duration: 0.8 } } }}
            className="mt-8 flex gap-3 lg:mt-10 lg:gap-4"
          >
            <a
              href="#reserve"
              className="group inline-flex flex-1 items-center justify-center gap-3 rounded-full bg-saffron px-5 py-3.5 text-sm font-semibold text-ink shadow-lg shadow-saffron/25 transition hover:bg-cream sm:flex-none sm:py-2 sm:pr-2 sm:pl-7 sm:text-base"
            >
              Reserve a table
              <span className="hidden size-10 place-items-center rounded-full bg-ink text-saffron transition-transform duration-500 group-hover:rotate-[-45deg] sm:grid">
                <ArrowRight size={18} />
              </span>
            </a>
            <a
              href="#menu"
              className="inline-flex flex-1 items-center justify-center rounded-full border border-cream/20 bg-cream/5 px-5 py-3.5 text-sm font-medium backdrop-blur sm:flex-none sm:px-7 sm:text-base transition hover:border-saffron hover:text-saffron"
            >
              Explore menu
            </a>
          </motion.div>

          <motion.dl
            initial="hidden"
            animate={show}
            variants={{ hidden: {}, show: { transition: { delayChildren: 1.2, staggerChildren: 0.12 } } }}
            className="mt-8 grid grid-cols-3 divide-x divide-cream/10 rounded-3xl border border-cream/10 bg-cream/5 py-4 backdrop-blur-md lg:mt-14 lg:flex lg:gap-10 lg:divide-x-0 lg:rounded-none lg:border-0 lg:border-t lg:bg-transparent lg:py-0 lg:pt-8 lg:backdrop-blur-none"
          >
            {STATS.map(([n, l]) => (
              <motion.div key={l} variants={{ hidden: { opacity: 0, y: 15 }, show: { opacity: 1, y: 0 } }}>
                <dt className="font-display text-2xl text-saffron md:text-4xl lg:text-cream">{n}</dt>
                <dd className="mt-1 text-xs text-cream/55 md:text-sm">{l}</dd>
              </motion.div>
            ))}
          </motion.dl>
        </motion.div>

        {/* Plate */}
        <motion.div
          style={{ y: plateY }}
          initial={{ opacity: 0, scale: 0.6, rotate: -60 }}
          animate={ready ? { opacity: 1, scale: 1, rotate: 0 } : {}}
          transition={{ delay: 0.3, duration: 1.6, ease: EASE }}
          className="relative order-first mx-auto mt-2 aspect-square w-[74vw] max-w-[340px] [perspective:1000px] sm:max-w-[420px] lg:order-none lg:mt-0 lg:w-full lg:max-w-[540px]"
        >
          {/* rotating dashed ring */}
          <motion.div
            className="absolute inset-[-6%] rounded-full border border-dashed border-saffron/40"
            animate={{ rotate: -360 }}
            transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
          />
          <div className="absolute inset-[3%] rounded-full bg-saffron/20 blur-3xl" />

          <motion.div style={{ rotateX: rotX, rotateY: rotY }} className="relative size-full">
            <div className="size-full overflow-hidden rounded-full border-[10px] border-cream/90 shadow-[0_40px_120px_-20px_rgba(245,184,61,0.45)]">
              <SmartImage src={IMAGES.heroPlate} alt="Chettinad curry" hue={18} className="size-full animate-spin-slow" />
            </div>
          </motion.div>

          {/* Floating spices that drift with the mouse */}
          <motion.div style={{ x: shiftX, y: shiftY }} className="pointer-events-none absolute inset-0">
            {[
              ["top-[2%] left-[12%]", "bg-chili", 18, 0],
              ["top-[18%] right-[0%]", "bg-leaf", 12, 0.6],
              ["bottom-[8%] left-[0%]", "bg-saffron", 14, 1.2],
              ["bottom-[0%] right-[20%]", "bg-chili", 10, 0.3],
            ].map(([pos, color, s, d], i) => (
              <motion.span
                key={i}
                className={`absolute ${pos} ${color} rounded-full`}
                style={{ width: s, height: s * 1.8, borderRadius: "50% 50% 50% 50% / 60% 60% 40% 40%" }}
                animate={{ y: [0, -18, 0], rotate: [0, 25, 0] }}
                transition={{ duration: 4 + i, repeat: Infinity, ease: "easeInOut", delay: d }}
              />
            ))}
          </motion.div>

          {/* Floating cards */}
          <motion.div
            className="absolute top-[4%] -left-[14%] rounded-2xl border border-cream/10 bg-ink/80 p-2.5 shadow-xl backdrop-blur-md md:top-[8%] md:-left-[10%] md:p-4 [&_p.font-display]:text-sm md:[&_p.font-display]:text-lg"
            initial={{ opacity: 0, x: -30 }}
            animate={ready ? { opacity: 1, x: 0, y: [0, -10, 0] } : {}}
            transition={{ opacity: { delay: 1.4 }, x: { delay: 1.4 }, y: { duration: 5, repeat: Infinity, ease: "easeInOut" } }}
          >
            <div className="flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-xl bg-chili/20 text-chili">
                <Flame size={20} />
              </span>
              <div>
                <p className="text-xs text-cream/50">Chef's pick</p>
                <p className="font-display text-lg">Karaikudi Mutton</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="absolute -right-[14%] bottom-[6%] rounded-2xl border border-cream/10 bg-ink/80 p-2.5 shadow-xl backdrop-blur-md md:-right-[8%] md:bottom-[10%] md:p-4 [&_p]:text-xs md:[&_p]:text-sm"
            initial={{ opacity: 0, x: 30 }}
            animate={ready ? { opacity: 1, x: 0, y: [0, 12, 0] } : {}}
            transition={{ opacity: { delay: 1.6 }, x: { delay: 1.6 }, y: { duration: 6, repeat: Infinity, ease: "easeInOut" } }}
          >
            <div className="flex gap-0.5 text-saffron">
              {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
            </div>
            <p className="mt-1.5 text-sm text-cream/80">2,400+ happy guests</p>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.a
        href="#about"
        aria-label="Scroll down"
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : {}}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 md:block"
      >
        <span className="flex h-12 w-7 justify-center rounded-full border border-cream/30 pt-2">
          <motion.span
            className="size-1.5 rounded-full bg-saffron"
            animate={{ y: [0, 16, 0], opacity: [1, 0.2, 1] }}
            transition={{ duration: 1.8, repeat: Infinity }}
          />
        </span>
      </motion.a>
    </section>
  );
}

const CHIPS = ["Dindigul Biryani", "Ghee Roast Dosa", "Chettinad Chicken", "Jigarthanda", "Filter Coffee", "Meen Kuzhambu"];

/** Mobile: full-screen, app-style hero with a giant plate bleeding off the top-right. */
function MobileHero({ ready }) {
  const { scrollY } = useScroll();
  const plateY = useTransform(scrollY, [0, 500], [0, 140]);
  const plateRot = useTransform(scrollY, [0, 500], [0, 70]);
  const textY = useTransform(scrollY, [0, 500], [0, 60]);
  const show = ready ? "show" : "hidden";
  const up = (d) => ({
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { delay: d, duration: 0.8, ease: EASE } },
  });

  return (
    <section className="relative flex min-h-[100dvh] flex-col justify-end overflow-hidden px-4 pt-24 pb-6 sm:px-6 lg:hidden">
      {/* Giant plate */}
      <motion.div style={{ y: plateY }} className="absolute -top-[10vw] -right-[35vw] size-[min(115vw,560px)]">
        <motion.div
          style={{ rotate: plateRot }}
          initial={{ scale: 0.4, opacity: 0 }}
          animate={ready ? { scale: 1, opacity: 1 } : {}}
          transition={{ duration: 1.6, delay: 0.15, ease: EASE }}
          className="relative size-full"
        >
          <motion.div
            className="absolute inset-[-30%] rounded-full opacity-40"
            style={{
              background: "repeating-conic-gradient(from 0deg, rgba(245,184,61,.45) 0deg 5deg, transparent 5deg 15deg)",
              maskImage: "radial-gradient(circle, black 30%, transparent 68%)",
              WebkitMaskImage: "radial-gradient(circle, black 30%, transparent 68%)",
            }}
            animate={{ rotate: -360 }}
            transition={{ duration: 90, repeat: Infinity, ease: "linear" }}
          />
          <div className="absolute inset-[5%] rounded-full bg-saffron/30 blur-3xl" />
          <div className="relative size-full overflow-hidden rounded-full border-[8px] border-cream/90 shadow-[0_30px_90px_-10px_rgba(245,184,61,0.5)]">
            <SmartImage src={IMAGES.heroPlate} alt="Chettinad curry" hue={18} className="size-full animate-spin-slow" />
          </div>
        </motion.div>
      </motion.div>

      {/* Floating spices */}
      {[
        ["top-[18%] left-[10%]", "bg-chili", 12, 0],
        ["top-[42%] left-[44%]", "bg-leaf", 9, 0.8],
        ["top-[12%] left-[46%]", "bg-saffron", 10, 1.4],
      ].map(([pos, color, s, d], i) => (
        <motion.span
          key={i}
          className={`absolute ${pos} ${color}`}
          style={{ width: s, height: s * 1.8, borderRadius: "50% 50% 50% 50% / 60% 60% 40% 40%" }}
          initial={{ opacity: 0 }}
          animate={ready ? { opacity: 1, y: [0, -14, 0], rotate: [0, 30, 0] } : {}}
          transition={{ opacity: { delay: 1.2 }, y: { duration: 4 + i, repeat: Infinity, ease: "easeInOut", delay: d }, rotate: { duration: 4 + i, repeat: Infinity, delay: d } }}
        />
      ))}

      {/* Chef's pick card */}
      <motion.div
        className="absolute top-[27%] left-5 z-10 flex items-center gap-3 rounded-2xl border border-cream/10 bg-ink/75 p-2.5 pr-4 shadow-2xl backdrop-blur-md"
        initial={{ opacity: 0, x: -40 }}
        animate={ready ? { opacity: 1, x: 0, y: [0, -8, 0] } : {}}
        transition={{ opacity: { delay: 1.3 }, x: { delay: 1.3, ease: EASE, duration: 0.8 }, y: { duration: 5, repeat: Infinity, ease: "easeInOut" } }}
      >
        <span className="grid size-9 place-items-center rounded-xl bg-chili/20 text-chili">
          <Flame size={18} />
        </span>
        <div>
          <p className="text-[10px] text-cream/55">Chef's pick</p>
          <p className="font-display text-sm leading-tight">Karaikudi Mutton</p>
        </div>
      </motion.div>

      {/* Fade so text reads over the plate */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[68%] bg-gradient-to-t from-ink via-ink/90 to-transparent" />

      {/* Content */}
      <motion.div style={{ y: textY }} className="relative mx-auto w-full max-w-2xl">
        <motion.div initial="hidden" animate={show} variants={up(0.3)} className="mb-4 inline-flex items-center gap-2 rounded-full border border-cream/15 bg-cream/5 px-3 py-1.5 text-xs text-cream/80 backdrop-blur">
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-leaf opacity-75" />
            <span className="relative inline-flex size-2 rounded-full bg-leaf" />
          </span>
          Open today · {BRAND.city}
        </motion.div>

        <h1 className="font-display text-[clamp(2.5rem,12.5vw,5.25rem)] leading-[0.92] font-light tracking-tight">
          {WORDS.map((w, i) => (
            <span key={i} className="mr-[0.2em] inline-block overflow-hidden pb-1.5 align-bottom">
              <motion.span
                className={`inline-block ${w.accent ? "font-normal italic text-saffron" : ""}`}
                initial="hidden"
                animate={show}
                variants={{
                  hidden: { y: "110%", rotate: 6 },
                  show: { y: 0, rotate: 0, transition: { delay: 0.4 + i * 0.08, duration: 1, ease: EASE } },
                }}
              >
                {w.t}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p initial="hidden" animate={show} variants={up(0.9)} className="mt-4 max-w-[88%] text-[15px] leading-relaxed text-cream/70">
          Chettinad masalas, Dindigul biryani &amp; filter coffee — cooked the old way.
        </motion.p>

        {/* Dish chips ticker */}
        <motion.div
          initial="hidden"
          animate={show}
          variants={up(1)}
          className="-mx-5 mt-5 overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]"
        >
          <div className="flex w-max animate-marquee gap-2">
            {[...CHIPS, ...CHIPS].map((c, i) => (
              <span key={i} className="rounded-full border border-cream/12 bg-cream/5 px-3.5 py-1.5 text-xs whitespace-nowrap text-cream/75">
                {c}
              </span>
            ))}
          </div>
        </motion.div>

        <motion.div initial="hidden" animate={show} variants={up(1.1)} className="mt-6 flex gap-3">
          <a
            href="#reserve"
            className="group flex flex-1 items-center justify-between rounded-full bg-saffron py-1.5 pr-1.5 pl-5 text-sm font-semibold text-ink shadow-lg shadow-saffron/30 active:scale-[0.98] sm:pl-6 sm:text-base"
          >
            Reserve a table
            <span className="grid size-11 shrink-0 place-items-center rounded-full bg-ink text-saffron">
              <ArrowRight size={18} />
            </span>
          </a>
          <a
            href="#menu"
            aria-label="Explore menu"
            className="grid size-14 shrink-0 place-items-center rounded-full border border-cream/20 bg-cream/5 backdrop-blur active:scale-95"
          >
            <UtensilsCrossed size={20} />
          </a>
        </motion.div>

        <motion.div initial="hidden" animate={show} variants={up(1.25)} className="mt-5 flex items-center justify-between gap-2 text-[11px] text-cream/55 sm:text-xs">
          <span><b className="font-display text-base font-normal text-cream">12+</b> years</span>
          <span className="h-3 w-px bg-cream/15" />
          <span><b className="font-display text-base font-normal text-cream">80+</b> dishes</span>
          <span className="h-3 w-px bg-cream/15" />
          <span className="flex items-center gap-1">
            <b className="font-display text-base font-normal text-cream">4.9</b>
            <Star size={12} className="text-saffron" fill="currentColor" /> rating
          </span>
        </motion.div>
      </motion.div>
    </section>
  );
}

// Pick the mobile hero: "poster" | "stack" | "plate" (set in data.js; ?hero=stack or #stack overrides for previewing)
function pickVariant() {
  if (typeof window === "undefined") return MOBILE_HERO;
  const q = new URLSearchParams(window.location.search).get("hero") || window.location.hash.slice(1);
  return ["poster", "stack", "plate"].includes(q) ? q : MOBILE_HERO;
}

export default function Hero({ ready }) {
  const v = pickVariant();
  const Mobile = v === "poster" ? MobileHeroPoster : v === "stack" ? MobileHeroStack : MobileHero;
  return (
    <div id="top">
      <Mobile ready={ready} />
      <DesktopHero ready={ready} />
    </div>
  );
}
