import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { IMAGES } from "../data.js";
import { Reveal, SmartImage } from "./ui.jsx";

/** Full-bleed parallax photo banner — image zooms out as you scroll past. */
export default function Banner() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1.35, 1]);
  const y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  return (
    <section ref={ref} className="relative flex min-h-[75dvh] sm:min-h-[85dvh] overflow-hidden">
      <motion.div style={{ scale, y }} className="absolute inset-0">
        <SmartImage src={IMAGES.banner} alt="Banana leaf meal" hue={95} className="size-full" />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/50 to-ink/30" />

      <motion.div
        className="absolute top-6 right-4 grid size-24 place-items-center rounded-full bg-chili text-center text-cream shadow-2xl sm:top-8 sm:right-6 sm:size-28 md:top-14 md:right-16 md:size-36"
        initial={{ scale: 0, rotate: -40 }}
        whileInView={{ scale: 1, rotate: -12 }}
        viewport={{ once: true }}
        transition={{ type: "spring", stiffness: 120, damping: 12 }}
      >
        <span className="font-display leading-none">
          <span className="block text-3xl sm:text-4xl md:text-5xl">21</span>
          <span className="text-[11px] sm:text-xs md:text-sm">dishes</span>
        </span>
      </motion.div>

      <div className="relative mx-auto mt-auto flex w-full max-w-7xl flex-col justify-end px-4 pt-32 pb-12 sm:px-6 sm:pb-14 md:px-8 md:pb-20">
        <Reveal>
          <p className="text-sm sm:text-base text-saffron">Every Sunday · 12 to 4 pm</p>
          <h2 className="mt-2.5 sm:mt-3 max-w-3xl font-display text-[clamp(2.5rem,10vw,6rem)] leading-[0.95]">
            Banana leaf <em className="text-saffron">saapadu</em>
          </h2>
          <p className="mt-4 sm:mt-5 max-w-md text-sm sm:text-base text-cream/75">
            Twenty-one dishes served the traditional way — sambar, rasam, poriyal, payasam and
            second helpings without asking.
          </p>
          <a
            href="#reserve"
            className="group mt-6 sm:mt-8 inline-flex items-center gap-3 rounded-full bg-cream py-1.5 pr-1.5 pl-5 sm:pl-6 text-sm sm:text-base font-semibold text-ink transition hover:bg-saffron"
          >
            Book Sunday lunch
            <span className="grid size-10 place-items-center rounded-full bg-ink text-cream transition-transform group-hover:rotate-[-45deg]">
              <ArrowRight size={18} />
            </span>
          </a>
        </Reveal>
      </div>
    </section>
  );
}
