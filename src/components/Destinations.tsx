"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { DESTINATIONS } from "@/lib/site";
import Monogram from "./Monogram";

const ease = [0.22, 1, 0.36, 1] as const;
// ring radii as a share of the compass size (50 = the edge)
const RINGS = [14, 27, 38, 46];
const RING_LABELS = ["2 min", "10–15 min", "20 min", "1 hour"];

const at = (r: number, bearing: number) => {
  const a = (bearing * Math.PI) / 180;
  return { x: 50 + r * Math.sin(a), y: 50 - r * Math.cos(a) };
};

/**
 * Drive-time compass: the hotel at the centre, north up, one ring per drive time,
 * each place set roughly in its real direction. The chosen place fills the photo.
 */
export default function Destinations() {
  const [sel, setSel] = useState(0);
  const reduce = useReducedMotion();
  const d = DESTINATIONS[sel];
  const p = at(RINGS[d.ring], d.bearing);

  return (
    <section
      id="destinations"
      aria-labelledby="destinations-title"
      className="sec on-light grid gap-[var(--gap)] bg-ivory lg:grid-cols-[minmax(0,1fr)_auto]"
    >
      {/* left: title, photo of the chosen place, caption */}
      <div className="flex min-h-0 flex-col">
        <div data-reveal>
          <h2 id="destinations-title" className="title text-green">
            Destinations
          </h2>
          <p className="lead mt-2 max-w-[46ch] text-[var(--muted-dark)]">
            Bali’s best-known places, by drive time from the hotel.
          </p>
        </div>

        <div data-reveal="clip" className="frame-img relative mt-[var(--gap)] aspect-[4/3] lg:aspect-auto lg:min-h-0 lg:flex-1">
          <AnimatePresence initial={false}>
            <motion.div
              key={d.src}
              className="absolute inset-0"
              initial={reduce ? { opacity: 0 } : { clipPath: "circle(0% at 50% 50%)" }}
              animate={reduce ? { opacity: 1 } : { clipPath: "circle(75% at 50% 50%)" }}
              exit={{ opacity: 0.999 }}
              transition={{ duration: 0.9, ease }}
            >
              <Image src={d.src} alt="" fill sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" />
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex min-h-[92px] flex-col justify-center border-b border-black/15 py-4" aria-live="polite">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={d.name}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.25 }}
            >
              <p className="flex flex-wrap items-baseline justify-between gap-x-4">
                <span translate="no" className="display text-[clamp(18px,1.5vw,22px)] font-medium text-[var(--text-dark)]">
                  {d.name}
                </span>
                <span className="display text-[13px] font-medium text-bronze">{d.time}</span>
              </p>
              <p className="mt-1 text-[14.5px] leading-[1.6] text-[var(--muted-dark)]">{d.text}</p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* phones and tablets: a simple picker instead of the compass */}
        <div role="group" aria-label="Choose a place" className="mt-4 flex flex-wrap gap-[var(--seam)] lg:hidden">
          {DESTINATIONS.map((x, k) => (
            <button
              key={x.name}
              type="button"
              aria-pressed={k === sel}
              onClick={() => setSel(k)}
              className={`display rounded-full border px-3.5 py-2 text-[12.5px] transition-colors ${
                k === sel ? "border-green bg-green text-ivory" : "border-black/20 text-[var(--text-dark)]"
              }`}
            >
              {x.name}
            </button>
          ))}
        </div>
      </div>

      {/* right: the compass (desktop) */}
      <div
        data-reveal
        role="group"
        aria-label="Places by drive time from the hotel"
        className="relative hidden lg:block"
        style={{
          width: "min(calc(100svh - 2 * var(--sec-y)), 50vw)",
          height: "min(calc(100svh - 2 * var(--sec-y)), 50vw)",
        }}
      >
        <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full overflow-visible" aria-hidden="true">
          <line x1="50" y1="2" x2="50" y2="98" stroke="rgba(28,33,30,0.12)" strokeDasharray="0.6 0.9" vectorEffect="non-scaling-stroke" />
          <line x1="2" y1="50" x2="98" y2="50" stroke="rgba(28,33,30,0.12)" strokeDasharray="0.6 0.9" vectorEffect="non-scaling-stroke" />
          {RINGS.map((r, i) => (
            <motion.circle
              key={r}
              cx="50"
              cy="50"
              r={r}
              fill="none"
              stroke={i === d.ring ? "var(--bronze)" : "rgba(28,33,30,0.2)"}
              strokeWidth={i === d.ring ? 1.5 : 1}
              vectorEffect="non-scaling-stroke"
              initial={reduce ? false : { pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 1.2, delay: 0.15 * i, ease }}
              style={{ rotate: -90, transformOrigin: "50% 50%", transition: "stroke 0.4s" }}
            />
          ))}
          {/* the drive out to the chosen place */}
          <motion.line
            key={d.name}
            x1="50"
            y1="50"
            x2={p.x}
            y2={p.y}
            stroke="var(--green)"
            strokeWidth={1.5}
            vectorEffect="non-scaling-stroke"
            initial={reduce ? false : { pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.6, ease }}
          />
        </svg>

        {/* north */}
        <span className="display absolute left-1/2 top-0 -translate-x-1/2 text-[12px] font-medium text-[var(--muted-dark)]">N</span>

        {/* ring labels along the south-east axis */}
        {RINGS.map((r, i) => {
          const q = at(r, 135);
          return (
            <span
              key={r}
              aria-hidden="true"
              className={`absolute -translate-x-1/2 -translate-y-1/2 bg-ivory px-1 text-[12px] italic transition-colors ${
                i === d.ring ? "text-bronze" : "text-[var(--muted-dark)]"
              }`}
              style={{ left: `${q.x}%`, top: `${q.y}%` }}
            >
              {RING_LABELS[i]}
            </span>
          );
        })}

        {/* the hotel */}
        <span
          aria-label="Sovereign Bali Hotel"
          role="img"
          className="absolute left-1/2 top-1/2 grid -translate-x-1/2 -translate-y-1/2 place-items-center"
        >
          <span className="grid h-[52px] w-[52px] place-items-center rounded-full bg-green text-ivory shadow-[0_0_0_8px_rgba(16,104,56,0.12)]">
            <Monogram className="h-[26px] w-auto" delay={0.4} />
          </span>
        </span>

        {/* places */}
        {DESTINATIONS.map((x, k) => {
          const q = at(RINGS[x.ring], x.bearing);
          // labels point inwards on the west side, outwards on the east side
          const labelLeft = q.x < 50 && q.x > 25;
          const on = k === sel;
          return (
            <button
              key={x.name}
              type="button"
              aria-pressed={on}
              aria-label={`${x.name}, ${x.time.replace(" ", " ")} away`}
              onClick={() => setSel(k)}
              onMouseEnter={() => setSel(k)}
              onFocus={() => setSel(k)}
              className={`group absolute flex -translate-y-1/2 items-center gap-2 py-1.5 ${
                labelLeft ? "translate-x-[9px] flex-row-reverse" : "-translate-x-[9px]"
              }`}
              style={labelLeft ? { right: `${100 - q.x}%`, top: `${q.y}%` } : { left: `${q.x}%`, top: `${q.y}%` }}
            >
              <span className="relative grid h-[18px] w-[18px] shrink-0 place-items-center">
                {on && <span className="absolute inset-0 animate-ping rounded-full bg-green/30" />}
                <span
                  className={`h-[10px] w-[10px] rounded-full ring-4 ring-ivory transition-all duration-300 ${
                    on ? "scale-125 bg-green" : "bg-bronze group-hover:bg-green"
                  }`}
                />
              </span>
              <span
                translate="no"
                className={`display whitespace-nowrap bg-ivory px-1 text-[13px] font-medium transition-colors ${
                  on ? "text-green" : "text-[var(--text-dark)] group-hover:text-green"
                }`}
              >
                {x.name}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
