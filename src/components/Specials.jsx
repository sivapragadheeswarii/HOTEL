import { useLayoutEffect, useRef, useState } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SPECIALS } from "../data.js";
import { Eyebrow, SmartImage } from "./ui.jsx";

/** Vertical scroll drives a horizontal track of cards (pinned section). */
export default function Specials() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const [distance, setDistance] = useState(0);

  useLayoutEffect(() => {
    const measure = () => {
      if (trackRef.current) setDistance(Math.max(0, trackRef.current.scrollWidth - window.innerWidth));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(trackRef.current);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 90, damping: 25, mass: 0.4 });
  const x = useTransform(smooth, [0, 1], [0, -distance]);

  return (
    <section id="specials" ref={sectionRef} className="relative h-[320vh]">
      <div className="sticky top-0 flex h-[100dvh] flex-col justify-center overflow-hidden">
        <motion.div ref={trackRef} style={{ x }} className="flex w-max items-center gap-4 px-4 sm:gap-6 sm:px-6 md:gap-8 md:px-[8vw]">
          {/* Intro panel */}
          <div className="w-[84vw] max-w-[360px] shrink-0 md:w-[420px] md:max-w-none">
            <Eyebrow>Chef's specials</Eyebrow>
            <h2 className="font-display text-4xl leading-[1] sm:text-5xl md:text-7xl">
              Made for <em className="text-saffron">sharing</em>
            </h2>
            <p className="mt-4 sm:mt-6 max-w-sm text-sm sm:text-base text-cream/60">
              Big plates, slow cooking, and the kind of meals families plan their weekends around.
              Keep scrolling →
            </p>
          </div>

          {SPECIALS.map((s, i) => (
            <article
              key={s.name}
              className="group relative h-[58dvh] min-h-[360px] max-h-[540px] w-[84vw] max-w-[360px] shrink-0 overflow-hidden rounded-[1.75rem] sm:rounded-[2rem] md:h-[68dvh] md:max-h-none md:w-[460px] md:max-w-none"
            >
              <SmartImage
                src={s.img}
                alt={s.name}
                hue={s.hue}
                className="absolute inset-0 size-full transition-transform duration-[1.2s] ease-out group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
              <span className="text-outline absolute top-3 right-5 font-display text-6xl sm:top-4 sm:right-6 sm:text-8xl">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7">
                <h3 className="font-display text-2xl sm:text-3xl md:text-4xl">{s.name}</h3>
                <p className="mt-2 sm:mt-3 text-xs sm:text-sm leading-relaxed text-cream/70">{s.desc}</p>
                <div className="mt-4 sm:mt-6 flex items-center justify-between">
                  <span className="font-display text-xl sm:text-2xl text-saffron">₹{s.price.toLocaleString("en-IN")}</span>
                  <a
                    href="#reserve"
                    aria-label={`Order ${s.name}`}
                    className="grid size-11 sm:size-12 place-items-center rounded-full bg-cream text-ink transition duration-500 group-hover:rotate-45 group-hover:bg-saffron"
                  >
                    <ArrowUpRight size={20} />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </motion.div>

        {/* progress line */}
        <div className="mx-auto mt-6 sm:mt-10 h-[2px] w-40 sm:w-48 overflow-hidden rounded bg-cream/10">
          <motion.div style={{ scaleX: smooth }} className="h-full origin-left bg-saffron" />
        </div>
      </div>
    </section>
  );
}
