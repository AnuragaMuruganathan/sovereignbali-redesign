"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { BOOK_URL } from "@/lib/site";
import { Arrow, NewTab } from "./icons";

// three columns of photos that drift slowly; the middle one runs the other way
const COLUMNS = [
  [
    { src: "/img/hero-skypool-sm.webp", alt: "Rooftop sky pool with umbrellas at sunset" },
    { src: "/img/spa-petals.webp", alt: "Spa treatment room with a flower bath" },
    { src: "/img/kuta-sunset.webp", alt: "Sunset over Kuta Beach" },
  ],
  [
    { src: "/img/hero-facade-sm.webp", alt: "Front of Sovereign Bali Hotel on Jalan Raya Tuban" },
    { src: "/img/lounge.webp", alt: "Executive Lounge with sofas and soft lighting" },
    { src: "/img/skypool-night.webp", alt: "Rooftop sky pool at dusk" },
  ],
  [
    { src: "/img/hero-room-sm.webp", alt: "Guest room with king bed and city view" },
    { src: "/img/exec-living.webp", alt: "Executive Suite living and dining area" },
    { src: "/img/skypool-dinner.webp", alt: "Candlelit tables beside the sky pool" },
  ],
];

const LINKS = [
  { href: "#rooms", label: "197 rooms and suites" },
  { href: "#dining", label: "Four places to eat and drink" },
  { href: "#facilities", label: "Sky pool, spa and fitness" },
  { href: "#events", label: "A ballroom for 300 guests" },
];

/** Masthead hero: the name across the full width, drifting photo columns beside a short text column. */
export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const [paused, setPaused] = useState(false);

  // stop the drift while the hero is off-screen
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setPaused(!e.isIntersecting));
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  return (
    <section
      id="home"
      ref={ref}
      aria-label="Welcome"
      data-paused={paused}
      className="sec sec-hero flex flex-col gap-[var(--gap)] bg-ink"
    >
      <h1
        translate="no"
        className="text-[clamp(40px,12.5vw,76px)] font-medium leading-[0.98] tracking-[-0.035em] text-ivory lg:whitespace-nowrap lg:text-[calc((100vw-2*var(--gutter))/11.55)]"
      >
        {["Sovereign", "Bali", "Hotel"].map((w, k) => (
          <span key={w} className="inline-block overflow-hidden pb-[0.06em] align-bottom">
            <span
              className={`rise inline-block ${k === 1 ? "text-bronze" : ""}`}
              style={{ ["--d" as string]: `${0.1 + k * 0.12}s` }}
            >
              {w}
              {k < 2 ? " " : ""}
            </span>
          </span>
        ))}
      </h1>

      <div className="grid gap-[var(--gap)] lg:min-h-0 lg:flex-1 lg:grid-cols-[minmax(260px,0.9fr)_2.6fr]">
        {/* text column */}
        <div className="flex min-h-0 flex-col justify-between gap-6">
          <p className="fade-up lead max-w-[38ch] text-ivory/80" style={{ ["--d" as string]: "0.5s" }}>
            Four-star comfort in Tuban, two minutes from Ngurah Rai Airport and ten from Kuta Beach.
          </p>
          <ul className="fade-up border-t border-white/15" style={{ ["--d" as string]: "0.65s" }}>
            {LINKS.map((l) => (
              <li key={l.href} className="border-b border-white/15">
                <a
                  href={l.href}
                  className="group flex min-h-[48px] items-center justify-between gap-4 py-2 text-[15px] text-ivory/85 transition-colors hover:text-bronze"
                >
                  {l.label}
                  <Arrow className="shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
                </a>
              </li>
            ))}
          </ul>
          <div className="fade-up flex flex-wrap gap-[var(--seam)]" style={{ ["--d" as string]: "0.8s" }}>
            <a href={BOOK_URL} target="_blank" rel="noopener" className="btn btn-bronze">
              Book your stay <Arrow />
              <NewTab />
            </a>
          </div>
        </div>

        {/* drifting photo columns: pause on hover, no controls, nothing written on the photos */}
        <div className="drift grid h-[min(70svh,460px)] grid-cols-3 gap-[var(--seam)] lg:h-auto lg:min-h-0">
          {COLUMNS.map((col, c) => (
            <div
              key={c}
              className="fade-up relative min-h-0 overflow-hidden"
              style={{ ["--d" as string]: `${0.3 + c * 0.12}s` }}
            >
              <div
                className={`drift-track flex flex-col gap-[var(--seam)] pb-[var(--seam)] ${c === 1 ? "drift-rev" : ""}`}
                style={{ animationDuration: `${52 + c * 6}s` }}
              >
                {[...col, ...col].map((im, k) => (
                  <div key={k} className="frame-img relative aspect-[3/4] w-full shrink-0">
                    <Image
                      src={im.src}
                      alt={k < col.length ? im.alt : ""}
                      aria-hidden={k >= col.length || undefined}
                      fill
                      sizes="(min-width:1024px) 22vw, 33vw"
                      loading={k === 0 ? "eager" : "lazy"}
                      fetchPriority={k === 0 ? "high" : "auto"}
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
