"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { DINING } from "@/lib/site";
import { Arrow } from "./icons";

const ease = [0.22, 1, 0.36, 1] as const;

/** A typographic menu of the four venues; the one you point at fills the photo on the right. */
export default function Dining() {
  const [idx, setIdx] = useState(0);
  const reduce = useReducedMotion();
  const v = DINING[idx];

  return (
    <section
      id="dining"
      aria-labelledby="dining-title"
      className="sec on-light grid gap-[var(--gap)] bg-sand lg:grid-cols-[1fr_1.05fr]"
    >
      <div className="flex min-h-0 flex-col">
        <div data-reveal>
          <h2 id="dining-title" className="title text-green">
            Dining
          </h2>
          <p className="lead mt-3 max-w-[44ch] text-[var(--muted-dark)]">
            Four venues, from Japanese fine dining to coffee and fresh pastries.
          </p>
        </div>
        <ul className="mt-6 flex flex-col border-t border-black/15 lg:flex-1" data-reveal>
          {DINING.map((d, k) => {
            const on = k === idx;
            return (
              <li key={d.name} className="flex border-b border-black/15 lg:flex-1">
                <button
                  type="button"
                  aria-pressed={on}
                  onClick={() => setIdx(k)}
                  onMouseEnter={() => setIdx(k)}
                  onFocus={() => setIdx(k)}
                  className={`display group flex min-h-[60px] w-full items-center justify-between gap-6 text-left text-[clamp(19px,2vw,32px)] font-normal transition-colors duration-300 ${
                    on ? "text-green" : "text-[var(--text-dark)]/55 hover:text-[var(--text-dark)]"
                  }`}
                >
                  <span className="flex flex-col py-3">
                    {d.name}
                    <span className="mt-1.5 font-serif text-[14px] italic text-[var(--muted-dark)]">{d.kind}</span>
                  </span>
                  <Arrow
                    className={`h-6 w-6 shrink-0 transition-all duration-500 ${on ? "translate-x-0 opacity-100" : "-translate-x-3 opacity-0"}`}
                  />
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="flex min-h-0 flex-col" data-reveal="clip">
        <div className="frame-img relative aspect-[4/3] lg:aspect-auto lg:min-h-0 lg:flex-1">
          <AnimatePresence initial={false}>
            <motion.div
              key={v.src}
              className="absolute inset-0"
              initial={reduce ? { opacity: 0 } : { clipPath: "inset(0 0 0 100%)" }}
              animate={reduce ? { opacity: 1 } : { clipPath: "inset(0 0 0 0%)" }}
              exit={{ opacity: 0.999 }}
              transition={{ duration: 0.8, ease }}
            >
              <Image src={v.src} alt={v.alt} fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="flex min-h-[88px] items-center bg-ink px-6 py-4 text-ivory">
          <AnimatePresence mode="wait" initial={false}>
            <motion.p
              key={v.name}
              aria-live="polite"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.3 }}
              className="text-[15px] leading-[1.6]"
            >
              <span className="display mr-2 text-[14px] text-bronze">{v.name}</span>
              {v.text}
            </motion.p>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
