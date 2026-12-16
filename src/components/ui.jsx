import { useState } from "react";
import { motion } from "framer-motion";

export const EASE = [0.22, 1, 0.36, 1];

/** Fades + slides children in when they scroll into view. */
export function Reveal({ children, delay = 0, y = 40, className = "" }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.9, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

export function Eyebrow({ children }) {
  return (
    <div className="mb-5 inline-flex items-center gap-3 text-sm text-saffron">
      <span className="h-px w-10 bg-saffron" />
      <span className="font-medium">{children}</span>
    </div>
  );
}

/** Image with a designed fallback (an illustrated plate) if the photo fails to load. */
export function SmartImage({ src, alt, hue = 25, className = "" }) {
  const [failed, setFailed] = useState(false);
  if (failed || !src) return <PlateArt hue={hue} label={alt} className={className} />;
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
      className={`object-cover ${className}`}
    />
  );
}

export function PlateArt({ hue = 25, label, className = "" }) {
  const h = (d) => `hsl(${(hue + d + 360) % 360} 70% 50%)`;
  return (
    <div
      role="img"
      aria-label={label}
      className={`relative grid place-items-center overflow-hidden ${className}`}
      style={{ background: `radial-gradient(circle at 30% 20%, hsl(${hue} 45% 22%), #06201a 75%)` }}
    >
      <svg viewBox="0 0 200 200" className="h-[85%] w-[85%] max-h-full">
        <circle cx="100" cy="100" r="92" fill="#f3ead9" />
        <circle cx="100" cy="100" r="74" fill="#e6dccb" />
        <circle cx="100" cy="100" r="62" fill={h(0)} />
        <circle cx="86" cy="88" r="26" fill={h(14)} opacity=".85" />
        <circle cx="118" cy="112" r="20" fill={h(-10)} opacity=".8" />
        {[...Array(9)].map((_, i) => {
          const a = (i / 9) * Math.PI * 2;
          return <ellipse key={i} cx={100 + Math.cos(a) * 42} cy={100 + Math.sin(a) * 42} rx="7" ry="3.5" fill="#4f7a34" transform={`rotate(${(a * 180) / Math.PI} ${100 + Math.cos(a) * 42} ${100 + Math.sin(a) * 42})`} />;
        })}
        {[...Array(14)].map((_, i) => (
          <circle key={`s${i}`} cx={70 + ((i * 37) % 60)} cy={70 + ((i * 53) % 60)} r="2.2" fill="#2a1a10" opacity=".7" />
        ))}
      </svg>
    </div>
  );
}

export function VegMark({ veg }) {
  const c = veg ? "border-green-500" : "border-red-500";
  const d = veg ? "bg-green-500" : "bg-red-500";
  return (
    <span title={veg ? "Vegetarian" : "Non-vegetarian"} className={`inline-grid size-4 shrink-0 place-items-center rounded-[3px] border ${c}`}>
      <span className={`size-2 rounded-full ${d}`} />
    </span>
  );
}
