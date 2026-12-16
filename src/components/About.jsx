import { useEffect, useRef, useState } from "react";
import { animate, motion, useInView, useScroll, useTransform } from "framer-motion";
import { ChefHat, Flame, Leaf } from "lucide-react";
import { IMAGES } from "../data.js";
import { Eyebrow, Reveal, SmartImage } from "./ui.jsx";

function Counter({ to, suffix = "", decimals = 0 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, to, { duration: 2.2, ease: "easeOut", onUpdate: setN });
    return () => c.stop();
  }, [inView, to]);
  return (
    <span ref={ref}>
      {n.toFixed(decimals)}
      {suffix}
    </span>
  );
}

const FEATURES = [
  { icon: Flame, title: "Hand-pounded masalas", text: "Ground fresh every morning on a stone ammi — never from a packet." },
  { icon: Leaf, title: "Farm to banana leaf", text: "Vegetables from Kanchipuram farms, seafood from Kasimedu at dawn." },
  { icon: ChefHat, title: "Grandmother recipes", text: "Our chefs learned from Chettinad homes, not cookery schools." },
];

function SpinningBadge() {
  return (
    <motion.svg
      viewBox="0 0 200 200"
      className="size-24 sm:size-32 md:size-36"
      animate={{ rotate: 360 }}
      transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
    >
      <defs>
        <path id="circle" d="M100,100 m-75,0 a75,75 0 1,1 150,0 a75,75 0 1,1 -150,0" />
      </defs>
      <circle cx="100" cy="100" r="98" fill="#f5b83d" />
      <text fill="#06201a" fontSize="17" fontWeight="700" letterSpacing="4">
        <textPath href="#circle">AUTHENTIC • TAMIL • KITCHEN • SINCE 2014 •</textPath>
      </text>
      <text x="100" y="112" textAnchor="middle" fill="#06201a" fontSize="36" fontFamily="Fraunces, serif" fontStyle="italic">
        V
      </text>
    </motion.svg>
  );
}

export default function About() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y1 = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const y2 = useTransform(scrollYProgress, [0, 1], [-30, 90]);

  return (
    <section id="about" ref={ref} className="relative py-16 sm:py-24 md:py-36">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 md:px-8 lg:grid-cols-2 lg:gap-16">
        <div className="relative mx-auto h-[340px] w-full max-w-md sm:h-[440px] md:h-[540px] lg:max-w-none lg:h-[620px]">
          <motion.div style={{ y: y1 }} className="absolute top-0 left-0 h-[78%] w-[78%] overflow-hidden rounded-[1.5rem] sm:rounded-[2rem]">
            <SmartImage src={IMAGES.about1} alt="Inside the restaurant" hue={30} className="size-full scale-110" />
          </motion.div>
          <motion.div
            style={{ y: y2 }}
            className="absolute right-0 bottom-0 h-[52%] w-[52%] overflow-hidden rounded-[1.5rem] sm:rounded-[2rem] border-4 sm:border-8 border-ink"
          >
            <SmartImage src={IMAGES.about2} alt="Curry being served" hue={14} className="size-full" />
          </motion.div>
          <div className="absolute bottom-[34%] left-[58%] -translate-x-1/2 sm:bottom-[38%] sm:left-[62%]">
            <SpinningBadge />
          </div>
        </div>

        <div>
          <Reveal>
            <Eyebrow>Our story</Eyebrow>
            <h2 className="font-display text-3xl leading-[1.08] sm:text-4xl md:text-6xl">
              A kitchen that smells like <em className="text-saffron">home</em>.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-5 sm:mt-6 max-w-xl text-base leading-relaxed text-cream/65 sm:text-lg">
              <span className="text-cream">Vaasanai</span> means aroma — the first thing that greets you
              at our door. We started as a twelve-seat mess in Mylapore and grew one family recipe at a
              time. Everything is still cooked in brass, clay and cast iron.
            </p>
          </Reveal>

          <div className="mt-8 sm:mt-10 space-y-5 sm:space-y-6">
            {FEATURES.map(({ icon: Icon, title, text }, i) => (
              <Reveal key={title} delay={0.15 + i * 0.1}>
                <div className="group flex gap-4 sm:gap-5">
                  <span className="grid size-12 sm:size-14 shrink-0 place-items-center rounded-2xl border border-cream/10 bg-cream/5 text-saffron transition duration-500 group-hover:rotate-12 group-hover:bg-saffron group-hover:text-ink">
                    <Icon size={22} />
                  </span>
                  <div>
                    <h3 className="font-display text-lg sm:text-xl">{title}</h3>
                    <p className="mt-1 text-sm sm:text-base text-cream/55">{text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.4}>
            <div className="mt-10 sm:mt-12 grid grid-cols-3 gap-3 sm:gap-6 border-t border-cream/10 pt-6 sm:pt-8">
              {[
                [<Counter to={12} suffix="+" />, "Years"],
                [<Counter to={18} />, "Chefs"],
                [<Counter to={4.9} decimals={1} />, "Rating"],
              ].map(([n, l], i) => (
                <div key={i}>
                  <p className="font-display text-3xl sm:text-4xl text-saffron md:text-5xl">{n}</p>
                  <p className="mt-1 text-xs sm:text-sm text-cream/50">{l}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
