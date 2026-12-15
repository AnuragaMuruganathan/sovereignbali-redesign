"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { BREAKOUT_ROOMS, CONTACT } from "@/lib/site";
import { Arrow, Phone } from "./icons";

const TYPES = ["Meeting", "Wedding", "Workshop"];

/** Editorial split with a small planner: pick the event and guest count, get the right venue. */
export default function Events() {
  const [type, setType] = useState(TYPES[0]);
  const [guests, setGuests] = useState(80);

  const venue =
    guests <= 100
      ? {
          name: "Breakout rooms",
          text: `${BREAKOUT_ROOMS.join(", ")}: up to 100 guests theatre style, or split into smaller rooms.`,
        }
      : { name: "Ballroom", text: "Up to 300 guests theatre style, dressed the way you need it." };

  const subject = encodeURIComponent(`${type} enquiry, about ${guests} guests`);
  const body = encodeURIComponent(
    `Hello Sovereign Bali team,\n\nI am planning a ${type.toLowerCase()} for about ${guests} guests. Could you send me availability and rates for the ${venue.name.toLowerCase()}?\n\nThank you.`,
  );

  return (
    <section id="events" aria-labelledby="events-title" className="sec grid gap-[var(--gap)] bg-ink lg:grid-cols-[1.15fr_1fr]">
      <div data-reveal="clip" className="frame-img relative aspect-[4/3] lg:aspect-auto lg:min-h-0">
        <div data-parallax className="absolute inset-0">
          <Image
            src="/img/ballroom-gala.webp"
            alt="Ballroom dressed for a gala dinner with a red carpet"
            fill
            sizes="(min-width:1024px) 52vw, 100vw"
            className="object-cover object-[45%_50%]"
          />
        </div>
      </div>

      <div className="flex min-h-0 flex-col gap-5">
        <div data-reveal>
          <h2 id="events-title" className="title text-bronze">
            Meetings &amp; Events
          </h2>
          <p className="lead mt-3 max-w-[48ch] text-ivory/75">
            Corporate meetings, weddings and workshops. Tell us the size and we’ll suggest the room.
          </p>
        </div>

        {/* planner */}
        <form data-reveal className="border-y border-white/15 py-4" onSubmit={(e) => e.preventDefault()}>
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
            <fieldset className="flex gap-[var(--seam)]">
              <legend className="sr-only">Type of event</legend>
              {TYPES.map((t) => (
                <label
                  key={t}
                  className={`display cursor-pointer rounded-full border px-4 py-2 text-[13px] transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-bronze ${
                    type === t ? "border-bronze bg-bronze text-ink" : "border-white/25 text-ivory hover:border-ivory"
                  }`}
                >
                  <input
                    type="radio"
                    name="event-type"
                    value={t}
                    checked={type === t}
                    onChange={() => setType(t)}
                    className="sr-only"
                  />
                  {t}
                </label>
              ))}
            </fieldset>
            <output htmlFor="guests" className="display text-[15px] text-ivory">
              {guests} guests
            </output>
          </div>
          <label htmlFor="guests" className="sr-only">
            Number of guests
          </label>
          <input
            id="guests"
            type="range"
            min={10}
            max={300}
            step={10}
            value={guests}
            onChange={(e) => setGuests(+e.target.value)}
            className="range mt-4 w-full"
            style={{ ["--fill" as string]: `${((guests - 10) / 290) * 100}%` }}
          />
          <div className="mt-3 min-h-[48px]" aria-live="polite">
            <AnimatePresence mode="wait" initial={false}>
              <motion.p
                key={venue.name}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.25 }}
                className="text-[14px] leading-[1.6] text-ivory/75"
              >
                <span className="display mr-2 text-[13.5px] font-medium text-bronze">{venue.name}</span>
                {venue.text}
              </motion.p>
            </AnimatePresence>
          </div>
        </form>

        <div data-reveal className="flex flex-wrap gap-[var(--seam)]">
          <a href={`mailto:${CONTACT.email}?subject=${subject}&body=${body}`} className="btn btn-bronze">
            Send {type.toLowerCase()} enquiry <Arrow />
          </a>
          <a href={CONTACT.phoneHref} className="btn btn-line-light">
            <Phone /> Call us
          </a>
        </div>

        <div className="grid grid-cols-2 gap-[var(--seam)] lg:min-h-0 lg:flex-1">
          <div data-reveal="clip" className="frame-img zoom relative aspect-[4/3] lg:aspect-auto lg:min-h-0">
            <Image
              src="/img/event-banquet.webp"
              alt="Banquet tables set for a wedding reception"
              fill
              sizes="(min-width:1024px) 22vw, 50vw"
              className="object-cover"
            />
          </div>
          <div data-reveal="clip" className="frame-img zoom relative aspect-[4/3] lg:aspect-auto lg:min-h-0">
            <Image
              src="/img/ballroom.webp"
              alt="Meeting room set up classroom style with a projector screen"
              fill
              sizes="(min-width:1024px) 22vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
