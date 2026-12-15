"use client";

import { useState } from "react";
import Image from "next/image";
import { FACILITIES } from "@/lib/site";

/** Expanding panels: the open panel widens; every panel keeps its text in a bar below the photo. */
export default function Facilities() {
  const [open, setOpen] = useState(0);

  return (
    <section id="facilities" aria-labelledby="facilities-title" className="sec flex flex-col gap-[var(--gap)] bg-green">
      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-3" data-reveal>
        <h2 id="facilities-title" className="title text-ivory">
          Facilities
        </h2>
        <p className="lead max-w-[52ch] text-ivory/80">
          A spa, a rooftop pool, jacuzzi, sauna and a fitness centre, all under one roof.
        </p>
      </div>

      <ul className="flex min-h-0 flex-1 flex-col gap-[var(--seam)] lg:flex-row">
        {FACILITIES.map((f, k) => {
          const on = k === open;
          return (
            <li
              key={f.id}
              data-reveal="clip"
              onMouseEnter={() => setOpen(k)}
              className="flex min-w-0 flex-col transition-[flex-grow] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] lg:basis-0"
              style={{ flexGrow: on ? 2.4 : 1 }}
            >
              <button
                type="button"
                aria-expanded={on}
                aria-controls={`fac-${f.id}`}
                onClick={() => setOpen(k)}
                onFocus={() => setOpen(k)}
                className="frame-img zoom relative block aspect-[16/10] w-full text-left lg:aspect-auto lg:min-h-0 lg:flex-1"
              >
                <Image src={f.src} alt={f.alt} fill sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" />
                <span className="sr-only">{f.name}</span>
              </button>
              <div className="bg-green-deep px-5 py-4 lg:min-h-[112px]">
                <h3 className="text-[15px] font-medium text-ivory">{f.name}</h3>
                <p
                  id={`fac-${f.id}`}
                  className={`mt-1.5 max-w-[52ch] text-[14px] leading-[1.6] text-ivory/80 ${on ? "" : "lg:hidden"}`}
                >
                  {f.text}
                </p>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
