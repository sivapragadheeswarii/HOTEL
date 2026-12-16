import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { BRAND } from "../data.js";
import { EASE, Eyebrow, Reveal } from "./ui.jsx";

function Field({ label, type = "text", name, required = true, ...rest }) {
  return (
    <div className="relative">
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        placeholder=" "
        className="peer min-h-[56px] w-full rounded-2xl border border-cream/15 bg-ink/60 px-4 sm:px-5 pt-6 pb-2.5 text-base text-cream outline-none transition focus:border-saffron focus:bg-ink"
        {...rest}
      />
      <label
        htmlFor={name}
        className="pointer-events-none absolute top-1.5 left-4 sm:left-5 text-xs text-cream/50 transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-focus:top-1.5 peer-focus:text-xs peer-focus:text-saffron"
      >
        {label}
      </label>
    </div>
  );
}

export default function Reservation() {
  const [done, setDone] = useState(false);
  const [guests, setGuests] = useState(2);

  const onSubmit = (e) => {
    e.preventDefault();
    // TODO: send to your backend, e.g. fetch("/api/reservations", { method: "POST", body: new FormData(e.target) })
    setDone(true);
  };

  const today = new Date();
  const minDate = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;

  return (
    <section id="reserve" className="relative py-16 sm:py-24 md:py-36">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 md:px-8 lg:grid-cols-5">
        <Reveal className="lg:col-span-2">
          <Eyebrow>Reservations</Eyebrow>
          <h2 className="font-display text-3xl leading-[1.05] sm:text-4xl md:text-6xl">
            Save your <em className="text-saffron">seat</em>
          </h2>
          <p className="mt-4 sm:mt-5 max-w-md text-sm sm:text-base text-cream/60">
            Walk-ins are always welcome, but weekends fill up fast. Book ahead and we'll keep the
            filter coffee warm.
          </p>

          <ul className="mt-8 sm:mt-10 space-y-5 sm:space-y-6 text-sm sm:text-base">
            <li className="flex gap-3.5 sm:gap-4">
              <Clock className="mt-1 shrink-0 text-saffron" size={20} />
              <div className="space-y-1">
                {BRAND.hours.map(([d, h]) => (
                  <p key={d}><span className="text-cream">{d}</span> <span className="text-cream/55">· {h}</span></p>
                ))}
              </div>
            </li>
            <li className="flex gap-3.5 sm:gap-4">
              <MapPin className="mt-1 shrink-0 text-saffron" size={20} />
              <p className="text-cream/70">{BRAND.address}</p>
            </li>
            <li className="flex gap-3.5 sm:gap-4">
              <Phone className="mt-1 shrink-0 text-saffron" size={20} />
              <a href={`tel:${BRAND.phone.replace(/\s/g, "")}`} className="text-cream/70 hover:text-saffron">{BRAND.phone}</a>
            </li>
            <li className="flex gap-3.5 sm:gap-4">
              <Mail className="mt-1 shrink-0 text-saffron" size={20} />
              <a href={`mailto:${BRAND.email}`} className="text-cream/70 hover:text-saffron">{BRAND.email}</a>
            </li>
          </ul>
        </Reveal>

        <Reveal delay={0.15} className="lg:col-span-3">
          <div className="relative overflow-hidden rounded-[1.5rem] sm:rounded-[2rem] border border-cream/10 bg-coal p-4 sm:p-6 md:p-10">
            <div className="pointer-events-none absolute -top-24 -right-24 size-72 rounded-full bg-saffron/15 blur-3xl" />
            <AnimatePresence mode="wait">
              {!done ? (
                <motion.form
                  key="form"
                  onSubmit={onSubmit}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="relative grid gap-4 md:grid-cols-2"
                >
                  <Field label="Your name" name="name" autoComplete="name" />
                  <Field label="Phone number" name="phone" type="tel" autoComplete="tel" />
                  <Field label="Date" name="date" type="date" min={minDate} />
                  <Field label="Time" name="time" type="time" min="12:00" max="23:00" />

                  <div className="md:col-span-2">
                    <p className="mb-3 text-sm text-cream/55">Guests</p>
                    <div className="grid grid-cols-4 gap-2 sm:flex sm:flex-wrap">
                      {[1, 2, 3, 4, 5, 6, "7+"].map((g) => (
                        <button
                          type="button"
                          key={g}
                          onClick={() => setGuests(g)}
                          className={`relative h-11 sm:size-12 rounded-full border text-sm font-semibold transition ${
                            guests === g ? "border-saffron text-ink" : "border-cream/15 text-cream/70 hover:border-cream/40"
                          }`}
                        >
                          {guests === g && (
                            <motion.span layoutId="guest-pill" className="absolute inset-0 rounded-full bg-saffron" transition={{ type: "spring", bounce: 0.3 }} />
                          )}
                          <span className="relative">{g}</span>
                        </button>
                      ))}
                    </div>
                    <input type="hidden" name="guests" value={guests} />
                  </div>

                  <div className="md:col-span-2">
                    <textarea
                      name="note"
                      rows={3}
                      placeholder="Anything we should know? Birthday, allergies, high chair…"
                      className="w-full resize-none rounded-2xl border border-cream/15 bg-ink/60 px-5 py-4 text-base outline-none transition placeholder:text-cream/40 focus:border-saffron"
                    />
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    type="submit"
                    className="mt-2 rounded-full bg-saffron py-4 font-semibold text-ink transition hover:bg-cream md:col-span-2"
                  >
                    Confirm reservation
                  </motion.button>
                </motion.form>
              ) : (
                <motion.div
                  key="done"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, ease: EASE }}
                  className="relative flex min-h-[420px] flex-col items-center justify-center text-center"
                >
                  <svg viewBox="0 0 52 52" className="size-24">
                    <motion.circle cx="26" cy="26" r="24" fill="none" stroke="#f5b83d" strokeWidth="2"
                      initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.8 }} />
                    <motion.path d="M15 27 l7 7 l15 -16" fill="none" stroke="#f5b83d" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"
                      initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.7, duration: 0.5 }} />
                  </svg>
                  <h3 className="mt-6 font-display text-3xl">Nandri! Table requested.</h3>
                  <p className="mt-3 max-w-sm text-cream/60">We'll call you within 30 minutes to confirm your booking for {guests} {guests === 1 ? "guest" : "guests"}.</p>
                  <button onClick={() => setDone(false)} className="mt-8 text-sm text-saffron underline-offset-4 hover:underline">
                    Make another booking
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
