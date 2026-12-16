import { motion } from "framer-motion";
import { BRAND } from "../data.js";
import { EASE } from "./ui.jsx";

export default function Loader() {
  const letters = BRAND.name.split("");
  return (
    <motion.div
      className="fixed inset-0 z-[100] grid place-items-center bg-ink"
      exit={{ clipPath: "inset(0 0 100% 0)" }}
      initial={{ clipPath: "inset(0 0 0% 0)" }}
      transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
    >
      <div className="text-center">
        <div className="flex justify-center overflow-hidden font-display text-6xl text-cream md:text-8xl">
          {letters.map((l, i) => (
            <motion.span
              key={i}
              initial={{ y: "110%" }}
              animate={{ y: 0 }}
              transition={{ delay: 0.1 + i * 0.06, duration: 0.8, ease: EASE }}
              className={i === 0 ? "italic text-saffron" : ""}
            >
              {l}
            </motion.span>
          ))}
        </div>
        <motion.div
          className="mx-auto mt-5 h-px bg-saffron"
          initial={{ width: 0 }}
          animate={{ width: "100%" }}
          transition={{ delay: 0.5, duration: 1.3, ease: EASE }}
        />
        <motion.p
          className="mt-4 text-sm text-cream/60"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          {BRAND.tagline}
        </motion.p>
      </div>
    </motion.div>
  );
}
