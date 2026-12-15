"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { Bell, Pin, Bed, Glass, Wifi } from "./icons";

const SERVICES = [
  { icon: Bell, title: "Great Service", text: "Every guest is our priority." },
  { icon: Pin, title: "Strategic Location", text: "Close to Bali’s best-known sights." },
  { icon: Bed, title: "197 Rooms", text: "Rooms and suites, fully equipped." },
  { icon: Glass, title: "Welcome Drink", text: "Waiting the moment you arrive." },
  { icon: Wifi, title: "Free Wi-Fi", text: "Stable internet throughout." },
];

/** A small photo set inside the sentence; it opens out when the heading scrolls into view. */
function Pill({ src, delay }: { src: string; delay: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.span
      aria-hidden="true"
      className="relative mx-[0.14em] inline-block h-[0.82em] overflow-hidden rounded-full align-[-0.08em]"
      initial={reduce ? { width: "1.9em" } : { width: 0 }}
      whileInView={{ width: "1.9em" }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
    </motion.span>
  );
}

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="sec on-light flex flex-col bg-ivory">
      <div className="flex flex-col items-center text-center">
        <h2
          id="about-title"
          data-reveal
          className="max-w-[24ch] text-[clamp(28px,3.7vw,60px)] font-normal leading-[1.16] tracking-[-0.02em] text-[var(--text-dark)]"
        >
          Welcome to <span className="text-green">Sovereign Bali</span>, Balinese tropical{" "}
          <span className="whitespace-nowrap">
            elegance
            <Pill src="/img/lounge.webp" delay={0.2} />
          </span>{" "}
          two minutes from the{" "}
          <span className="whitespace-nowrap">
            airport
            <Pill src="/img/skypool-sunset.webp" delay={0.35} />
          </span>{" "}
          and the{" "}
          <span className="whitespace-nowrap">
            beach
            <Pill src="/img/kuta-sunset.webp" delay={0.5} />
          </span>
        </h2>
        <p data-reveal className="lead mt-5 max-w-[54ch] text-[var(--muted-dark)]">
          A four-star hotel close to Kuta, Seminyak and Sanur, made for meetings and holidays alike.
        </p>
      </div>

      {/* wide view of the hotel front, drifting slowly inside its own frame */}
      <div data-reveal="clip" className="frame-img relative mt-[var(--gap)] aspect-[16/9] lg:aspect-auto lg:min-h-0 lg:flex-1">
        <div data-parallax className="absolute inset-0">
          <Image
            src="/img/hero-facade.webp"
            alt="Front of Sovereign Bali Hotel on Jalan Raya Tuban"
            fill
            sizes="100vw"
            className="object-cover object-[50%_45%]"
          />
        </div>
      </div>

      <ul data-reveal className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5">
        {SERVICES.map(({ icon: Icon, title, text }, k) => (
          <li
            key={title}
            className={`flex items-start gap-3 pr-4 pt-5 lg:pb-1 lg:border-l lg:border-black/15 lg:pl-5 lg:first:border-l-0 lg:first:pl-0 ${
              k === SERVICES.length - 1 ? "max-sm:col-span-2" : ""
            }`}
          >
            <Icon className="mt-0.5 h-6 w-6 shrink-0 text-green" />
            <div>
              <h3 className="text-[14px] font-medium leading-[1.3]">{title}</h3>
              <p className="mt-1 text-[13.5px] leading-[1.55] text-[var(--muted-dark)]">{text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
