"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ROOMS, BOOK_URL, type Room } from "@/lib/site";
import { Arrow, NewTab } from "./icons";

/** One room: tap the photo (or a bar under it) to step through its three photos. */
function RoomCard({ room, dragged }: { room: Room; dragged: () => boolean }) {
  const [shot, setShot] = useState(0);
  const reduce = useReducedMotion();
  const img = room.images[shot];
  const next = () => {
    if (!dragged()) setShot((s) => (s + 1) % room.images.length);
  };

  return (
    <article
      data-reveal
      className="flex w-[min(84vw,420px)] shrink-0 snap-start flex-col lg:w-[calc((100%-40px)/2.65)]"
    >
      <button
        type="button"
        onClick={next}
        aria-label={`Next photo of the ${room.name}`}
        className="frame-img group relative block aspect-[4/3] w-full cursor-pointer lg:aspect-auto lg:min-h-0 lg:flex-1"
      >
        <AnimatePresence initial={false}>
          <motion.div
            key={img.src}
            className="absolute inset-0"
            initial={reduce ? { opacity: 0 } : { clipPath: "inset(0 0 0 100%)" }}
            animate={reduce ? { opacity: 1 } : { clipPath: "inset(0 0 0 0%)" }}
            exit={{ opacity: 0.999 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <Image
              src={img.src}
              alt={img.alt}
              fill
              draggable={false}
              sizes="(min-width:1024px) 38vw, 84vw"
              className="object-cover transition-transform duration-[1.1s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
            />
          </motion.div>
        </AnimatePresence>
      </button>

      {/* photo picker: three short bars, no numbers */}
      <div className="flex gap-[var(--seam)] pt-3" role="group" aria-label={`${room.name} photos`}>
        {room.images.map((im, k) => (
          <button
            key={im.src}
            type="button"
            onClick={() => setShot(k)}
            aria-label={`Show photo: ${im.alt}`}
            aria-pressed={k === shot}
            className="group/bar flex h-6 flex-1 items-center"
          >
            <span
              className={`block h-[2px] w-full transition-colors duration-300 ${
                k === shot ? "bg-bronze" : "bg-white/20 group-hover/bar:bg-white/45"
              }`}
            />
          </button>
        ))}
      </div>

      <div className="flex items-center justify-between gap-4 border-b border-white/15 pb-4 pt-2">
        <div>
          <h3 className="text-[clamp(17px,1.35vw,21px)] text-ivory">{room.name}</h3>
          <ul className="mt-1 flex flex-wrap text-[14px] text-ivory/65">
            <li className="pr-3">{room.size}</li>
            <li className="border-l border-white/25 pl-3">{room.bath}</li>
          </ul>
        </div>
        <a
          href={BOOK_URL}
          target="_blank"
          rel="noopener"
          aria-label={`Book the ${room.name}`}
          className="btn btn-round btn-line-light shrink-0 hover:border-bronze hover:bg-bronze hover:text-ink"
        >
          <Arrow />
          <NewTab />
        </a>
      </div>
      <p className="pt-3 text-[14px] leading-[1.6] text-ivory/75">{room.text}</p>
    </article>
  );
}

/** Horizontal card rail: arrows, touch, keyboard, or drag it sideways with the mouse. */
export default function Rooms() {
  const rail = useRef<HTMLDivElement>(null);
  const [view, setView] = useState({ start: true, end: false, frac: 0.5, pos: 0 });
  const [grabbing, setGrabbing] = useState(false);
  const drag = useRef({ down: false, x: 0, left: 0, moved: 0 });

  useEffect(() => {
    const el = rail.current;
    if (!el) return;
    const sync = () => {
      const max = el.scrollWidth - el.clientWidth;
      setView({
        start: el.scrollLeft <= 2,
        end: el.scrollLeft >= max - 2,
        frac: Math.min(1, el.clientWidth / el.scrollWidth),
        pos: max > 0 ? el.scrollLeft / max : 0,
      });
    };
    sync();
    el.addEventListener("scroll", sync, { passive: true });
    const ro = new ResizeObserver(sync);
    ro.observe(el);
    return () => {
      el.removeEventListener("scroll", sync);
      ro.disconnect();
    };
  }, []);

  const step = (dir: 1 | -1) => {
    const el = rail.current;
    const card = el?.querySelector<HTMLElement>("article");
    if (!el || !card) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir * (card.offsetWidth + 20), behavior: reduce ? "auto" : "smooth" });
  };

  // mouse drag (touch already scrolls natively)
  const onPointerDown = (e: React.PointerEvent) => {
    drag.current.moved = 0;
    if (e.pointerType !== "mouse" || e.button !== 0 || !rail.current) return;
    drag.current = { down: true, x: e.clientX, left: rail.current.scrollLeft, moved: 0 };
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const d = drag.current;
    const el = rail.current;
    if (!d.down || !el) return;
    const dx = e.clientX - d.x;
    d.moved = Math.max(d.moved, Math.abs(dx));
    if (d.moved > 4 && !grabbing) {
      setGrabbing(true);
      el.setPointerCapture(e.pointerId);
    }
    if (d.moved > 4) el.scrollLeft = d.left - dx;
  };
  const endDrag = () => {
    const el = rail.current;
    drag.current.down = false;
    // forget the drag once the click that ends it has been ignored
    setTimeout(() => (drag.current.moved = 0), 0);
    if (!grabbing || !el) return;
    setGrabbing(false);
    // settle on the nearest card
    const card = el.querySelector<HTMLElement>("article");
    if (card) {
      const w = card.offsetWidth + 20;
      el.scrollTo({ left: Math.round(el.scrollLeft / w) * w, behavior: "smooth" });
    }
  };
  // a drag should not also count as a click on the photo
  const wasDragged = () => drag.current.moved > 4;

  return (
    <section id="rooms" aria-labelledby="rooms-title" className="sec flex flex-col gap-[var(--gap)] bg-ink">
      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-5">
        <div data-reveal className="max-w-[56ch]">
          <h2 id="rooms-title" className="title text-bronze">
            Rooms &amp; Suites
          </h2>
          <p className="lead mt-3 text-ivory/75">
            197 rooms and suites, each with free Wi-Fi, a coffee and tea maker, satellite TV, minibar and safe.
          </p>
        </div>
        <div className="flex items-center gap-[var(--seam)]">
          <button
            type="button"
            onClick={() => step(-1)}
            disabled={view.start}
            aria-label="Previous rooms"
            className="btn btn-line-light btn-round disabled:pointer-events-none disabled:opacity-35"
          >
            <Arrow className="rotate-180" />
          </button>
          <button
            type="button"
            onClick={() => step(1)}
            disabled={view.end}
            aria-label="More rooms"
            className="btn btn-line-light btn-round disabled:pointer-events-none disabled:opacity-35"
          >
            <Arrow />
          </button>
        </div>
      </div>

      <div
        ref={rail}
        role="region"
        aria-label="Room types, scroll sideways for more"
        tabIndex={0}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onPointerLeave={endDrag}
        className={`rail flex min-h-0 flex-1 gap-5 overflow-x-auto overscroll-x-contain select-none ${
          grabbing ? "cursor-grabbing" : "snap-x snap-mandatory lg:cursor-grab"
        }`}
      >
        {ROOMS.map((r) => (
          <RoomCard key={r.id} room={r} dragged={wasDragged} />
        ))}
      </div>

      {/* scroll position line: shows how much of the rail is in view, no numbers */}
      <div aria-hidden="true" className="relative h-px shrink-0 overflow-hidden bg-white/15">
        <span
          className="absolute inset-y-0 left-0 bg-bronze transition-transform duration-300"
          style={{
            width: `${view.frac * 100}%`,
            transform: `translateX(${(view.pos * (1 - view.frac) * 100) / view.frac}%)`,
          }}
        />
      </div>
    </section>
  );
}
