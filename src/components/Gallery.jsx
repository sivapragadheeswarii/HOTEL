import { motion } from "framer-motion";
import { GALLERY } from "../data.js";
import { EASE, Eyebrow, Reveal, SmartImage } from "./ui.jsx";

export default function Gallery() {
  return (
    <section id="gallery" className="bg-coal py-16 sm:py-24 md:py-36">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4 sm:gap-6">
          <Reveal>
            <Eyebrow>Gallery</Eyebrow>
            <h2 className="font-display text-3xl sm:text-4xl md:text-6xl">
              A look <em className="text-saffron">inside</em>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="max-w-sm text-sm sm:text-base text-cream/55">Brass lamps, kolam floors and a kitchen you can watch from your table.</p>
          </Reveal>
        </div>

        <div className="mt-10 sm:mt-14 grid auto-rows-[150px] sm:auto-rows-[180px] grid-cols-2 gap-3 sm:gap-4 md:auto-rows-[230px] md:grid-cols-4">
          {GALLERY.map((g, i) => (
            <motion.figure
              key={g.label}
              initial={{ opacity: 0, y: 50, clipPath: "inset(30% 0 0 0 round 24px)" }}
              whileInView={{ opacity: 1, y: 0, clipPath: "inset(0% 0 0 0 round 24px)" }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 1, delay: (i % 4) * 0.1, ease: EASE }}
              className={`group relative overflow-hidden rounded-2xl sm:rounded-3xl ${g.span}`}
            >
              <SmartImage
                src={g.img}
                alt={g.label}
                hue={g.hue}
                className="size-full transition-transform duration-[1.2s] ease-out group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-transparent opacity-80 transition-opacity duration-500 md:opacity-0 md:group-hover:opacity-100" />
              <figcaption className="absolute bottom-3 left-3.5 sm:bottom-4 sm:left-5 font-display text-sm sm:text-base md:text-xl transition-all duration-500 md:translate-y-4 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100">
                {g.label}
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
