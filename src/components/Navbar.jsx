import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu as MenuIcon, X } from "lucide-react";
import { BRAND } from "../data.js";
import { EASE } from "./ui.jsx";

const LINKS = [
  ["About", "#about"],
  ["Menu", "#menu"],
  ["Specials", "#specials"],
  ["Gallery", "#gallery"],
  ["Contact", "#reserve"],
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ delay: 2.4, duration: 0.8, ease: EASE }}
        className={`fixed inset-x-0 top-0 z-50 px-3 sm:px-4 transition-all duration-500 ${scrolled ? "pt-2.5 sm:pt-3" : "pt-4 sm:pt-6"}`}
      >
        <nav
          className={`mx-auto flex max-w-7xl items-center justify-between rounded-full px-4 sm:px-5 transition-all duration-500 md:px-7 ${
            scrolled ? "border border-cream/10 bg-ink/70 py-2.5 sm:py-3 shadow-2xl shadow-black/40 backdrop-blur-xl" : "py-2"
          }`}
        >
          <a href="#top" className="font-display text-2xl tracking-tight">
            <span className="italic text-saffron">V</span>
            {BRAND.name.slice(1)}
            <span className="text-chili">.</span>
          </a>

          <ul className="hidden items-center gap-9 md:flex">
            {LINKS.map(([label, href]) => (
              <li key={href}>
                <a href={href} className="group relative text-sm text-cream/75 transition hover:text-cream">
                  {label}
                  <span className="absolute -bottom-1 left-0 h-px w-0 bg-saffron transition-all duration-300 group-hover:w-full" />
                </a>
              </li>
            ))}
          </ul>

          <a
            href="#reserve"
            className="hidden rounded-full bg-saffron px-5 py-2.5 text-sm font-semibold text-ink transition hover:scale-105 hover:bg-cream md:inline-block"
          >
            Book a table
          </a>

          <button
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            className="grid size-11 place-items-center rounded-full border border-cream/15 bg-ink/70 backdrop-blur-md md:hidden"
          >
            <MenuIcon size={20} />
          </button>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[80] flex flex-col overflow-y-auto bg-coal px-5 pt-5 pb-8 sm:px-6 sm:pt-6"
            initial={{ clipPath: "circle(0% at 100% 0%)" }}
            animate={{ clipPath: "circle(150% at 100% 0%)" }}
            exit={{ clipPath: "circle(0% at 100% 0%)" }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="flex items-center justify-between">
              <span className="font-display text-2xl">{BRAND.name}</span>
              <button onClick={() => setOpen(false)} aria-label="Close menu" className="grid size-11 place-items-center rounded-full border border-cream/15">
                <X size={20} />
              </button>
            </div>
            <ul className="my-auto py-8 space-y-3 sm:space-y-4">
              {LINKS.map(([label, href], i) => (
                <motion.li
                  key={href}
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.25 + i * 0.07, ease: EASE }}
                >
                  <a href={href} onClick={() => setOpen(false)} className="inline-block py-1 font-display text-4xl sm:text-5xl hover:text-saffron">
                    {label}
                  </a>
                </motion.li>
              ))}
            </ul>
            <motion.a
              href="#reserve"
              onClick={() => setOpen(false)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="mt-4 rounded-full bg-saffron py-4 text-center font-semibold text-ink"
            >
              Book a table
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
