import { motion } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { BRAND } from "../data.js";
import { EASE } from "./ui.jsx";

const COLS = [
  ["Visit", ["About", "Menu", "Specials", "Gallery"]],
  ["Follow", ["Instagram", "Facebook", "YouTube", "Zomato"]],
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-cream/10 bg-ink pt-14 sm:pt-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8">
        <div className="grid grid-cols-2 gap-10 sm:gap-12 md:grid-cols-[2fr_1fr_1fr]">
          <div className="col-span-2 md:col-span-1">
            <p className="font-display text-3xl leading-tight md:text-4xl">
              Come hungry. <br />
              <em className="text-saffron">Leave like family.</em>
            </p>
            <a href="#reserve" className="mt-6 sm:mt-8 inline-block rounded-full border border-cream/20 px-6 py-3 text-sm transition hover:border-saffron hover:bg-saffron hover:text-ink">
              Reserve a table
            </a>
          </div>
          {COLS.map(([title, links]) => (
            <div key={title}>
              <p className="mb-3 sm:mb-4 text-sm text-cream/40">{title}</p>
              <ul className="space-y-2.5">
                {links.map((l) => (
                  <li key={l}>
                    <a href={title === "Visit" ? `#${l.toLowerCase()}` : "#"} className="text-cream/75 transition hover:pl-2 hover:text-saffron">
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <motion.p
        initial={{ y: "40%", opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, ease: EASE }}
        className="mt-12 sm:mt-16 text-center font-display text-[20vw] sm:text-[22vw] leading-[0.8] tracking-tight select-none"
        style={{ background: "linear-gradient(180deg,#f5b83d 0%, rgba(245,184,61,0.05) 90%)", WebkitBackgroundClip: "text", color: "transparent" }}
      >
        {BRAND.name}
      </motion.p>

      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 border-t border-cream/10 px-4 sm:px-6 py-5 sm:py-6 text-xs sm:text-sm text-cream/40 md:px-8">
        <p>© {new Date().getFullYear()} {BRAND.name}. All rights reserved.</p>
        <a href="#top" aria-label="Back to top" className="grid size-11 shrink-0 place-items-center rounded-full border border-cream/15 text-cream transition hover:-translate-y-1 hover:border-saffron hover:text-saffron">
          <ArrowUp size={18} />
        </a>
      </div>
    </footer>
  );
}
