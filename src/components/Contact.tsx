"use client";

import { useRef, useState } from "react";
import { CONTACT, BOOK_URL } from "@/lib/site";
import { Arrow, Check, Copy, Mail, NewTab, Phone, Pin, Whatsapp } from "./icons";

const HOTEL = "Sovereign Bali Hotel, Jl. Raya Tuban No. 2, Tuban, Bali";
const ROUTES = [
  { id: "hotel", label: "The hotel", from: "" },
  { id: "airport", label: "From the airport", from: "Ngurah Rai International Airport, Bali" },
  { id: "kuta", label: "From Kuta Beach", from: "Kuta Beach, Bali" },
  { id: "seminyak", label: "From Seminyak", from: "Seminyak, Bali" },
];
const mapSrc = (from: string) =>
  from
    ? `https://www.google.com/maps?saddr=${encodeURIComponent(from)}&daddr=${encodeURIComponent(HOTEL)}&output=embed`
    : CONTACT.mapEmbed;

/** Contact directory with copy buttons, beside a map that can show the drive in. */
export default function Contact() {
  const [route, setRoute] = useState(ROUTES[0]);
  const [copied, setCopied] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const rows = [
    { icon: Pin, name: "Address", label: CONTACT.address, copy: CONTACT.address, href: CONTACT.map, ext: true },
    { icon: Phone, name: "Phone", label: CONTACT.phone, copy: "+62 361 209 0740", href: CONTACT.phoneHref },
    { icon: Whatsapp, name: "WhatsApp", label: CONTACT.mobile, copy: "+62 822 3307 7306", href: CONTACT.whatsapp, ext: true },
    { icon: Mail, name: "Email", label: CONTACT.email, copy: CONTACT.email, href: `mailto:${CONTACT.email}` },
  ];

  const copy = async (name: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(name);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(null), 1800);
    } catch {
      /* clipboard blocked: the link itself still works */
    }
  };

  return (
    <section id="contact" aria-labelledby="contact-title" className="sec grid gap-[var(--gap)] bg-ink lg:grid-cols-[1fr_1.35fr]">
      <div className="flex min-h-0 flex-col gap-6">
        <div data-reveal>
          <h2 id="contact-title" className="title text-bronze">
            Get in Touch
          </h2>
          <p className="lead mt-3 text-ivory/75">Two minutes from the airport, on Jalan Raya Tuban.</p>
        </div>
        {/* a 2 x 2 directory that fills the column, so no empty band opens up */}
        <ul data-reveal className="grid grid-cols-1 border-l border-t border-white/15 sm:grid-cols-2 lg:min-h-0 lg:flex-1">
          {rows.map(({ icon: Icon, name, label, copy: text, href, ext }) => {
            const done = copied === name;
            return (
              <li
                key={name}
                className="flex flex-col justify-between gap-4 border-b border-r border-white/15 p-5 transition-colors hover:bg-white/[0.04]"
              >
                <div className="flex items-start justify-between gap-3">
                  <Icon className="shrink-0 text-bronze" />
                  <button
                    type="button"
                    onClick={() => copy(name, text)}
                    aria-label={done ? `${name} copied` : `Copy ${name.toLowerCase()}`}
                    className={`-m-2 grid h-10 w-10 place-items-center rounded-full transition-colors ${
                      done ? "text-bronze" : "text-ivory/50 hover:bg-white/10 hover:text-ivory"
                    }`}
                  >
                    {done ? <Check /> : <Copy />}
                  </button>
                </div>
                <a href={href} {...(ext ? { target: "_blank", rel: "noopener" } : {})} className="group block">
                  <span className="display block text-[13px] font-medium text-bronze">{name}</span>
                  <span className="mt-1.5 block text-[15px] leading-[1.5] text-ivory/90 transition-colors group-hover:text-ivory">
                    {label}
                  </span>
                  {ext && <NewTab />}
                </a>
              </li>
            );
          })}
        </ul>
        <p className="sr-only" aria-live="polite">
          {copied ? `${copied} copied to the clipboard` : ""}
        </p>
        <div data-reveal className="flex flex-wrap gap-[var(--seam)]">
          <a href={BOOK_URL} target="_blank" rel="noopener" className="btn btn-bronze">
            Book now <Arrow />
            <NewTab />
          </a>
          <a href={CONTACT.whatsapp} target="_blank" rel="noopener" className="btn btn-line-light">
            <Whatsapp /> WhatsApp
            <NewTab />
          </a>
        </div>
      </div>

      <div className="flex min-h-0 flex-col gap-[var(--seam)]" data-reveal="clip">
        {/* route picker: the map shows the drive in from each place */}
        <div role="group" aria-label="Show on the map" className="flex flex-wrap gap-[var(--seam)]">
          {ROUTES.map((r) => (
            <button
              key={r.id}
              type="button"
              aria-pressed={route.id === r.id}
              onClick={() => setRoute(r)}
              className={`display rounded-full border px-4 py-2 text-[13px] transition-colors ${
                route.id === r.id ? "border-bronze bg-bronze text-ink" : "border-white/25 text-ivory hover:border-ivory"
              }`}
            >
              {r.label}
            </button>
          ))}
        </div>
        <div className="frame-img relative min-h-[340px] flex-1 lg:min-h-0">
          <iframe
            key={route.id}
            title={route.from ? `Map: driving ${route.label.toLowerCase()} to Sovereign Bali Hotel` : "Map showing Sovereign Bali Hotel in Tuban"}
            src={mapSrc(route.from)}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="absolute inset-0 h-full w-full border-0 [filter:grayscale(0.3)_contrast(1.05)]"
          />
        </div>
      </div>
    </section>
  );
}
